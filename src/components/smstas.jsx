import StatCard from "./StatCard";

export default function SmsStats({ encoding, chars, parts, total }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <StatCard label="Encoding" value={encoding} />
      <StatCard label="Characters" value={chars} />
      <StatCard label="Parts" value={parts} />
      <StatCard label="Total SMS" value={total} />
    </div>
  );
}
