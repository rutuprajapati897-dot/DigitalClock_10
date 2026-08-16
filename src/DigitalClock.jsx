import React, { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup the timer when the component is removed
    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-6">
      <div className="w-full max-w-lg rounded-3xl bg-white/10 p-10 text-center shadow-2xl backdrop-blur-lg">

        {/* Header */}
        <div className="mb-8">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
            <span className="text-4xl">⏰</span>
          </div>

          <h1 className="text-3xl font-extrabold text-white">
            Digital Clock
          </h1>

          <p className="mt-2 text-sm text-blue-200">
            Current Local Time
          </p>
        </div>

        {/* Clock Display */}
        <div className="rounded-2xl border border-white/10 bg-black/40 px-5 py-8 shadow-inner">
          <p className="text-4xl font-bold tracking-widest text-white sm:text-5xl">
            {time.toLocaleTimeString()}
          </p>
        </div>

        {/* Date */}
        <p className="mt-6 text-lg font-medium text-blue-100">
          {time.toLocaleDateString()}
        </p>

        <p className="mt-2 text-sm text-gray-300">
          The clock updates every second.
        </p>
      </div>
    </div>
  );
}

export default DigitalClock;