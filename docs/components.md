# Components Reference

API documentation for all shared components included in the template.

> **At scale:** The template ships 30 components. In production ([Overtooled](https://overtooled.com), 178+ features), this grew to 54. Key additions include chain system UI (ChainableOutput, ChainButton, ChainPopover, ChainStepCard, ChainParamForm, ChainSuggestionList), game support (GameShell), data display (StatCard, Table, CodeBlock), navigation (CommandPalette, SearchDropdown, RelatedTools), and file handling (FilePreview, GlobalDropZone).

---

## Form Controls

### Button

```jsx
<Button onClick={handler} variant="primary" size="md" disabled={false}>
  Click me
</Button>
```

| Prop | Type | Default | Options |
|------|------|---------|---------|
| `variant` | `string` | `'primary'` | `'primary'`, `'secondary'`, `'danger'`, `'ghost'` |
| `size` | `string` | `'md'` | `'sm'`, `'md'`, `'lg'` |
| `disabled` | `boolean` | `false` | |
| `className` | `string` | | Additional Tailwind classes |

### Input

```jsx
<Input label="Name" value={name} onChange={setName} placeholder="Enter name" />
```

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Label text (auto-generates id for accessibility) |
| `value` | `string` | Controlled value |
| `onChange` | `(value) => void` | Change handler (receives value, not event) |
| `error` | `string` | Error message displayed below input |

### Textarea

```jsx
<Textarea label="Content" value={text} onChange={setText} rows={6} />
```

Same API as Input, plus `rows` prop for height.

### Select

```jsx
<Select label="Format" value={format} onChange={setFormat} options={[
  { value: 'json', label: 'JSON' },
  { value: 'csv', label: 'CSV' },
]} />
```

### Toggle

```jsx
<Toggle label="Dark mode" checked={isDark} onChange={setIsDark} />
```

### Slider

```jsx
<Slider label="Volume" value={volume} onChange={setVolume} min={0} max={100} step={1} />
```

### RadioGroup

```jsx
<RadioGroup label="Size" value={size} onChange={setSize} options={[
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
]} />
```

---

## Display

### Card

Content container with optional title, icon, and actions.

```jsx
<Card title="Results" icon={BarChart} actions={<Button size="sm">Export</Button>}>
  {children}
</Card>
```

### Alert

Status messages with variant styling.

```jsx
<Alert variant="warning" title="Heads up">
  This action cannot be undone.
</Alert>
```

Variants: `'info'`, `'success'`, `'warning'`, `'error'`

### EmptyState

Placeholder for when there's no data to display.

```jsx
<EmptyState icon={FileText} title="No results" description="Try a different search." />
```

### LoadingSpinner

Centered loading indicator.

```jsx
<LoadingSpinner />
```

### KeyValueList

Display key-value pairs with optional copy buttons.

```jsx
<KeyValueList items={[
  { key: 'Status', value: 'Active' },
  { key: 'Created', value: '2024-01-15' },
]} copyable />
```

### ResultDisplay

Output display box with built-in copy button.

```jsx
<ResultDisplay value={output} label="Output" />
```

---

## Actions

### CopyButton

Copy text to clipboard with visual feedback.

```jsx
<CopyButton text={textToCopy} />
```

### DownloadButton

Download data as a file.

```jsx
<DownloadButton data={content} filename="output.json" mimeType="application/json">
  Download JSON
</DownloadButton>
```

### FileUpload

Drag-and-drop file input with validation.

```jsx
<FileUpload accept=".json,.csv" maxSize={5 * 1024 * 1024} onFile={handleFile}>
  Drop a file here or click to browse
</FileUpload>
```

---

## Navigation

### TabGroup

Tab switcher for multiple views.

```jsx
<TabGroup tabs={['Input', 'Output', 'Settings']} active={activeTab} onChange={setActiveTab} />
```

### ModeToggle

Pill-button toggle for mode selection (encode/decode, format/minify, etc.).

```jsx
<ModeToggle options={['Encode', 'Decode']} value={mode} onChange={setMode} />
```

### PresetButtons

Quick-select filter pills.

```jsx
<PresetButtons options={['All', 'Active', 'Completed']} value={filter} onChange={setFilter} />
```

---

## Overlays

### ConfirmDialog

Modal confirmation with danger variant.

```jsx
<ConfirmDialog
  isOpen={showConfirm}
  title="Delete item?"
  message="This action cannot be undone."
  confirmLabel="Delete"
  variant="danger"
  onConfirm={handleDelete}
  onCancel={() => setShowConfirm(false)}
/>
```

### InfoDialog

Modal with optional tabbed content.

```jsx
<InfoDialog isOpen={showInfo} title="About" onClose={() => setShowInfo(false)}>
  <p>Information content here.</p>
</InfoDialog>
```

### Toast

Context-based notifications. Use the `useToast` hook:

```javascript
import { useToast } from '../contexts/ToastContext';

const { showToast } = useToast();
showToast('File saved successfully', 'success');
showToast('Something went wrong', 'error');
```

Variants: `'success'`, `'error'`, `'info'`, `'warning'`

---

## Layout

### SplitPane

Responsive two-column layout.

```jsx
<SplitPane ratio="1:1">
  <div>{/* Left */}</div>
  <div>{/* Right */}</div>
</SplitPane>
```

Stacks vertically on mobile, splits horizontally on desktop. Ratios: `'1:1'`, `'1:2'`, `'2:1'`

### FeatureLayout

Standard page wrapper with title, description, and consistent spacing.

```jsx
<FeatureLayout title="My Feature" description="What this feature does.">
  {children}
</FeatureLayout>
```

### ToolSection

Collapsible content section.

```jsx
<ToolSection title="Advanced Settings" defaultOpen={false}>
  {children}
</ToolSection>
```

### HistoryPanel

Reusable history/list display with clear and custom rendering.

```jsx
<HistoryPanel
  items={history}
  renderItem={(item) => <span>{item.value}</span>}
  onClear={() => setHistory([])}
  emptyMessage="No history yet"
/>
```

---

## Batch Processing

### FileProcessorLayout

Complete file-in/file-out processing pattern with drag-and-drop, progress, and batch download.

```jsx
<FileProcessorLayout
  accept=".png,.jpg"
  processFile={handleFile}
  outputExtension=".webp"
/>
```

### BatchInput

Multi-mode input for batch operations (list, range, CSV).

```jsx
<BatchInput mode={mode} onModeChange={setMode} onSubmit={handleBatch} />
```

### BatchPreviewGrid

Grid display for batch processing results.

```jsx
<BatchPreviewGrid items={results} renderItem={(item) => <img src={item.url} />} />
```

---

## Miscellaneous

### KeyboardShortcutHint

Platform-aware keyboard shortcut display.

```jsx
<KeyboardShortcutHint keys={['Ctrl', 'S']} />
// Renders "Ctrl+S" on Windows, "Cmd+S" on Mac
```

### WipBanner

"Work in progress" banner for incomplete features.

```jsx
<WipBanner message="This feature is still being built." />
```

### PrivacyBadge

Visual indicator that data stays local.

```jsx
<PrivacyBadge />
```
