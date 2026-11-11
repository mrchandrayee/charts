import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, ScatterChart, Scatter,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Wind, Droplets, Sun, CloudRain, ThermometerSun } from "lucide-react";

// ---- Station 14 log data (14-day window, fictional but internally consistent) ----
const days = ["1 Sep","2 Sep","3 Sep","4 Sep","5 Sep","6 Sep","7 Sep","8 Sep","9 Sep","10 Sep","11 Sep","12 Sep","13 Sep","14 Sep"];

const temp = [30,31,29,28,27,28,30,32,33,31,29,28,27,26].map((t, i) => ({ day: days[i], t }));
const rain = [0,4,12,26,31,18,2,0,0,6,22,34,19,3].map((r, i) => ({ day: days[i], r }));
const humidity = [68,71,79,86,88,83,74,66,64,72,84,90,85,73].map((h, i) => ({ day: days[i], h }));
const windTemp = [
  { wind: 6, t: 30 },{ wind: 9, t: 31 },{ wind: 14, t: 29 },{ wind: 21, t: 28 },
  { wind: 26, t: 27 },{ wind: 19, t: 28 },{ wind: 8, t: 30 },{ wind: 5, t: 32 },
  { wind: 7, t: 33 },{ wind: 12, t: 31 },{ wind: 23, t: 29 },{ wind: 29, t: 28 },
  { wind: 24, t: 27 },{ wind: 10, t: 26 },
];
const sky = [
  { name: "Clear", value: 5, color: "#C99A3E" },
  { name: "Overcast", value: 4, color: "#7C8471" },
  { name: "Showers", value: 4, color: "#3C6E71" },
  { name: "Heavy rain", value: 1, color: "#8C4A3B" },
];

const ink = "#23281F";
const paper = "#EDEEE7";
const line = "#C9C5B8";

