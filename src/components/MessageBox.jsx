export default function MessageBox({ value, onChange }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-600">Message</label>
      <textarea
        className="w-full mt-2 p-3 border rounded-lg"
        rows="5"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
