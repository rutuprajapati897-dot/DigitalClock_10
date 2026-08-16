import React from "react";
import DigitalClock from "./DigitalClock";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-4xl font-extrabold text-white">
          ⏰ Digital Clock
        </h1>

        <div className="rounded-3xl bg-white/10 p-8 shadow-2xl backdrop-blur-md">
          <DigitalClock />
        </div>
      </div>
    </div>
  );
}

export default App;