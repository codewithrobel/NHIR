import { motion } from "framer-motion";
import RiskCard from "../components/cards/RiskCard";
import AlertsPanel from "../components/panels/AlertsPanel";
import AnimatedCard from "../components/AnimatedCard";
import RadarMap from "../components/map/RadarMap";
import TimeSeriesChart from "../components/charts/TimeSeriesChart";
import IndicatorsChart from "../components/charts/IndicatorsChart";
import { AlertsAPI, SummaryAPI } from "../api/endpoints";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [alerts, setAlerts] = useState([]);
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch Alerts + Summary in parallel
        const [alertsRes, summaryRes] = await Promise.all([
          AlertsAPI.list({ threshold: 0.4 }),
          SummaryAPI.getLatest(),
        ]);

        // Transform alerts for frontend
        const transformedAlerts = (alertsRes || []).map((alert, index) => {
          const riskLevel =
            alert.outbreakRiskScore >= 0.8
              ? "HIGH"
              : alert.outbreakRiskScore >= 0.6
              ? "MEDIUM"
              : "LOW";

          const riskPercentage = (alert.outbreakRiskScore * 100).toFixed(0);

          return {
            id: alert.id || index + 1,
            message: `🚨 ${alert.district} - ${alert.diagnosis} detected! Risk: ${riskPercentage}% (${riskLevel}) - ${alert.hospitalCaseCount} cases, ${alert.severeCaseCount} severe`,
            district: alert.district,
            riskScore: alert.outbreakRiskScore,
            cases: alert.hospitalCaseCount,
            severe: alert.severeCaseCount,
            date: alert.date,
            disease: alert.diagnosis,
            riskLevel,
          };
        });

        setAlerts(transformedAlerts);
        setSummary(summaryRes || []);
      } catch (err) {
        console.error("Data fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ====== AGGREGATED METRICS ======
  const totalCases = summary.reduce((sum, item) => sum + (item.hospitalCaseCount || 0), 0);
  const totalSevereCases = summary.reduce((sum, item) => sum + (item.severeCaseCount || 0), 0);
  const totalPharmaSales = summary.reduce((sum, item) => sum + (item.pharmaSalesCount || 0), 0);
  const totalNegativePosts = summary.reduce((sum, item) => sum + (item.negativePostsCount || 0), 0);

  const avgRiskScore =
    summary.length > 0
      ? Math.round(
          (summary.reduce((sum, item) => sum + (item.outbreakRiskScore || 0), 0) /
            summary.length) *
            100
        )
      : 0;

  return (
    <motion.div
      className="relative grid grid-cols-1 md:grid-cols-3 gap-6 p-6 min-h-screen"
      style={{
        backgroundImage: "url('/dashboard-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-0 bg-white/60 pointer-events-none" />

      {/* LEFT SIDE – Stats + Map */}
      <div className="md:col-span-2 space-y-6 relative z-10">
        {/* Risk Cards */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-700 font-semibold text-lg">
              Health Monitoring Dashboard
            </h3>
            <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full font-medium">
              Live Data
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <RiskCard
              title="Total Cases"
              value={totalCases.toLocaleString()}
              status={totalCases > 100 ? "high" : totalCases > 50 ? "medium" : "low"}
              trend="Live Data"
            />
            <RiskCard
              title="Severe Cases"
              value={totalSevereCases.toLocaleString()}
              status={totalSevereCases > 20 ? "high" : totalSevereCases > 10 ? "medium" : "low"}
              trend="Live Data"
            />
            <RiskCard
              title="Medicine Sales"
              value={totalPharmaSales.toLocaleString()}
              status={totalPharmaSales > 500 ? "high" : totalPharmaSales > 200 ? "medium" : "low"}
              trend="Live Data"
            />
            <RiskCard
              title="Outbreak Risk"
              value={`${avgRiskScore}%`}
              status={avgRiskScore >= 70 ? "high" : avgRiskScore >= 40 ? "medium" : "low"}
              trend="Live Data"
            />
          </div>
        </section>

        {/* Interactive Map */}
        <AnimatedCard delay={0.2} className="glass-card">
          <h4 className="section-title">North-Eastern States Health Map</h4>
          <RadarMap points={alerts} />
        </AnimatedCard>

        {/* Trend Analysis */}
        <AnimatedCard delay={0.3} className="glass-card">
          <h4 className="section-title">Trend Analysis</h4>
          <TimeSeriesChart data={summary} />
        </AnimatedCard>
      </div>

      {/* RIGHT SIDE – Alerts + Indicators */}
      <div className="space-y-6 relative z-10">
        <AlertsPanel alerts={alerts} className="glass-card" />

        <AnimatedCard delay={0.4} className="glass-card">
          <h4 className="section-title">Additional Indicators</h4>
          {loading ? (
            <div className="w-full h-60 bg-gray-100 rounded-xl flex items-center justify-center">
              <div className="text-gray-500">Loading indicators...</div>
            </div>
          ) : (
            <IndicatorsChart data={summary} />
          )}
        </AnimatedCard>
      </div>
    </motion.div>
  );
}
