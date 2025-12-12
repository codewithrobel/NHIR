import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedCard from "../components/AnimatedCard";
import RadarMap from "../components/map/RadarMap";
import TimeSeriesChart from "../components/charts/TimeSeriesChart";
import AlertsPanel from "../components/panels/AlertsPanel";
import SearchableSelect from "../components/SearchableSelect";
import { SummaryAPI, AlertsAPI } from "../api/endpoints";
import { getRange } from "../utils/dateRange";

export default function DistrictWise() {
  const [state, setState] = useState("Guwahati");
  const [pending, setPending] = useState(false);
  const [series, setSeries] = useState([]);
  const [period, setPeriod] = useState("weekly");
  const [points, setPoints] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [allDistricts, setAllDistricts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load initial data and district list
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        
        // Get all districts from latest summary (North-Eastern states only)
        const summaryData = await SummaryAPI.getLatest();
        const northeastDistricts = [
          // Assam
          "Guwahati", "Dibrugarh", "Jorhat", "Tinsukia", "Nagaon", "Karimganj", "Silchar",
          // Arunachal Pradesh
          "Itanagar", "Tawang", "Pasighat",
          // Manipur
          "Imphal", "Senapati", "Churachandpur",
          // Meghalaya
          "Shillong", "Tura", "Jowai",
          // Mizoram
          "Aizawl", "Lunglei", "Champhai",
          // Nagaland
          "Kohima", "Dimapur", "Mokokchung",
          // Tripura
          "Agartala", "Udaipur", "Dharmanagar",
          // Sikkim
          "Gangtok", "Namchi", "Mangan"
        ];
        
        // Filter districts that exist in the database
        const availableDistricts = summaryData
          .filter(item => northeastDistricts.includes(item.district))
          .map(item => ({
            value: item.district,
            label: item.district
          }));
        
        setAllDistricts(availableDistricts);
        
        // Load initial district data
        if (availableDistricts.length > 0) {
          await fetchStateData(state);
        }
      } catch (error) {
        console.error("Failed to load initial data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Fetch real data from backend
  const fetchStateData = async (districtName) => {
    try {
      setPending(true);
      
      // Fetch district trend data
      const trendData = await SummaryAPI.getDistrictTrend(districtName);
      
      // Transform trend data for chart
      const chartData = trendData.map((item, index) => ({
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        cases: item.hospitalCaseCount || 0,
        risk: item.outbreakRiskScore || 0,
        severe: item.severeCaseCount || 0,
        // Add additional data for better chart display
        riskScore: Math.round((item.outbreakRiskScore || 0) * 100),
        pharmaSales: item.pharmaSalesCount || 0,
        socialPosts: item.socialPostsCount || 0
      }));
      
      setSeries(chartData);
      
      // Create map points for the district (only if there are alerts/risk)
      const districtCoords = {
        "Aizawl": { lat: 23.7271, lng: 92.7176 },
        "Dibrugarh": { lat: 27.4728, lng: 95.0019 },
        "Guwahati": { lat: 26.1445, lng: 91.7362 },
        "Imphal": { lat: 24.8170, lng: 93.9368 },
        "Itanagar": { lat: 27.0844, lng: 93.6053 },
        "Kohima": { lat: 25.6751, lng: 94.1083 },
        "Shillong": { lat: 25.5788, lng: 91.8933 },
        "Silchar": { lat: 24.8167, lng: 92.8000 },
        "Agartala": { lat: 23.8315, lng: 91.2862 },
        "Gangtok": { lat: 27.3314, lng: 88.6138 },
        "Tezpur": { lat: 26.6331, lng: 92.7925 },
        "Jorhat": { lat: 26.7500, lng: 94.2167 },
        "Tinsukia": { lat: 27.4833, lng: 95.3667 },
        "Nagaon": { lat: 26.3500, lng: 92.6833 },
        "Karimganj": { lat: 24.8667, lng: 92.3500 }
      };
      
      const coords = districtCoords[districtName] || { lat: 26.1445, lng: 91.7362 };
      const latestData = trendData[trendData.length - 1] || {};
      
      // Only show district on map if there's actual risk or cases
      if (latestData.outbreakRiskScore > 0.3 || latestData.hospitalCaseCount > 0) {
        setPoints([{
          id: 1,
          name: districtName,
          lat: coords.lat,
          lng: coords.lng,
          risk: latestData.outbreakRiskScore || 0,
          cases: latestData.hospitalCaseCount || 0,
          severe: latestData.severeCaseCount || 0
        }]);
      } else {
        setPoints([]); // No points if no significant risk
      }
      
      // Fetch alerts for this district
      const alertsData = await AlertsAPI.list({ threshold: 0.5 });
      const districtAlerts = alertsData.filter(alert => 
        alert.district === districtName
      ).map((alert, index) => ({
        id: alert.id || index + 1,
        message: `${alert.district} outbreak risk ${(alert.outbreakRiskScore * 100).toFixed(0)}% (${alert.outbreakRiskScore >= 0.8 ? 'HIGH' : alert.outbreakRiskScore >= 0.6 ? 'MED' : 'LOW'})`,
        district: alert.district,
        riskScore: alert.outbreakRiskScore
      }));
      
      setAlerts(districtAlerts);
      
    } catch (error) {
      console.error("Failed to fetch district data:", error);
    } finally {
    setPending(false);
    }
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="md:col-span-2 space-y-6">
        <AnimatedCard delay={0.1} className="glass-card">
          <div className="flex flex-col items-center gap-3">
            <h4 className="section-title">District wise view</h4>
            <div className="flex items-center gap-3">
              <SearchableSelect
                className="min-w-[16rem]"
                value={state}
                onChange={(v) => setState(v)}
                options={allDistricts}
                disabled={loading}
              />
              <button
                className="px-4 py-2 rounded-lg bg-sky-600 text-white text-sm font-medium shadow hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed"
                onClick={() => fetchStateData(state)}
                disabled={pending || loading}
              >
                {pending ? "Loading..." : loading ? "Initializing..." : "Proceed"}
              </button>
            </div>
          </div>
          <div className="mt-4">
            {loading ? (
              <div className="w-full h-72 bg-gray-100 rounded-xl flex items-center justify-center">
                <div className="text-gray-500">Loading map data...</div>
              </div>
            ) : (
              <RadarMap points={points} />
            )}
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.2} className="glass-card">
          <div className="flex items-center justify-between mb-2">
            <h4 className="section-title">Trend Analysis</h4>
            <div className="flex items-center gap-2">
              <button 
                className={`text-xs px-2 py-1 rounded ${period==='yearly'?'bg-sky-600 text-white':'bg-slate-100 text-slate-700'}`} 
                onClick={()=>{setPeriod('yearly'); fetchStateData(state);}}
                disabled={pending || loading}
              >
                Yearly
              </button>
              <button 
                className={`text-xs px-2 py-1 rounded ${period==='monthly'?'bg-sky-600 text-white':'bg-slate-100 text-slate-700'}`} 
                onClick={()=>{setPeriod('monthly'); fetchStateData(state);}}
                disabled={pending || loading}
              >
                Monthly
              </button>
              <button 
                className={`text-xs px-2 py-1 rounded ${period==='weekly'?'bg-sky-600 text-white':'bg-slate-100 text-slate-700'}`} 
                onClick={()=>{setPeriod('weekly'); fetchStateData(state);}}
                disabled={pending || loading}
              >
                Weekly
              </button>
              <span className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full">{state}</span>
            </div>
          </div>
          {loading ? (
            <div className="w-full h-60 bg-gray-100 rounded-xl flex items-center justify-center">
              <div className="text-gray-500">Loading trend data...</div>
            </div>
          ) : (
          <TimeSeriesChart data={series} period={period} />
          )}
        </AnimatedCard>
      </div>

      <div className="space-y-6">
        <AlertsPanel alerts={alerts} className="glass-card" />
      </div>
    </motion.div>
  );
}


