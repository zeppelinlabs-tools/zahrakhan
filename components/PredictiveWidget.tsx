"use client";

import React, { useState } from "react";
import { Sliders, Terminal, Play, RefreshCw } from "lucide-react";

export default function PredictiveWidget() {
  // Model Parameters State
  const [airport, setAirport] = useState("JFK");
  const [airline, setAirline] = useState("Delta");
  const [season, setSeason] = useState("Summer");
  const [timeOfDay, setTimeOfDay] = useState("Evening");
  const [weather, setWeather] = useState("Clear");

  // Output State
  const [probability, setProbability] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // Simple math weights simulating a Logistic Regression model (log-odds calculation)
  const calculateDelay = () => {
    setIsCalculating(true);
    setTerminalLogs([
      "Initializing model instance...",
      "Loading coefficients from weights.bin...",
      `Parsing features: Airport=${airport}, Airline=${airline}, Season=${season}, Time=${timeOfDay}, Weather=${weather}`,
      "Executing logit transform: z = Beta_0 + sum(Beta_i * X_i)..."
    ]);

    setTimeout(() => {
      // Base intercept
      let logOdds = -1.2; 

      // Airport weights
      if (airport === "JFK") logOdds += 0.2;
      if (airport === "EWR") logOdds += 0.5; // EWR is notoriously delayed
      if (airport === "LGA") logOdds += 0.1;

      // Airline weights
      if (airline === "JetBlue") logOdds += 0.4;
      if (airline === "United") logOdds += 0.3;
      if (airline === "American") logOdds += 0.2;
      if (airline === "Delta") logOdds -= 0.1; // Delta tends to be on time

      // Season weights
      if (season === "Summer") logOdds += 0.3; // Summer travel spike
      if (season === "Winter") logOdds += 0.4; // Winter storms
      if (season === "Spring") logOdds += 0.1;
      if (season === "Autumn") logOdds -= 0.2;

      // Time of day weights
      if (timeOfDay === "Evening") logOdds += 0.4;
      if (timeOfDay === "Night") logOdds += 0.5;
      if (timeOfDay === "Morning") logOdds -= 0.3;
      if (timeOfDay === "Afternoon") logOdds += 0.1;

      // Weather weights (huge modifier)
      if (weather === "Rain/Fog") logOdds += 0.8;
      if (weather === "Snow/Ice") logOdds += 1.2;
      if (weather === "Severe Storm") logOdds += 2.1;
      if (weather === "Clear") logOdds -= 0.5;

      // Logistic function: p = 1 / (1 + exp(-z))
      const prob = 1 / (1 + Math.exp(-logOdds));
      const percentage = Math.round(prob * 100);

      setProbability(percentage);
      setIsCalculating(false);
      setTerminalLogs(prev => [
        ...prev,
        `Computing probability: 1 / (1 + e^-(${logOdds.toFixed(3)}))`,
        `Prediction complete. Target delay risk evaluated: ${percentage}%`,
        `Recommendation: ${percentage > 60 ? "Re-route recommended" : "Proceed with flight plan"}`
      ]);
    }, 1200);
  };

  const resetCalculator = () => {
    setProbability(null);
    setTerminalLogs([]);
  };

  // Get status color based on percentage
  const getStatusColor = (pct: number) => {
    if (pct < 35) return { color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5", name: "Low Risk" };
    if (pct < 65) return { color: "text-amber-400 border-amber-500/20 bg-amber-500/5", name: "Moderate Risk" };
    return { color: "text-red-400 border-red-500/20 bg-red-500/5", name: "High Risk" };
  };

  return (
    <section id="sandbox" className="py-24 relative border-t border-zinc-900 bg-[#060608]">
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full glow-bg-violet opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] rounded-full glow-bg-cyan opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-violet-400 text-sm font-semibold uppercase tracking-wider mb-2">
            <Sliders className="w-4 h-4" />
            <span>Interactive Sandbox</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Data Science Simulator
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mt-3 leading-relaxed">
            Test a simulator modeled after Zahra&apos;s <strong>Flight Delay Evolution Project</strong>. Adjust parameters to estimate the mathematical probability of a departure delay.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Form */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Sliders className="w-4.5 h-4.5 text-violet-400" />
                Model Inputs (Predictors)
              </h3>

              <div className="space-y-5">
                {/* Airport */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 block">NYC Origin Airport</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["JFK", "LGA", "EWR"].map((ap) => (
                      <button
                        key={ap}
                        onClick={() => setAirport(ap)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-colors ${
                          airport === ap
                            ? "bg-violet-600/10 border-violet-500 text-white"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {ap}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Airline */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 block">Airline</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Delta", "United", "American", "JetBlue"].map((al) => (
                      <button
                        key={al}
                        onClick={() => setAirline(al)}
                        className={`py-2 rounded-lg text-[10px] font-bold border transition-colors ${
                          airline === al
                            ? "bg-violet-600/10 border-violet-500 text-white"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {al}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Season */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 block">Season of Travel</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Winter", "Spring", "Summer", "Autumn"].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSeason(s)}
                        className={`py-2 rounded-lg text-[10px] font-bold border transition-colors ${
                          season === s
                            ? "bg-violet-600/10 border-violet-500 text-white"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time of Day */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 block">Scheduled Time</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Morning", "Afternoon", "Evening", "Night"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTimeOfDay(t)}
                        className={`py-2 rounded-lg text-[10px] font-bold border transition-colors ${
                          timeOfDay === t
                            ? "bg-violet-600/10 border-violet-500 text-white"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Weather */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 block">Weather Conditions</label>
                  <select
                    value={weather}
                    onChange={(e) => setWeather(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs py-2.5 px-3 rounded-lg focus:outline-none focus:border-violet-500"
                  >
                    <option value="Clear">Clear Skies</option>
                    <option value="Rain/Fog">Light Rain / Foggy</option>
                    <option value="Snow/Ice">Snow / Ice Accumulation</option>
                    <option value="Severe Storm">Severe Thunderstorm / Wind Shear</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Run Button */}
            <div className="mt-8 flex gap-2">
              <button
                onClick={calculateDelay}
                disabled={isCalculating}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold hover:scale-[1.01] hover:shadow-lg hover:shadow-violet-500/5 active:scale-95 disabled:opacity-50 transition-all text-xs"
              >
                {isCalculating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Fitting Regression...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Run Inference</span>
                  </>
                )}
              </button>
              {probability !== null && (
                <button
                  onClick={resetCalculator}
                  className="px-4 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Outputs / Results Panel */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Main Result Card */}
            <div className="glass-card rounded-2xl p-6 md:p-8 flex-1 flex flex-col justify-center items-center relative overflow-hidden">
              {probability === null ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4 text-zinc-500">
                    <Sliders className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-zinc-300 mb-1">Awaiting Parameters</h4>
                  <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
                    Choose variables on the left pane and run the model inference engine to analyze delay risk.
                  </p>
                </div>
              ) : (
                <div className="w-full text-center">
                  <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                    Computed Output Probability
                  </span>
                  
                  {/* Big Number */}
                  <div className="my-6">
                    <div className="text-6xl md:text-7xl font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                      {probability}%
                    </div>
                  </div>

                  {/* Status Badge */}
                  {(() => {
                    const status = getStatusColor(probability);
                    return (
                      <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold mb-6 select-none bg-zinc-900">
                        <span className={`w-2 h-2 rounded-full ${probability < 35 ? 'bg-emerald-400' : probability < 65 ? 'bg-amber-400' : 'bg-red-400'}`} />
                        <span className={probability < 35 ? 'text-emerald-400' : probability < 65 ? 'text-amber-400' : 'text-red-400'}>{status.name}</span>
                      </div>
                    );
                  })()}

                  {/* Explanation Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-zinc-900 text-left">
                    <div>
                      <div className="text-[10px] font-semibold text-zinc-500 mb-0.5">Model Accuracies</div>
                      <div className="text-sm font-bold text-white">~70.0% (AUC)</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold text-zinc-500 mb-0.5">Feature Set</div>
                      <div className="text-xs font-mono text-zinc-300">5 Categorical</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Model Logs Console */}
            <div className="glass-card rounded-2xl p-4 md:p-5 h-44 flex flex-col font-mono">
              <div className="flex items-center justify-between text-xs text-zinc-500 mb-3 border-b border-zinc-900 pb-2">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Interactive Shell Logs</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                  sandbox-v1.0.0
                </span>
              </div>
              <div className="flex-1 overflow-y-auto text-[10px] text-zinc-400 space-y-1.5 scrollbar-thin">
                {terminalLogs.length === 0 ? (
                  <span className="text-zinc-600 block italic">Terminal is idle. Awaiting instruction...</span>
                ) : (
                  terminalLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-violet-500 font-extrabold shrink-0">&gt;</span>
                      <span className="leading-normal">{log}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
