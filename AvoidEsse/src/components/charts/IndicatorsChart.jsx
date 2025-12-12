import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useMemo } from "react";

export default function IndicatorsChart({ data = [], color = "#0ea5e9" }) {
  // Transform summary data to indicators
  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return [
        { indicator: "No Data", value: 0 }
      ];
    }
    
    // Calculate indicators from summary data
    const totalCases = data.reduce((sum, item) => sum + (item.hospitalCaseCount || 0), 0);
    const totalSevere = data.reduce((sum, item) => sum + (item.severeCaseCount || 0), 0);
    const totalPharma = data.reduce((sum, item) => sum + (item.pharmaSalesCount || 0), 0);
    const totalSocial = data.reduce((sum, item) => sum + (item.socialPostsCount || 0), 0);
    const totalNegative = data.reduce((sum, item) => sum + (item.negativePostsCount || 0), 0);
    
    return [
      { indicator: "Hospital Cases", value: totalCases },
      { indicator: "Severe Cases", value: totalSevere },
      { indicator: "Medicine Sales", value: totalPharma },
      { indicator: "Social Posts", value: totalSocial },
      { indicator: "Negative Posts", value: totalNegative }
    ];
  }, [data]);
  return (
    <div className="w-full h-60">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="indicator" tick={{ fontSize: 12, fill: "#64748b" }} />
          <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
          <Tooltip />
          <Bar dataKey="value" fill={color} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}


