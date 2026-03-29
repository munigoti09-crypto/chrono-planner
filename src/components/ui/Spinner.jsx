import React from "react";

/** Small spinning loader for button loading states */
export default function Spinner({ size = 4 }) {
  return (
    <div
      className={`w-${size} h-${size} rounded-full border-2 border-white/30 border-t-white animate-spin`}
    />
  );
}
