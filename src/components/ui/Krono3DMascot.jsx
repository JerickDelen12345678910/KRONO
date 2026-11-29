export function Krono3DMascot({ variant = 'titan', action = 'idle', size = 110, className = '' }) {
  const uid = `${variant}-${action}`;

  return (
    <div
      className={`krono-true-3d-rig is-${variant} is-action-${action} ${className}`.trim()}
      style={{ width: `${size}px`, height: `${size}px`, background: 'transparent', boxShadow: 'none', border: 'none' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 220" width="100%" height="100%" fill="none" overflow="visible">
        <defs>
          <radialGradient id={`bodyGrad-${uid}`} cx="35%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="42%" stopColor="#7DA6D4" />
            <stop offset="82%" stopColor="#3B5B82" />
            <stop offset="100%" stopColor="#1E3450" />
          </radialGradient>

          <radialGradient id={`suitGrad-${uid}`} cx="34%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#3B6294" />
            <stop offset="55%" stopColor="#1D3B63" />
            <stop offset="100%" stopColor="#0F2340" />
          </radialGradient>

          <radialGradient id={`accentGrad-${uid}`} cx="34%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="50%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0369A1" />
          </radialGradient>

          <radialGradient id={`limbGrad-${uid}`} cx="32%" cy="24%" r="75%">
            <stop offset="0%" stopColor="#CBE3FA" />
            <stop offset="52%" stopColor="#5D84B0" />
            <stop offset="100%" stopColor="#243C5A" />
          </radialGradient>

          <radialGradient id={`metalGrad-${uid}`} cx="30%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#1E293B" />
          </radialGradient>

          <linearGradient id={`holoGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Seamless 3D Legs anchored deep in hip sockets (NO ground cover/circle shade) */}
        <g className="rig-leg-left">
          <rect x="74" y="140" width="19" height="50" rx="9.5" fill={`url(#limbGrad-${uid})`} />
          <rect x="68" y="182" width="26" height="14" rx="7" fill={`url(#suitGrad-${uid})`} />
        </g>

        <g className="rig-leg-right">
          <rect x="107" y="140" width="19" height="50" rx="9.5" fill={`url(#limbGrad-${uid})`} />
          <rect x="106" y="182" width="26" height="14" rx="7" fill={`url(#suitGrad-${uid})`} />
        </g>

        {variant === 'atlas' && (
          <g className="rig-backpack">
            <rect x="128" y="84" width="26" height="58" rx="12" fill={`url(#suitGrad-${uid})`} />
            <rect x="132" y="75" width="22" height="14" rx="7" fill={`url(#accentGrad-${uid})`} />
          </g>
        )}

        <g className="rig-arm-left">
          <path
            d="M 64 98 C 42 98, 32 82, 36 62"
            stroke={`url(#limbGrad-${uid})`}
            strokeWidth="17"
            strokeLinecap="round"
          />
          <circle cx="36" cy="60" r="10.5" fill={`url(#limbGrad-${uid})`} />
          {variant === 'atlas' && (
            <g className="rig-pin-beacon">
              <path
                d="M 34 14 C 24 14, 17 21, 17 30 C 17 41, 34 50, 34 50 C 34 50, 51 41, 51 30 C 51 21, 44 14, 34 14 Z"
                fill={`url(#accentGrad-${uid})`}
              />
              <circle cx="34" cy="29" r="5.5" fill="#0F172A" />
            </g>
          )}
        </g>

        <g className="rig-torso">
          <rect x="52" y="34" width="96" height="132" rx="48" fill={`url(#bodyGrad-${uid})`} />
          {/* Specular 3D rim highlight */}
          <ellipse cx="78" cy="56" rx="14" ry="7" transform="rotate(-24 78 56)" fill="rgba(255,255,255,0.28)" />
          <path
            d="M 53 102 C 66 116, 134 116, 147 102 L 147 124 C 147 150, 128 166, 100 166 C 72 166, 53 150, 53 124 Z"
            fill={`url(#suitGrad-${uid})`}
          />

          {variant === 'titan' && (
            <path
              d="M 53 66 C 74 56, 126 56, 147 66 L 146 80 C 126 70, 74 70, 54 80 Z"
              fill={`url(#accentGrad-${uid})`}
            />
          )}

          {variant === 'atlas' && (
            <g className="rig-cap">
              <path d="M 52 72 C 52 40, 148 40, 148 72 Z" fill={`url(#suitGrad-${uid})`} />
              <circle cx="100" cy="37" r="6" fill={`url(#accentGrad-${uid})`} />
              <rect x="82" y="64" width="36" height="10" rx="5" fill={`url(#accentGrad-${uid})`} />
              <path d="M 142 66 L 166 71 C 168 75, 156 78, 142 75 Z" fill={`url(#accentGrad-${uid})`} />
            </g>
          )}

          <g className="rig-face">
            {variant === 'titan' ? (
              <>
                <path d="M 74 88 Q 81 80 88 88" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 112 88 Q 119 80 126 88" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 89 96 Q 100 111 111 96 Z" fill="#0F172A" />
                <ellipse cx="100" cy="103" rx="6" ry="3.5" fill="#38BDF8" />
              </>
            ) : (
              <>
                <ellipse cx="83" cy="88" rx="6.5" ry="9" fill="#0F172A" />
                <circle cx="81" cy="84" r="2.2" fill="#E0F2FE" />
                <ellipse cx="117" cy="88" rx="6.5" ry="9" fill="#0F172A" />
                <circle cx="115" cy="84" r="2.2" fill="#E0F2FE" />
                <path d="M 93 99 Q 100 105 107 99" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
              </>
            )}

            {variant === 'chrono' && (
              <g className="rig-glasses">
                <circle cx="83" cy="88" r="16" stroke="#1E3A5F" strokeWidth="4.5" fill="rgba(186, 230, 253, 0.22)" />
                <circle cx="117" cy="88" r="16" stroke="#1E3A5F" strokeWidth="4.5" fill="rgba(186, 230, 253, 0.22)" />
                <line x1="99" y1="88" x2="101" y2="88" stroke="#1E3A5F" strokeWidth="4.5" />
              </g>
            )}
          </g>
        </g>

        <g className="rig-arm-right">
          {action === 'wave' ? (
            <>
              <path
                d="M 136 98 C 158 94, 174 74, 170 50"
                stroke={`url(#limbGrad-${uid})`}
                strokeWidth="17"
                strokeLinecap="round"
              />
              <g className="rig-wave-fingers">
                <circle cx="170" cy="46" r="10.5" fill={`url(#limbGrad-${uid})`} />
                <rect x="161" y="32" width="4.5" height="12" rx="2.2" fill={`url(#limbGrad-${uid})`} />
                <rect x="167" y="29" width="4.5" height="14" rx="2.2" fill={`url(#limbGrad-${uid})`} />
                <rect x="173" y="31" width="4.5" height="13" rx="2.2" fill={`url(#limbGrad-${uid})`} />
                <rect x="178" y="35" width="4.5" height="11" rx="2.2" fill={`url(#limbGrad-${uid})`} />
              </g>
            </>
          ) : (
            <>
              <path
                d="M 136 98 C 158 98, 168 82, 164 62"
                stroke={`url(#limbGrad-${uid})`}
                strokeWidth="17"
                strokeLinecap="round"
              />
              <circle cx="164" cy="60" r="10.5" fill={`url(#limbGrad-${uid})`} />
            </>
          )}
        </g>

        {variant === 'titan' && (
          <g className="rig-barbell-assembly">
            <rect x="16" y="54" width="168" height="8" rx="4" fill={`url(#metalGrad-${uid})`} />
            <rect x="18" y="38" width="11" height="40" rx="4" fill={`url(#suitGrad-${uid})`} />
            <rect x="31" y="43" width="8" height="30" rx="3" fill={`url(#accentGrad-${uid})`} />
            <rect x="171" y="38" width="11" height="40" rx="4" fill={`url(#suitGrad-${uid})`} />
            <rect x="161" y="43" width="8" height="30" rx="3" fill={`url(#accentGrad-${uid})`} />
          </g>
        )}

        {variant === 'chrono' && (
          <g className="rig-holo-tablet">
            <rect
              x="66"
              y="112"
              width="68"
              height="44"
              rx="8"
              fill={`url(#holoGrad-${uid})`}
              stroke="#7DD3FC"
              strokeWidth="2"
            />
            <circle cx="75" cy="120" r="2.2" fill="#38BDF8" />
            <circle cx="82" cy="120" r="2.2" fill="#BAE6FD" />
            <line x1="75" y1="132" x2="122" y2="132" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="75" y1="141" x2="108" y2="141" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
