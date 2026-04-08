import React from "react";

export function ProfilePreview({ pilotName, mood, moodText }) {
  return (
    <aside className="profile-card">
      <p className="eyebrow">Props 展示区</p>
      <h2>{pilotName || "匿名练习生"}</h2>
      <p>当前心情：{mood}</p>
      <p>{moodText}</p>
    </aside>
  );
}
