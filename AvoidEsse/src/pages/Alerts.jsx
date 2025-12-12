import { useMemo, useState, useEffect } from "react";
import { getResolutions, exportResolutionsCSV } from "../store/resolutions";
import jsPDF from "jspdf";
import AlertsPanel from "../components/panels/AlertsPanel";
import { AlertsAPI } from "../api/endpoints";

export default function Alerts() {
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch active alerts from backend
    AlertsAPI.list({ threshold: 0.4 })
      .then((alerts) => {
        // Transform backend data to match frontend format
        const transformedAlerts = alerts.map((alert, index) => {
          const riskPercentage = (alert.outbreakRiskScore * 100).toFixed(0);

          return {
            id: alert.id || index + 1,
            district: alert.district,
            date: new Date(alert.date).toISOString().split("T")[0],
            message: `🚨 ${alert.district} - ${alert.diagnosis} detected! Risk: ${riskPercentage}% (${alert.alertLevel}) - ${alert.hospitalCaseCount} cases, ${alert.severeCaseCount} severe`,
            riskScore: alert.outbreakRiskScore,
            disease: alert.diagnosis,
            riskLevel: alert.alertLevel, // using directly from backend
            cases: alert.hospitalCaseCount,
            severe: alert.severeCaseCount,
          };
        });
        setActiveAlerts(transformedAlerts);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch alerts:", err);
        setLoading(false);
      });
  }, []);

  const [resolvedKey, setResolvedKey] = useState(0);
  const resolved = useMemo(() => getResolutions(), [resolvedKey]);

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-semibold">Alerts</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Active</h3>
          {loading ? (
            <div className="bg-white rounded-2xl shadow p-6 text-center">
              <div className="text-slate-500">Loading alerts...</div>
            </div>
          ) : (
            <AlertsPanel
              alerts={activeAlerts}
              onResolved={() => setResolvedKey((k) => k + 1)}
            />
          )}
        </div>

        {/* Resolved Alerts */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Resolved</h3>
            <button
              className="px-3 py-1.5 rounded bg-sky-600 text-white text-sm hover:bg-sky-700"
              onClick={() => {
                const url = exportResolutionsCSV();
                const a = document.createElement("a");
                a.href = url;
                a.download = "resolutions.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Download CSV
            </button>
          </div>

          <div className="mb-3">
            <button
              className="px-3 py-1.5 rounded bg-emerald-600 text-white text-sm hover:bg-emerald-700"
              onClick={async () => {
                const userName =
                  localStorage.getItem("user_name") || "Authorized Signatory";
                const employeeId =
                  localStorage.getItem("employee_id") || "________";

                const doc = new jsPDF({ unit: "pt", format: "a4" });
                const pageWidth = doc.internal.pageSize.getWidth();
                const pageHeight = doc.internal.pageSize.getHeight();
                const margin = 50;
                const yStart = margin + 10;
                const logoSize = 120;
                const logoX = (pageWidth - logoSize) / 2;

                // Border frame
                doc.setDrawColor(60, 180, 200);
                doc.setLineWidth(2);
                doc.rect(
                  margin / 2,
                  margin / 2,
                  pageWidth - margin,
                  pageHeight - margin,
                  "S"
                );

                // Load logo
                let dataUrl = null;
                try {
                  const res = await fetch("/logo-final.png", {
                    cache: "no-store",
                  });
                  if (res.ok) {
                    const blob = await res.blob();
                    dataUrl = await new Promise((resolve, reject) => {
                      const reader = new FileReader();
                      reader.onload = () => resolve(reader.result);
                      reader.onerror = reject;
                      reader.readAsDataURL(blob);
                    });
                  }
                } catch {}

                if (dataUrl) {
                  try {
                    doc.addImage(dataUrl, "PNG", logoX, yStart, logoSize, logoSize);
                  } catch {}
                }

                // Titles
                const titleY = yStart + (dataUrl ? logoSize : 20) + 30;
                doc.setFontSize(22);
                doc.text("Government Completion Certificate", pageWidth / 2, titleY, {
                  align: "center",
                });

                doc.setFontSize(13);
                doc.text("Issued by AvoidEsse Application", pageWidth / 2, titleY + 20, {
                  align: "center",
                });

                // Body
                const body = `This is to certify that the project North-East AquaHealth Monitor has been successfully completed.\n\nThe project was evaluated and found to meet required standards. This certificate is issued as an official record of completion and acknowledgment of the coordinated efforts by the concerned departments and stakeholders.\n\nGenerated digitally by the AvoidEsse application.`;
                const textWidth = pageWidth - margin * 2;
                const lines = doc.splitTextToSize(body, textWidth);
                doc.text(lines, margin, titleY + 60);

                // Details
                const detailsY = titleY + 60 + lines.length * 14 + 20;
                const issueDate = new Date().toLocaleDateString();
                const certNo = `CERT-${Date.now()}`;
                doc.text(`Certificate No.: ${certNo}`, margin, detailsY + 20);
                doc.text(`Issue Date: ${issueDate}`, margin, detailsY + 40);
                doc.text(`Authorized Signatory: ${userName}`, margin, detailsY + 60);
                doc.text(`Employee ID: ${employeeId}`, margin, detailsY + 80);

                // Footer
                doc.setFontSize(9);
                doc.text(
                  "Generated by AvoidEsse • https://avoidesse.local",
                  pageWidth / 2,
                  pageHeight - margin / 2,
                  { align: "center" }
                );

                doc.save("completion_certificate.pdf");
              }}
            >
              Download Certificate (PDF)
            </button>
          </div>

          {/* Resolved List */}
          <div className="bg-white rounded-2xl shadow p-3 max-h-72 overflow-y-auto">
            {resolved.length === 0 && (
              <div className="text-sm text-slate-500">No resolutions yet.</div>
            )}
            <ul className="space-y-2">
              {resolved.map((r) => (
                <li key={r.id} className="p-2 border rounded">
                  <div className="text-sm font-semibold">
                    {r.district} – {r.date}
                  </div>
                  <div className="text-sm text-slate-700">{r.action}</div>
                  <div className="text-xs text-slate-500">
                    Resolved at {new Date(r.resolvedAt).toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
