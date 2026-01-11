export default function TemplateSelect({ value, onChange, templates }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-600">Template</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full mt-2 p-2 border rounded-lg"
      >
        <option value="">Select Template</option>
        {templates.map(t => (
          <option key={t.id} value={t.id}>
            {t.text.slice(0,40)}
          </option>
        ))}
        <option value="__custom">Custom</option>
      </select>
    </div>
  );
}
