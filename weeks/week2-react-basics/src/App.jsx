import React, { useState } from "react";
import { LessonCard } from "./components/LessonCard";
import { MissionBoard } from "./components/MissionBoard";
import { ProfilePreview } from "./components/ProfilePreview";
import { ReactCounter } from "./components/ReactCounter";

const lessons = [
  {
    id: "components",
    title: "组件",
    summary: "把页面拆成积木。一个组件，就是一个负责一小块 UI 的函数。"
  },
  {
    id: "props",
    title: "Props",
    summary: "像快递单。父组件把数据打包好，子组件负责接收。"
  },
  {
    id: "state",
    title: "State",
    summary: "像组件脑子里的便签纸。数据一改，页面自动跟着变。"
  },
  {
    id: "render",
    title: "渲染",
    summary: "React 会把当前数据状态翻译成界面。你改数据，它改页面。"
  }
];

const missions = [
  "把标题改成你喜欢的风格",
  "给计数器加一个 -5 的按钮",
  "把任务板默认任务换成你自己的学习计划",
  "试着新增一个组件，展示今天的学习心情"
];

export default function App() {
  const [pilotName, setPilotName] = useState("代码飞行员");
  const [mood, setMood] = useState("兴奋");

  let moodText = "平静也很好，说明你正在稳稳地把概念装进脑子。";

  if (mood === "兴奋") {
    moodText = "说明你正在享受“页面跟着数据动”的魔法时刻。";
  }

  if (mood === "困惑") {
    moodText = "这很正常。React 一开始像魔术，拆开后其实是有秩序的。";
  }

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Week 2 · React Basics</p>
          <h1>React 学习舱</h1>
          <p className="hero-text">
            React 最核心的思想可以先记成一句人话：
            不要手忙脚乱地改页面细节，去改数据，界面自己会跟上。
          </p>
        </div>
        <ProfilePreview pilotName={pilotName} mood={mood} moodText={moodText} />
      </header>

      <main className="main-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Lesson Map</p>
              <h2>本周概念地图</h2>
            </div>
          </div>
          <div className="lesson-grid">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                title={lesson.title}
                summary={lesson.summary}
              />
            ))}
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Props + State</p>
          <h2>飞行员资料编辑器</h2>
          <p className="panel-text">
            这里专门用来感受 React 的工作方式。输入框改的是状态，右边卡片显示的是状态投影。
          </p>
          <div className="editor-grid">
            <label className="field">
              <span>你的 React 名号</span>
              <input
                value={pilotName}
                onChange={(event) => setPilotName(event.target.value)}
                placeholder="比如：组件驯兽师"
              />
            </label>

            <label className="field">
              <span>你现在的学习心情</span>
              <select value={mood} onChange={(event) => setMood(event.target.value)}>
                <option value="兴奋">兴奋</option>
                <option value="平静">平静</option>
                <option value="困惑">困惑</option>
              </select>
            </label>
          </div>
        </section>

        <ReactCounter />

        <MissionBoard />

        <section className="panel panel--wide">
          <p className="eyebrow">Mission</p>
          <h2>本周练习任务</h2>
          <ul className="mission-list">
            {missions.map((mission) => (
              <li key={mission}>{mission}</li>
            ))}
          </ul>
          <p className="panel-text">
            React 初学者最容易误会的一点是：它不是“更高级的 DOM 操作”。
            它更像是“你描述数据当前是什么样，React 负责把它画出来”。
          </p>
        </section>
      </main>
    </div>
  );
}
