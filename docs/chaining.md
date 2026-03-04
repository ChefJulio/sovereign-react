# Chaining & Pipelines

When features produce output that other features can consume, you get a pipeline system. This doc covers the architecture for building feature-to-feature chains -- a pattern that emerged at scale (178+ features) and fundamentally changed how users interact with the app.

---

## The Problem

At 50+ features, users start wanting to combine them. Format JSON, then extract keys, then sort alphabetically. Resize an image, then convert to grayscale, then compress. Without architecture, this means clipboard copy-paste between pages -- tedious, error-prone, and invisible to the app.

The goal: let features feed output directly into each other, with the app suggesting what comes next.

---

## Architecture Overview

The pipeline system is layered, with each layer having zero knowledge of the layers above it:

```
UI Components         ChainableOutput -> ChainPopover -> ChainSuggestionList
      |
Chain Hooks           useChainExecution, useMultiChainTabs, useUsageGraph
      |
Type Graph            Compatibility engine, affinity rankings, suggestions
      |
Execution Engine      Sequential pipeline runner (no React/DOM dependencies)
      |
Core Registry         Pure process() functions, one per chainable feature
      |
Type System           MIME-like type vocabulary, input/output contracts
```

**Key constraint:** Everything below the hooks layer has zero React or DOM dependencies. The core registry, type system, type graph, and execution engine are pure JavaScript. They can run in Web Workers, in tests without jsdom, or in any non-browser environment.

---

## Type System

Every core function speaks a shared MIME-like type vocabulary:

```js
// src/core/types.js
export const TYPES = {
  TEXT:       'text/plain',
  JSON:       'text/json',
  CSV:        'text/csv',
  HTML:       'text/html',
  IMAGE_DATA: 'image/x-imagedata',  // canonical internal image type (raw pixel data)
  IMAGE_PNG:  'image/png',
  IMAGE_JPEG: 'image/jpeg',
  AUDIO_WAV:  'audio/wav',
  // ~30 types total covering text, image, audio, video, and structured data
};
```

Result helpers enforce a consistent contract:

```js
import { ok, err, TYPES } from '../types.js';

// Success
return ok(processedText, TYPES.TEXT);
return ok(processedText, TYPES.TEXT, { wordCount: 42 });

// Failure
return err('Division by zero', TYPES.TEXT);
```

Every result is a `CoreProcessResult`:

```js
{ output, outputType, error, preview, metadata }
```

### Parameters

Core functions declare configurable parameters via a `CoreParam[]` schema:

```js
params: [
  { name: 'caseType', label: 'Case', type: 'select', default: 'uppercase',
    options: [
      { value: 'uppercase', label: 'UPPERCASE' },
      { value: 'lowercase', label: 'lowercase' },
      { value: 'title', label: 'Title Case' },
    ]},
  { name: 'preserveAcronyms', label: 'Preserve acronyms', type: 'boolean', default: false },
]
```

Supported param types: `select`, `boolean`, `number`, `string` (with optional `multiline`). Parameters can have conditional visibility:

```js
{ name: 'prefix', label: 'Prefix', type: 'string',
  condition: { param: 'transform', eq: 'addPrefix' } }
```

The chain UI auto-renders forms from this schema. No custom UI needed per feature.

---

## Core Registry

Each chainable feature registers a pure processing function. Registration is decentralized -- each file self-registers on import:

```js
// src/core/tools/case-converter.js
import { registerCore } from '../registry.js';
import { TYPES, ok } from '../types.js';

function process(input, params = {}) {
  const { caseType = 'uppercase' } = params;
  const result = caseType === 'uppercase' ? input.toUpperCase() : input.toLowerCase();
  return ok(result, TYPES.TEXT);
}

registerCore({
  id: 'case-converter',
  name: 'Case Converter',
  process,
  acceptsTypes: [TYPES.TEXT],
  outputType: TYPES.TEXT,
  params: [/* ... */],
});
```

**Key design decisions:**

1. **Separate from the UI registry.** The core registry (`src/core/registry.js`) holds processing functions. The UI registry (`registry.js` / `toolsRegistry.js`) holds icons, descriptions, and categories. They share the same `id` but live in different files. This keeps pipeline logic out of the UI bundle.

2. **Lazy loading.** Cores are loaded on demand via `loadCore(id)` (dynamic `import('./tools/${id}.js')`). `loadAllCores()` loads everything at once (used when the chain drawer opens for the first time). After the first load, cores stay in the module-level `Map` for the session.

