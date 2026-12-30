import React from 'react';

const Title = () => {
  const currentDate = new Date().toLocaleDateString();

  return (
    <span className="console-prompt" aria-hidden="true">
        <span id="write-box-header">portfolio-theoguenezan</span>
        <span id="write-box-domain">@</span>
        <span id="write-box-date">{currentDate}</span>
        <span id="write-box-tild">~</span>
        <span id="write-box-content"></span>
        <span className="console-prompt-mark">&gt;</span>
    </span>
  );
};

export default Title;
