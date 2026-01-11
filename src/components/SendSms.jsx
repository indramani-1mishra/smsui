import { useMemo, useState } from "react";
import { calculateParts } from "../utils/gsm";

import SenderSelect from "./SenderSelect";
import TemplateSelect from "./TemplateSelect";
import MobileInput from "./MobileInput";
import MessageBox from "./MessageBox";
import SmsStats from "./smstas";


const defaultSenders = ["SENDER1", "TESTCO", "MYBRAND"];
const defaultTemplates = [
  { id: "t1", text: "Hello, your OTP is 123456." },
  { id: "t2", text: "Reminder: your appointment is tomorrow at 10:00 AM." },
];

function parseNumbers(input) {
  const raw = input.split(/[,;\n\s]+/).filter(Boolean);
  const re = /^[6-9]\d{9}$/;

  const valid = [];
  const invalid = [];
  const seen = new Set();

  for (let n of raw) {
    if (!re.test(n)) invalid.push(n);
    else if (!seen.has(n)) {
      seen.add(n);
      valid.push(n);
    }
  }

  return { valid, invalid };
}

export default function SendSms() {
  const [sender, setSender] = useState(defaultSenders[0]);
  const [templateId, setTemplateId] = useState("");
  const [msg, setMsg] = useState("");
  const [numbersTxt, setNumbersTxt] = useState("");
  const [status, setStatus] = useState("");

  const selectedTemplate = defaultTemplates.find((t) => t.id === templateId);

  const { encoding, chars, parts } = useMemo(
    () => calculateParts(msg),
    [msg]
  );

  const { valid, invalid } = useMemo(
    () => parseNumbers(numbersTxt),
    [numbersTxt]
  );

  const totalSms = parts * valid.length;

  function onTemplateChange(id) {
    setTemplateId(id);
    const t = defaultTemplates.find((x) => x.id === id);
    if (t) setMsg(t.text);
  }

  function handleSend() {
    setStatus("");
    if (!msg.trim()) {
      setStatus("Message is empty.");
      return;
    }
    if (valid.length === 0) {
      setStatus("No valid recipient numbers.");
      return;
    }
    if (invalid.length > 0) {
      setStatus("Invalid numbers: " + invalid.join(", "));
      return;
    }

    setStatus("Sending...");
    setTimeout(() => {
      setStatus(`Sent ${totalSms} SMS (${parts} part(s) x ${valid.length} recipient(s)) ✅`);
    }, 700);
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-start p-10">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl p-8 space-y-6">

        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          📩 Send SMS
        </h1>

        {/* Sender & Template */}
        <div className="grid grid-cols-2 gap-6">
          <SenderSelect value={sender} onChange={setSender} options={defaultSenders} />
          <TemplateSelect value={templateId} onChange={onTemplateChange} templates={defaultTemplates} />
        </div>

        {/* Mobile Numbers */}
        <MobileInput value={numbersTxt} onChange={setNumbersTxt} valid={valid.length} invalid={invalid.length} />

        {/* Message */}
        <MessageBox value={msg} onChange={setMsg} />

        {/* Stats */}
        <SmsStats encoding={encoding} chars={chars} parts={parts} total={totalSms} />

        {/* Send Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSend}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Send SMS
          </button>
          <span className="text-sm text-slate-700">{status}</span>
        </div>
      </div>
    </div>
  );
}