3. **Pure functions.** `process()` takes input + params and returns a result. No React hooks, no DOM access, no side effects. This is what makes the execution engine Worker-capable.

### Core Definition Shape

```js
{
  id,            // matches the UI registry id
  name,          // display name
  process,       // (input, params) => CoreProcessResult
  acceptsTypes,  // string[] -- what input types this core consumes
  outputType,    // string -- what it produces
  params,        // CoreParam[] -- configurable parameters (optional)
  streamable,    // bool -- supports streaming transform (optional)
  transform,     // (chunk, params) => string -- streaming variant (optional)
  labOnly,       // bool -- hide from inline chain suggestions (optional)
}
```

---

## Type Graph

The type graph is the compatibility engine. Given a feature's output type, it answers: "What can come next?"

```js
// src/core/typeGraph.js

// What tools can follow this one?
getNextSteps(toolId)              // returns CoreToolDefinition[]

// What tools accept this type?
getToolsForType(outputType)       // returns CoreToolDefinition[]

// Can these two chain together?
canChain(fromId, toId)            // returns boolean

// Is this entire pipeline type-compatible?
validatePipeline(toolIds)         // returns { valid, errors }
```

### Wildcard Matching

`acceptsTypes` supports wildcards. A core that declares `acceptsTypes: ['image/*']` will match `image/png`, `image/jpeg`, `image/x-imagedata`, or any other image type. This is how image processing cores accept any image format without listing every subtype.

### Suggestion Ranking

Raw type compatibility gives you a flat list of "everything that could come next." That's not useful at 50+ compatible features. The type graph layers three ranking strategies:

1. **Static affinity.** A hand-curated map of natural pairings: "after JSON Formatter, suggest Sort Lines and Key Extractor first." This handles cold-start (no usage data yet) and encodes domain knowledge about common workflows.

2. **Usage-weighted ranking.** `useUsageGraph` logs every A->B chain transition to localStorage. `rankByUsageAndAffinity()` combines personal usage history with static affinity, using exponential decay (`count * exp(-daysSince / 30)`) so recent usage matters more.

3. **Content-inspection boosts.** When the output looks like JSON but the source feature's declared type is `text/plain`, the suggestion engine boosts JSON-aware features. This is runtime intelligence that static types can't provide.

The primary API combines all three:

```js
getSuggestionsForType(outputType, sourceToolId, limit, usageScores, boosts)
// Returns the top N suggestions, ranked by affinity + usage + content boosts
```

---

## Input Normalization

At the execution boundary, browser-native types are converted to canonical pipeline types:

```js
// src/core/normalizeInput.js
normalizeInput(rawInput, declaredType, options)
```

- `image/*` Blob or File -> `ImageData` via `createImageBitmap` + OffscreenCanvas
- Serialized `ImageData` from Worker transfers -> deserialized `ImageData` (8-byte header + RGBA bytes)
- `text/*` strings -> pass-through
- Everything else -> pass-through

The `maxDim` option (default 512) downscales images for fast inline preview. Batch processing passes `Infinity` for full resolution.

This layer exists so core functions always receive a predictable canonical type, regardless of how the data entered the pipeline (file upload, clipboard paste, previous step output, or drag-and-drop).

---

## Execution Engine

The pipeline executor is a simple sequential loop with no framework dependencies:

```js
// src/batch/executePipeline.js
executePipeline(steps, initialInput, inputType, options)
// steps = [{ toolId, params }, ...]
// returns { steps: [{ toolId, toolName, params, result, index }], error? }
```

For each step:
1. `loadCore(step.toolId)` -- lazy-loads the core module if not yet registered
2. `normalizeInput(rawInput, currentType)` -- convert to canonical format
3. `core.process(input, step.params)` -- pure function call
4. Pipe: `rawInput = result.output`, `currentType = result.outputType`
5. If `result.error`, stop early and return

Supports `AbortSignal` for cancellation and `onProgress` callback for UI updates.

**Why it's separate from React:** This function can run in a Web Worker for batch file processing. The inline chain UI calls it on the main thread for single-value pipelines. Same engine, different execution contexts.

---

## Chain UI Components

The user-facing chain flow is built from composable components:

