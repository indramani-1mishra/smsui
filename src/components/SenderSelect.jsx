export default function SenderSelect({ value, onChange, options }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-600">Sender ID</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full mt-2 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      >
        {options.map(s => <option key={s}>{s}</option>)}
      </select>
    </div>
  );
}
