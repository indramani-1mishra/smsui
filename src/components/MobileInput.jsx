export default function MobileInput({ value, onChange, valid, invalid }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-600">
        Mobile Numbers
      </label>

      <textarea
        className="w-full mt-2 p-3 border rounded-lg"
        rows="4"
        value={value}
        onChange={e => onChange(e.target.value)}
      />

      <div className="flex justify-between mt-2 text-sm">
        <span className="text-green-600">Valid: {valid}</span>
        <span className="text-red-600">Invalid: {invalid}</span>
        <span className="text-blue-600">Unique: {valid}</span>
      </div>
    </div>
  );
}