```
ChainableOutput              Drop-in CopyButton replacement (Copy + Chain buttons)
  +-- ChainButton             Auto-resolves feature identity from ToolContext
       +-- ChainPopover       Slide-over drawer, multi-tab capable
            |-- ChainTabBar        Tab management (up to 5 tabs)
            +-- ChainTabPanel      Self-contained execution state per tab
                 |-- ChainStepCard       Collapsible result card per completed step
                 |-- ChainParamForm      Inline parameter editor from CoreParam schema
                 +-- ChainSuggestionList Ranked next-step suggestions
```

### The Flow

1. A feature page wraps its output with `<ChainableOutput text={result} />` instead of a bare `<CopyButton>`. This renders a copy button and a chain button side-by-side.

2. `ChainButton` reads the current feature's `id` from `ToolContext` (set by the page layout wrapper) and its `outputType` from the core registry. If no compatible next steps exist, the button doesn't render.

3. On click, `ChainPopover` opens as a slide-over drawer. It initializes a tab with the current output and shows ranked suggestions via `ChainSuggestionList`.

4. The user picks a suggestion. If the core has no parameters, it runs immediately. If it has parameters, `ChainParamForm` renders an inline form from the `CoreParam[]` schema.

5. The result appears as a `ChainStepCard` -- collapsible, with options to re-run with different params or delete the step. New suggestions appear for what to chain next.

6. Users can save multi-step chains as named pipelines (`useSavedPipelines`) and replay them later on new input.

### ToolContext

A simple React Context that provides the current feature's `id` to all descendants. Set by the page layout wrapper (`FeatureLayout` / `ToolLayout`). This is what lets `ChainButton` and `ChainableOutput` auto-resolve their identity without explicit props.

```jsx
// Inside a feature page -- zero chain-specific wiring needed
<ChainableOutput text={result} />
```

---

## Chain Hooks

### useChainExecution

The state machine for a single chain tab. Manages:

- `steps[]` -- completed steps with results
- `pendingTool` / `pendingParams` -- selected tool awaiting parameter input
- `selectTool(toolId)` -- loads core, auto-runs if no params, shows form if params exist
- `runTool(toolId, params)` -- normalizes input, runs core, appends to steps
- `rerunFrom(index, newParams)` -- re-runs a step with new params, then cascades all subsequent steps
- `truncateFrom(index)` -- deletes a step and everything after it
- `runPipeline(steps)` -- replays a saved pipeline via `executePipeline`

### useMultiChainTabs

Manages tab lifecycle for the popover drawer. Each tab stores its initial input and metadata. The actual execution state lives inside `ChainTabPanel` (each tab has its own `useChainExecution` instance). Maximum 5 tabs.

### useUsageGraph

Persists chain edge data (`{from, to, count, lastUsed}`) in localStorage. Computes recency-weighted scores using exponential decay. These scores feed into the suggestion ranking so frequently-used workflows bubble to the top.

### useSavedPipelines

Persists named pipelines (`{id, name, steps, inputType, createdAt, lastUsed}`) in localStorage. Pipelines are just ordered lists of `{toolId, params}` pairs with a declared input type. The chain UI filters compatible pipelines by matching the current output type against saved input types.

---

## Batch Processing

The inline chain handles single-value, interactive pipelines. For processing multiple files through the same pipeline, there's a separate batch system:

- Files are grouped by detected MIME type
- Each group gets its own pipeline configured independently
- Execution uses `executePipeline` under the hood
- Supports OPFS (Origin Private File System) for zero-copy streaming of large files
- Handles JPEG EXIF preservation across image processing pipelines

The batch system shares the same core registry and type system. The difference is scale: inline chains process one value interactively, batch processes many files automatically.

---

## Adding a Chainable Core

To make a feature chainable:

1. **Create the core file** at `src/core/tools/{feature-id}.js`
2. **Define the processing function:** `process(input, params) => ok(output, outputType)` or `err(message)`
3. **Declare types:** `acceptsTypes` (what input types it consumes) and `outputType` (what it produces)
4. **Register:** Call `registerCore({ id, name, process, acceptsTypes, outputType, params })`
5. **Use ChainableOutput** in your feature page instead of `CopyButton`

That's it. The type graph auto-discovers the new core. Suggestions, compatibility checking, and pipeline validation all update automatically. No routing changes, no registry edits beyond the core file itself.

**Optional enhancements:**
- Add static affinity entries in `typeGraph.js` for curated suggestion ordering
- Add `params[]` for user-configurable behavior
- Add `streamable: true` + `transform()` for streaming-capable cores
- Add `labOnly: true` to hide from inline suggestions (batch-only cores)