function Panel({ eyebrow, title, reading, unit, children, wide }) {
  return (
    <div className={`relative border border-[#C9C5B8] bg-[#F4F3EE] p-5 ${wide ? "col-span-2" : ""}`}>
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <p className="text-[13px] tracking-wide text-[#5B6152]">{eyebrow}</p>
          <h3 className="font-serif text-lg text-[#23281F] leading-snug">{title}</h3>
        </div>
        {reading && (
          <p className="font-mono text-2xl text-[#23281F] tabular-nums">
            {reading}<span className="text-sm text-[#7C8471] ml-1">{unit}</span>
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

function CustomTooltip({ active, payload, label, suffix }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-[#23281F] text-[#EDEEE7] px-2.5 py-1.5 font-mono text-xs">
      <div className="opacity-70">{label}</div>
      <div>{payload[0].value}{suffix}</div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("log");
  const avgTemp = (temp.reduce((s, d) => s + d.t, 0) / temp.length).toFixed(1);
  const totalRain = rain.reduce((s, d) => s + d.r, 0);
  const avgHumidity = Math.round(humidity.reduce((s, d) => s + d.h, 0) / humidity.length);

  return (
    <div className="min-h-screen w-full" style={{ background: paper, color: ink }}>
      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Summary strip */}
        <div className="grid grid-cols-3 gap-px bg-[#23281F] mb-8">
          {[
            { icon: ThermometerSun, label: "mean temperature", value: avgTemp, unit: "°C" },
            { icon: CloudRain, label: "total rainfall", value: totalRain, unit: "mm" },
            { icon: Droplets, label: "mean humidity", value: avgHumidity, unit: "%" },
          ].map(({ icon: Icon, label, value, unit }) => (
            <div key={label} className="bg-[#EDEEE7] px-5 py-4 flex items-center gap-3">
              <Icon size={20} className="text-[#3C6E71] shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-[12px] text-[#7C8471]">{label}</p>
                <p className="font-mono text-xl tabular-nums">{value}<span className="text-sm text-[#7C8471]">{unit}</span></p>
              </div>
            </div>
          ))}
        </div>

        {/* Temperature — hero line chart */}
        <Panel eyebrow="daily readout" title="Temperature" reading={temp[temp.length - 1].t} unit="°C, today" wide>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={temp} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={line} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#7C8471" }} axisLine={{ stroke: line }} tickLine={false} interval={1} />
              <YAxis domain={[20, 36]} tick={{ fontSize: 11, fill: "#7C8471" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip suffix="°C" />} />
              <Line type="monotone" dataKey="t" stroke="#8C4A3B" strokeWidth={2.5} dot={{ r: 2.5, fill: "#8C4A3B" }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        {/* Second row: rain + humidity */}
        <div className="grid grid-cols-2 gap-5 mt-5">
          <Panel eyebrow="rain gauge" title="Rainfall" reading={rain[rain.length - 1].r} unit="mm">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={rain} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid stroke={line} vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#7C8471" }} axisLine={{ stroke: line }} tickLine={false} interval={2} />
                <YAxis tick={{ fontSize: 10, fill: "#7C8471" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip suffix="mm" />} cursor={{ fill: "#3C6E7115" }} />
                <Bar dataKey="r" fill="#3C6E71" radius={[1, 1, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>

          <Panel eyebrow="hygrometer" title="Humidity" reading={humidity[humidity.length - 1].h} unit="%">
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={humidity} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="humidFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C99A3E" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#C99A3E" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={line} vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#7C8471" }} axisLine={{ stroke: line }} tickLine={false} interval={2} />
                <YAxis domain={[55, 95]} tick={{ fontSize: 10, fill: "#7C8471" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip suffix="%" />} />
                <Area type="monotone" dataKey="h" stroke="#C99A3E" strokeWidth={2} fill="url(#humidFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </Panel>
        </div>

        {/* Third row: scatter + donut */}
        <div className="grid grid-cols-2 gap-5 mt-5">
          <Panel eyebrow="anemometer vs thermometer" title="Wind against temperature">
            <ResponsiveContainer width="100%" height={190}>
              <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid stroke={line} />
                <XAxis type="number" dataKey="wind" name="wind" unit=" km/h" tick={{ fontSize: 10, fill: "#7C8471" }} axisLine={{ stroke: line }} tickLine={false} />
                <YAxis type="number" dataKey="t" name="temp" unit="°C" domain={[24, 34]} tick={{ fontSize: 10, fill: "#7C8471" }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload;
                  return (
                    <div className="bg-[#23281F] text-[#EDEEE7] px-2.5 py-1.5 font-mono text-xs">
                      <div>{p.wind} km/h wind</div>
                      <div>{p.t}°C</div>
                    </div>
                  );
                }} />
                <Scatter data={windTemp} fill="#8C4A3B" fillOpacity={0.75} />
              </ScatterChart>
            </ResponsiveContainer>
            <p className="text-[12px] text-[#7C8471] mt-1 flex items-center gap-1.5">
              <Wind size={13} strokeWidth={1.5} /> cooler mornings tend to be windier
            </p>
          </Panel>

          <Panel eyebrow="sky condition, 14 days" title="Days by cover">
            <div className="flex items-center gap-6">
              <ResponsiveContainer width="50%" height={180}>
                <PieChart>
                  <Pie data={sky} dataKey="value" nameKey="name" innerRadius={45} outerRadius={72} paddingAngle={2} stroke="none">
                    {sky.map((s) => <Cell key={s.name} fill={s.color} />)}
                  </Pie>
                  <Tooltip content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const p = payload[0];
                    return (
                      <div className="bg-[#23281F] text-[#EDEEE7] px-2.5 py-1.5 font-mono text-xs">
                        {p.name}: {p.value}d
                      </div>
                    );
                  }} />
                </PieChart>
              </ResponsiveContainer>
              <ul className="space-y-2 text-[13px]">
                {sky.map((s) => (
                  <li key={s.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 shrink-0" style={{ background: s.color }} />
                    <span className="text-[#5B6152]">{s.name}</span>
                    <span className="font-mono text-[#23281F] ml-auto pl-3">{s.value}d</span>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
