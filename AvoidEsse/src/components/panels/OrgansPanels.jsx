import AnimatedCard from "../AnimatedCard";

export default function OrgansPanels() {
  const panels = [
    { id: 1, name: "Gastrointestinal", status: "Elevated", color: "bg-amber-100 text-amber-700" },
    { id: 2, name: "Respiratory", status: "Normal", color: "bg-emerald-100 text-emerald-700" },
    { id: 3, name: "Dermatology", status: "Watch", color: "bg-sky-100 text-sky-700" },
  ];

  return (
    <AnimatedCard>
      <h4 className="section-title">Organ System Signals</h4>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {panels.map((p) => (
          <div key={p.id} className={`rounded-xl p-4 border border-slate-200 ${p.color}`}>
            <div className="font-semibold">{p.name}</div>
            <div className="text-sm">Status: {p.status}</div>
          </div>
        ))}
      </div>
    </AnimatedCard>
  );
}

