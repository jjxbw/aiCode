import React, { useState } from "react";

export function ReactCounter() {
  const [count, setCount] = useState(0);

  return (
    <section className="panel">
      <p className="eyebrow">State Lab</p>
      <h2>React 计数器</h2>
      <p className="panel-text">
        这是 React 世界里的“Hello World”。重点不是数字变化，而是体会：
        状态一更新，组件会重新渲染。
      </p>

      <div className="counter-box">
        <div className="counter-value">{count}</div>
        <div className="button-row">
          <button onClick={() => setCount(count - 1)}>-1</button>
          <button onClick={() => setCount(0)}>重置</button>
          <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
      </div>
    </section>
  );
}
