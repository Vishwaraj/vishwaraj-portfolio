export default function LeadGenSVG() {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transition-transform duration-500 group-hover:scale-105">
      <rect width="400" height="300" fill="#f3f3f3"/>
      <defs>
        <marker id="a1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#444748"/>
        </marker>
        <marker id="a2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill="#444748"/>
        </marker>
      </defs>
      <rect x="40" y="118" width="72" height="64" rx="10" fill="#1a1c1c"/>
      <text x="76" y="145" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#f9f9f9" letterSpacing="1">SCRAPER</text>
      <text x="76" y="162" textAnchor="middle" fontFamily="monospace" fontSize="14" fill="#c8c6c5">{"{ }"}</text>
      <path d="M112 150 L150 150" stroke="#444748" strokeWidth="2" markerEnd="url(#a1)"/>
      <rect x="150" y="110" width="100" height="80" rx="10" fill="#444748"/>
      <text x="200" y="140" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#f9f9f9" letterSpacing="1">AI SCORING</text>
      <text x="200" y="158" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#c8c6c5">OpenAI API</text>
      <rect x="165" y="165" width="70" height="8" rx="4" fill="#1a1c1c" opacity="0.3"/>
      <rect x="165" y="165" width="52" height="8" rx="4" fill="#f9f9f9"/>
      <path d="M250 150 L288 150" stroke="#444748" strokeWidth="2" markerEnd="url(#a2)"/>
      <rect x="288" y="118" width="72" height="64" rx="10" fill="#c8c6c5"/>
      <text x="324" y="143" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#1a1c1c" letterSpacing="1">LEADS</text>
      <text x="324" y="162" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="18" fill="#1a1c1c">↑</text>
      <text x="200" y="222" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fill="#444748" letterSpacing="2">PYTHON · BULLMQ · OPENAI</text>
    </svg>
  );
}