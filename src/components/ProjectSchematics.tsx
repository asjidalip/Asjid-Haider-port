interface ProjectSchematicProps {
  type: 'playwright' | 'realtime-chat';
}

export function ProjectSchematic({ type }: ProjectSchematicProps) {
  if (type === 'playwright') {
    return (
      <div className="w-full h-52 sm:h-56 bg-[#F4F5F7] border border-zinc-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>Automation Exercise Suite</span>
          <span className="tabular-nums">Cross-Browser · POM</span>
        </div>

        <svg
          viewBox="0 0 460 130"
          className="w-full h-28 sm:h-32"
          role="img"
          aria-label="Playwright Page Object Model test execution schematic"
        >
          {/* Connection Lines */}
          <path
            d="M 96 65 H 158 M 272 65 H 334 M 215 36 V 94"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 150 65 L 158 65 M 326 65 L 334 65"
            stroke="#2563EB"
            strokeWidth="1.75"
            fill="none"
          />

          {/* Left Node: JSON Fixtures */}
          <rect
            x="8"
            y="38"
            width="88"
            height="54"
            rx="8"
            fill="#FFFFFF"
            stroke="#D4D4D8"
            strokeWidth="1.25"
          />
          <text x="52" y="61" textAnchor="middle" fill="#111315" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            JSON Data
          </text>
          <text x="52" y="77" textAnchor="middle" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Fixtures/Hooks
          </text>

          {/* Center Top/Bottom: POM + Playwright */}
          <rect
            x="158"
            y="14"
            width="114"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
          <text x="215" y="34" textAnchor="middle" fill="#111315" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Page Objects
          </text>
          <text x="215" y="48" textAnchor="middle" fill="#2563EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Auth · Cart · Search
          </text>

          <rect
            x="158"
            y="74"
            width="114"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke="#D4D4D8"
            strokeWidth="1.25"
          />
          <text x="215" y="94" textAnchor="middle" fill="#111315" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Playwright
          </text>
          <text x="215" y="108" textAnchor="middle" fill="#71717A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Chromium · Firefox
          </text>

          {/* Right Node: Allure Report */}
          <rect
            x="334"
            y="38"
            width="118"
            height="54"
            rx="8"
            fill="#111315"
          />
          <text x="393" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Allure Report
          </text>
          <text x="393" y="77" textAnchor="middle" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Trace + Screenshots
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>Auth · Product · Cart · Form Validation</span>
          <span>JS / Node.js</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-52 sm:h-56 bg-[#F4F5F7] border border-zinc-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>Client-Server Messaging Architecture</span>
        <span>Responsive UI</span>
      </div>

      <svg
        viewBox="0 0 460 130"
        className="w-full h-28 sm:h-32"
        role="img"
        aria-label="React.js and Node.js real-time chat client-server schematic"
      >
        {/* Bidirectional Links */}
        <path
          d="M 136 56 H 324"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M 136 74 H 324"
          stroke="#94A3B8"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Client A */}
        <rect
          x="10"
          y="26"
          width="126"
          height="78"
          rx="8"
          fill="#FFFFFF"
          stroke="#D4D4D8"
          strokeWidth="1.25"
        />
        <text x="73" y="50" textAnchor="middle" fill="#111315" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          React.js Client
        </text>
        <rect x="24" y="62" width="98" height="12" rx="3" fill="#F4F4F5" />
        <rect x="24" y="80" width="70" height="12" rx="3" fill="#DBEAFE" />

        {/* Relay Label */}
        <rect
          x="178"
          y="46"
          width="104"
          height="38"
          rx="6"
          fill="#FFFFFF"
          stroke="#2563EB"
          strokeWidth="1.25"
        />
        <text x="230" y="64" textAnchor="middle" fill="#111315" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Event Channel
        </text>
        <text x="230" y="77" textAnchor="middle" fill="#2563EB" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Client ↔ Server
        </text>

        {/* Node.js Backend */}
        <rect
          x="324"
          y="26"
          width="126"
          height="78"
          rx="8"
          fill="#111315"
        />
        <text x="387" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Node.js Server
        </text>
        <text x="387" y="72" textAnchor="middle" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Session Handling
        </text>
        <text x="387" y="86" textAnchor="middle" fill="#A1A1AA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Message Relay
        </text>
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>Interactive Message Stream</span>
        <span>React.js · Node.js</span>
      </div>
    </div>
  );
}
