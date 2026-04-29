export default function JarvisSVG() {
  return (
    <svg viewBox="60 45 520 210" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transition-transform duration-500 group-hover:scale-105">
      <rect width="800" height="300" fill="#f3f3f3"/>
      <defs>
        <marker id="ja1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#444748"/>
        </marker>
        <marker id="ja2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#444748"/>
        </marker>
        <marker id="ja3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#444748"/>
        </marker>
      </defs>
      <rect x="80" y="105" width="110" height="90" rx="12" fill="#1a1c1c"/>
      <text x="135" y="140" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="10" fill="#f9f9f9" letterSpacing="1.5">SLACK</text>
      <rect x="95" y="150" width="80" height="7" rx="3" fill="#444748"/>
      <rect x="95" y="162" width="55" height="7" rx="3" fill="#444748"/>
      <rect x="95" y="174" width="68" height="7" rx="3" fill="#444748"/>
      <path d="M190 150 L250 150" stroke="#444748" strokeWidth="2.5" strokeDasharray="6,4" markerEnd="url(#ja1)"/>
      <rect x="250" y="88" width="130" height="124" rx="14" fill="#444748"/>
      <text x="315" y="128" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fill="#f9f9f9" letterSpacing="2">JARVIS</text>
      <rect x="268" y="138" width="94" height="1" fill="#c8c6c5" opacity="0.4"/>
      <text x="315" y="158" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#c8c6c5">leave.sync()</text>
      <text x="315" y="175" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#c8c6c5">notify.user()</text>
      <text x="315" y="192" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#c8c6c5">validate.req()</text>
      <path d="M380 150 L440 150" stroke="#444748" strokeWidth="2.5" strokeDasharray="6,4" markerEnd="url(#ja2)"/>
      <rect x="440" y="105" width="110" height="90" rx="12" fill="#c8c6c5"/>
      <text x="495" y="140" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="10" fill="#1a1c1c" letterSpacing="1.5">ZOHO</text>
      <rect x="455" y="150" width="80" height="7" rx="3" fill="#a8a6a5"/>
      <rect x="455" y="162" width="55" height="7" rx="3" fill="#a8a6a5"/>
      <rect x="455" y="174" width="68" height="7" rx="3" fill="#a8a6a5"/>
      <path d="M495 105 Q495 72 315 72 Q195 72 135 105" fill="none" stroke="#1a1c1c" strokeWidth="1.5" strokeDasharray="5,4" markerEnd="url(#ja3)" opacity="0.5"/>
      <text x="315" y="66" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fill="#747878" letterSpacing="1">AUTO NOTIFY ON REJECTION</text>
      <text x="320" y="228" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fill="#444748" letterSpacing="2">NODE.JS · SLACK API · ZOHO PEOPLE API</text>
    </svg>
  );
}