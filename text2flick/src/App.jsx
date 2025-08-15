import React, { useState } from "react";

export default function App() {
  const [script, setScript] = useState("");
  const [mode, setMode] = useState("scene");

  return (
    <div className="min-h-screen bg-blue-50 p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-2">Text2Flick</h1>
      <p className="text-blue-500 italic mb-6">by Benheavens7 – Turn Scripts Into Stunning Videos</p>

      <textarea
        placeholder="Paste your script here..."
        className="w-full max-w-3xl h-40 p-4 border border-blue-300 rounded mb-4 resize-none"
        value={script}
        onChange={(e) => setScript(e.target.value)}
      />

      <div className="mb-4 flex gap-4">
        <label className="flex items-center gap-2">
          <input type="radio" name="mode" value="scene" checked={mode === "scene"} onChange={() => setMode("scene")} />
          Text-to-Scene Mode
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="mode" value="doodle" checked={mode === "doodle"} onChange={() => setMode("doodle")} />
          Doodle/Whiteboard Mode
        </label>
      </div>

      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg"
        onClick={() => alert('This would start building your video! 🎬')}
        disabled={!script}
      >
        Create Video
      </button>
    </div>
  );
}