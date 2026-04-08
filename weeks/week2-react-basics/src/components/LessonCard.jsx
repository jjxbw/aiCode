import React from "react";

export function LessonCard({ title, summary }) {
  return (
    <article className="lesson-card">
      <h3>{title}</h3>
      <p>{summary}</p>
    </article>
  );
}
