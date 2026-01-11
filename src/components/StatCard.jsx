export default function StatCard({ label, value }) {
  return (
    <div className="bg-slate-50 border rounded-lg p-4 text-center">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}
