import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';

export function LineChartWidget({
  data = [],
  labels = [],
  color = '#2563EB',
  height = 185,
}) {
  const chartData = data.map((d, i) => ({
    value: Number(d.value) || 0,
    label: labels[i] || d.label,
    index: i,
  }));

  return (
    <div className="krono-chart-shell" style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 14, right: 14, left: -16, bottom: 6 }}>
          <defs>
            <linearGradient id="kronoBlueArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.34} />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity={0.10} />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(148, 163, 184, 0.22)" vertical={false} />
          <XAxis
            interval={0}
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--mu)', fontSize: 11, fontWeight: 600 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'var(--mu)', fontSize: 10, fontWeight: 600 }}
            tickCount={4}
          />
          <Tooltip
            cursor={{ stroke: 'rgba(56, 189, 248, 0.45)', strokeWidth: 1.5, strokeDasharray: '3 3' }}
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="krono-chart-tooltip">
                    <span>{label}</span>
                    <b>{payload[0].value} min</b>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="none"
            fillOpacity={1}
            fill="url(#kronoBlueArea)"
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            strokeLinejoin="round"
            strokeLinecap="round"
            dot={({ cx, cy, index }) => (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={index === chartData.length - 1 ? 5.5 : 3.5}
                fill={index === chartData.length - 1 ? '#38BDF8' : '#FFFFFF'}
                stroke={color}
                strokeWidth={2.5}
              />
            )}
            activeDot={{ r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', strokeWidth: 2.5 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
