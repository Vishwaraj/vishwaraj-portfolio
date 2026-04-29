export default function LoyaltySVG() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transition-transform duration-500 group-hover:scale-105">
      <rect width="400" height="300" fill="#f3f3f3"/>
      <rect x="155" y="70" width="90" height="100" rx="8" fill="#1a1c1c"/>
      <path d="M175 70 Q175 55 200 55 Q225 55 225 70" fill="none" stroke="#1a1c1c" strokeWidth="6" strokeLinecap="round"/>
      <circle cx="183" cy="108" r="5" fill="#f9f9f9"/>
      <circle cx="217" cy="108" r="5" fill="#f9f9f9"/>
      <defs>
        <marker id="arr1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#1a1c1c"/>
        </marker>
        <marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#1a1c1c"/>
        </marker>
      </defs>
      <path d="M100 150 Q130 130 155 150" fill="none" stroke="#1a1c1c" strokeWidth="2.5" strokeDasharray="5,4" markerEnd="url(#arr1)"/>
      <path d="M245 150 Q270 130 300 150" fill="none" stroke="#1a1c1c" strokeWidth="2.5" strokeDasharray="5,4" markerEnd="url(#arr2)"/>
      <rect x="48" y="128" width="52" height="44" rx="6" fill="#444748"/>
      <rect x="54" y="134" width="40" height="20" rx="3" fill="#f9f9f9"/>
      <rect x="54" y="160" width="8" height="6" rx="1" fill="#e2e2e2"/>
      <rect x="66" y="160" width="8" height="6" rx="1" fill="#e2e2e2"/>
      <rect x="78" y="160" width="8" height="6" rx="1" fill="#e2e2e2"/>
      <ellipse cx="300" cy="145" rx="28" ry="10" fill="#c8c6c5"/>
      <rect x="272" y="145" width="56" height="24" fill="#c8c6c5"/>
      <ellipse cx="300" cy="169" rx="28" ry="10" fill="#a8a6a5"/>
      <text x="200" y="220" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fill="#444748" letterSpacing="2">SHOPIFY · POS · REDIS</text>
      <text x="200" y="242" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#747878">99.3% uptime</text>
    </svg>
  );
}