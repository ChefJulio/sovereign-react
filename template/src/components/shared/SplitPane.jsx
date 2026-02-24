import React from 'react';

const ratioClasses = {
  '50/50': { left: 'lg:w-1/2', right: 'lg:w-1/2' },
  '60/40': { left: 'lg:w-3/5', right: 'lg:w-2/5' },
  '40/60': { left: 'lg:w-2/5', right: 'lg:w-3/5' },
  '70/30': { left: 'lg:w-[70%]', right: 'lg:w-[30%]' },
  '30/70': { left: 'lg:w-[30%]', right: 'lg:w-[70%]' },
};

const SplitPane = ({
  left,
  right,
  ratio = '50/50',
  gap = 'gap-6',
  className = '',
}) => {
  const classes = ratioClasses[ratio] || ratioClasses['50/50'];

  return (
    <div className={`flex flex-col lg:flex-row ${gap} ${className}`}>
      <div className={`w-full ${classes.left}`}>{left}</div>
      <div className={`w-full ${classes.right}`}>{right}</div>
    </div>
  );
};

export default SplitPane;
