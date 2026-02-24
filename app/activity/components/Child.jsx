"use client";

export default function Child({ handleClick }) {
  return (
    <button onClick={handleClick}>
      Click Child Button
    </button>
  );
}