import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useMemo } from "react";

export default function TimeSeriesChart({ data = [], color = "#6366f1", period = "weekly" }) {
  const label = useMemo(() => (period === "monthly" ? "Monthly" : period === "yearly" ? "Yearly" : "Weekly"), [period]);
  
  // Transform backend data to chart format
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return [
        { date: "No Data", cases: 0 }
      ];
    }
    
    return data.map((item, index) => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      cases: Math.round(item.outbreakRiskScore * 100) || 0,
      riskScore: item.outbreakRiskScore,
      district: item.district
    }));
  }, [data]);
  return (
    <div className="w-full h-60">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.5} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#64748b" }} />
          <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
          <Tooltip labelFormatter={() => label} cursor={{ stroke: color, strokeWidth: 1 }} />
          <Area type="monotone" dataKey="cases" stroke={color} fillOpacity={1} fill="url(#colorCases)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}


