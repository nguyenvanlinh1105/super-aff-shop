import React from "react";

/**
 * Cây thông Noel 4 tầng phủ tuyết phong cách MeowBuy + quà & Lì xì Tết.
 * Pure SVG + CSS GPU animations, pointer-events-none friendly.
 */
export function ChristmasTreeSvg({
  className = "",
  idPrefix = "tree",
}: {
  className?: string;
  idPrefix?: string;
}) {
  const gPine1 = `${idPrefix}-pine-1`;
  const gPine2 = `${idPrefix}-pine-2`;
  const gPine3 = `${idPrefix}-pine-3`;
  const gPine4 = `${idPrefix}-pine-4`;
  const gStar = `${idPrefix}-star`;
  const gGlow = `${idPrefix}-glow`;
  const gGiftPink = `${idPrefix}-gift-pink`;
  const gGiftGold = `${idPrefix}-gift-gold`;
  const gGiftMint = `${idPrefix}-gift-mint`;

  const fairyLights = [
    { cx: 100, cy: 52, color: "#FDE047", delay: "0s", r: 3.4 },
    { cx: 84, cy: 68, color: "#FF4D8D", delay: "0.35s", r: 3.3 },
    { cx: 117, cy: 70, color: "#38BDF8", delay: "0.7s", r: 3.3 },
    { cx: 71, cy: 96, color: "#FDE047", delay: "1.05s", r: 3.6 },
    { cx: 101, cy: 103, color: "#FB7185", delay: "0.2s", r: 3.5 },
    { cx: 130, cy: 95, color: "#34D399", delay: "1.35s", r: 3.5 },
    { cx: 56, cy: 132, color: "#38BDF8", delay: "0.55s", r: 3.8 },
    { cx: 87, cy: 141, color: "#FDE047", delay: "1.55s", r: 3.9 },
    { cx: 118, cy: 139, color: "#FF4D8D", delay: "0.85s", r: 3.8 },
    { cx: 146, cy: 129, color: "#FDE047", delay: "1.8s", r: 3.7 },
    { cx: 44, cy: 170, color: "#FB7185", delay: "0.4s", r: 3.8 },
    { cx: 76, cy: 179, color: "#38BDF8", delay: "1.2s", r: 3.8 },
    { cx: 107, cy: 182, color: "#FDE047", delay: "0.65s", r: 4.0 },
    { cx: 138, cy: 176, color: "#FF4D8D", delay: "1.5s", r: 3.8 },
    { cx: 161, cy: 168, color: "#34D399", delay: "0.95s", r: 3.6 },
  ];

  return (
    <svg
      viewBox="0 0 210 265"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gPine1} x1="105" y1="28" x2="105" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="60%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={gPine2} x1="105" y1="62" x2="105" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="65%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>
        <linearGradient id={gPine3} x1="105" y1="98" x2="105" y2="168" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="65%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id={gPine4} x1="105" y1="138" x2="105" y2="212" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="65%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <radialGradient id={gStar} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <radialGradient id={gGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#FF8AAF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF8AAF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gGiftPink} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF8AAF" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id={gGiftGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={gGiftMint} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      {/* Bãi tuyết ánh hồng băng giá dưới gốc */}
      <ellipse cx="105" cy="242" rx="88" ry="15" fill="#BAE6FD" fillOpacity="0.45" />
      <ellipse cx="105" cy="239" rx="76" ry="11" fill="#FFFFFF" fillOpacity="0.95" />

      {/* Thân cây */}
      <rect x="93" y="200" width="24" height="36" rx="5" fill="#78350F" />
      <rect x="97" y="202" width="7" height="31" rx="3" fill="#B45309" fillOpacity="0.6" />

      {/* Tán 4 (đáy) */}
      <path
        d="M105 130 C72 164 40 190 24 208 C48 217 77 219 105 219 C133 219 162 217 186 208 C170 190 138 164 105 130 Z"
        fill={`url(#${gPine4})`}
      />
      <path
        d="M27 207 C40 212 52 208 60 202 C69 210 81 212 91 205 C101 213 113 213 122 205 C133 212 145 210 154 202 C163 209 175 212 184 206"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />

      {/* Tán 3 */}
      <path
        d="M105 94 C77 124 50 148 36 168 C58 175 81 177 105 177 C129 177 152 175 174 168 C160 148 133 124 105 94 Z"
        fill={`url(#${gPine3})`}
      />
      <path
        d="M39 167 C51 171 62 168 70 162 C79 169 91 171 101 165 C111 171 123 170 132 162 C142 168 154 171 171 166"
        stroke="#FFFFFF"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />

      {/* Tán 2 */}
      <path
        d="M105 58 C82 85 60 107 49 125 C67 132 86 134 105 134 C124 134 143 132 161 125 C150 107 128 85 105 58 Z"
        fill={`url(#${gPine2})`}
      />
      <path
        d="M52 124 C62 128 72 125 79 120 C87 126 98 128 106 122 C115 128 126 126 134 120 C142 125 151 128 159 124"
        stroke="#FFFFFF"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeOpacity="0.94"
      />

      {/* Tán 1 (đỉnh) */}
      <path
        d="M105 28 C89 51 73 70 63 87 C77 93 91 95 105 95 C119 95 133 93 147 87 C137 70 121 51 105 28 Z"
        fill={`url(#${gPine1})`}
      />
      <path
        d="M65 86 C74 90 82 87 88 83 C95 89 104 90 110 85 C117 90 125 88 131 83 C137 87 142 89 145 86"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeOpacity="0.95"
      />

      {/* Dây kim tuyến vàng uốn quanh tán */}
      <path d="M77 68 Q105 82 133 67" stroke="#FDE047" strokeWidth="1.5" strokeOpacity="0.75" strokeLinecap="round" />
      <path d="M62 103 Q105 122 148 101" stroke="#FDE047" strokeWidth="1.5" strokeOpacity="0.75" strokeLinecap="round" />
      <path d="M47 142 Q105 166 163 140" stroke="#FDE047" strokeWidth="1.6" strokeOpacity="0.75" strokeLinecap="round" />
      <path d="M34 182 Q105 208 176 180" stroke="#FDE047" strokeWidth="1.6" strokeOpacity="0.75" strokeLinecap="round" />

      {/* 15 Bóng đèn nhấp nháy có quầng sáng */}
      {fairyLights.map((b, i) => (
        <g key={i} style={{ animationDelay: b.delay }} className="animate-festive-twinkle">
          <circle cx={b.cx + 4} cy={b.cy} r={b.r * 2.5} fill={b.color} fillOpacity="0.32" />
          <circle cx={b.cx + 4} cy={b.cy} r={b.r} fill={b.color} />
          <circle cx={b.cx + 3} cy={b.cy - 1} r={b.r * 0.38} fill="#FFFFFF" />
        </g>
      ))}

      {/* Quả châu trang trí + quả châu tai mèo */}
      <g>
        <polygon points="98,118 101,112 104,117" fill="#FF4D8D" />
        <polygon points="112,118 109,112 106,117" fill="#FF4D8D" />
        <circle cx="105" cy="122" r="7" fill="#FF4D8D" stroke="#FFF5F8" strokeWidth="1.4" />
        <circle cx="102.5" cy="119.5" r="2" fill="#FFFFFF" fillOpacity="0.8" />

        <circle cx="91" cy="82" r="4.8" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.1" />
        <circle cx="120" cy="83" r="4.8" fill="#FF4D8D" stroke="#FFE4EC" strokeWidth="1.1" />
        <circle cx="72" cy="122" r="5.3" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.1" />
        <circle cx="137" cy="121" r="5.3" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="1.1" />
        <circle cx="56" cy="161" r="5.8" fill="#FF4D8D" stroke="#FFE4EC" strokeWidth="1.2" />
        <circle cx="105" cy="164" r="6" fill="#34D399" stroke="#ECFDF5" strokeWidth="1.2" />
        <circle cx="153" cy="159" r="5.6" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.2" />
        <circle cx="44" cy="197" r="5.6" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="1.2" />
        <circle cx="92" cy="200" r="5.8" fill="#FF4D8D" stroke="#FFE4EC" strokeWidth="1.2" />
        <circle cx="142" cy="198" r="5.6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
      </g>

      {/* Ngôi sao đỉnh cây + tia sáng xoay nhẹ + nơ hồng MeowBuy */}
      <circle cx="105" cy="21" r="22" fill={`url(#${gGlow})`} className="animate-festive-star" />
      <g className="animate-festive-star-spin" opacity="0.55">
        <line x1="105" y1="2" x2="105" y2="40" stroke="#FDE047" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="86" y1="21" x2="124" y2="21" stroke="#FDE047" strokeWidth="1.3" strokeLinecap="round" />
      </g>
      <g className="animate-festive-star">
        <path
          d="M105 5 L109.6 15.2 L120.8 16.5 L112.5 24 L114.8 34.8 L105 29.4 L95.2 34.8 L97.5 24 L89.2 16.5 L100.4 15.2 Z"
          fill={`url(#${gStar})`}
          stroke="#FFFBEB"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>
      <g transform="translate(105, 39)">
        <path d="M-1,-1 C-8,-6 -13,-1 -11,3 C-8,6 -2,3 -1,1 Z" fill="#FF4D8D" />
        <path d="M1,-1 C8,-6 13,-1 11,3 C8,6 2,3 1,1 Z" fill="#FF4D8D" />
        <circle cx="0" cy="0" r="2.7" fill="#FF8AAF" stroke="#FFF5F8" strokeWidth="0.9" />
      </g>

      {/* Hộp quà Noel dưới gốc */}
      <g transform="translate(36, 214)">
        <rect x="0" y="5" width="26" height="22" rx="4" fill={`url(#${gGiftPink})`} />
        <rect x="-1.5" y="2" width="29" height="5.5" rx="2" fill="#FF6D9E" />
        <rect x="10.5" y="2" width="5" height="25" fill="#FDE047" />
        <path d="M13 2 C8 -3 4 0 8.5 2 Z" fill="#FDE047" />
        <path d="M13 2 C18 -3 22 0 17.5 2 Z" fill="#FDE047" />
      </g>

      <g transform="translate(66, 222)">
        <rect x="0" y="3" width="19" height="16" rx="3" fill={`url(#${gGiftMint})`} />
        <rect x="-1" y="1" width="21" height="4" rx="1.5" fill="#38BDF8" />
        <rect x="7.5" y="1" width="4" height="18" fill="#FFF5F8" />
      </g>

      <g transform="translate(126, 217)">
        <rect x="0" y="4" width="24" height="20" rx="3.5" fill={`url(#${gGiftGold})`} />
        <rect x="-1" y="1.5" width="26" height="5" rx="2" fill="#FBBF24" />
        <rect x="10" y="1.5" width="4.5" height="22.5" fill="#E11D48" />
      </g>

      {/* Lì xì Tết & Hoa mai vàng rực rỡ bên cạnh */}
      <g transform="translate(154, 218) rotate(10)">
        <rect x="0" y="0" width="16" height="23" rx="3" fill="#E11D48" stroke="#FDE047" strokeWidth="1.2" />
        <path d="M0 6 Q8 12 16 6" stroke="#FDE047" strokeWidth="1.1" fill="none" />
        <circle cx="8" cy="13.5" r="3.2" fill="#FDE047" />
      </g>
      <g transform="translate(26, 228)" className="animate-festive-bob">
        <circle cx="0" cy="-5" r="3.2" fill="#FDE047" />
        <circle cx="4.7" cy="-1.5" r="3.2" fill="#FDE047" />
        <circle cx="2.9" cy="4" r="3.2" fill="#FDE047" />
        <circle cx="-2.9" cy="4" r="3.2" fill="#FDE047" />
        <circle cx="-4.7" cy="-1.5" r="3.2" fill="#FDE047" />
        <circle cx="0" cy="0" r="1.8" fill="#EA580C" />
      </g>
    </svg>
  );
}

/**
 * Cành Hoa Mai & Hoa Đào Tết kèm Đèn Lồng Đỏ & Lì Xì đung đưa.
 */
export function TetBlossomBranchSvg({
  className = "",
  idPrefix = "tet",
}: {
  className?: string;
  idPrefix?: string;
}) {
  const gLantern1 = `${idPrefix}-lantern-1`;
  const gLantern2 = `${idPrefix}-lantern-2`;
  const gPot = `${idPrefix}-pot`;

  const blossoms = [
    { x: 56, y: 66, scale: 1.05, type: "dao", delay: "0s" },
    { x: 96, y: 42, scale: 1.15, type: "mai", delay: "0.4s" },
    { x: 140, y: 58, scale: 0.95, type: "dao", delay: "0.8s" },
    { x: 168, y: 92, scale: 1.05, type: "mai", delay: "1.2s" },
    { x: 78, y: 112, scale: 0.9, type: "mai", delay: "0.6s" },
    { x: 122, y: 100, scale: 1.1, type: "dao", delay: "1.4s" },
    { x: 42, y: 104, scale: 0.85, type: "mai", delay: "1.0s" },
    { x: 152, y: 136, scale: 0.9, type: "dao", delay: "0.2s" },
  ];

  return (
    <svg
      viewBox="0 0 210 265"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gLantern1} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="50%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
        <linearGradient id={gLantern2} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={gPot} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>
      </defs>

      {/* Nền cánh hoa rơi & tuyết nhẹ dưới chậu */}
      <ellipse cx="108" cy="242" rx="76" ry="13" fill="#FFE4EC" fillOpacity="0.7" />
      <ellipse cx="108" cy="240" rx="64" ry="9" fill="#FFFFFF" fillOpacity="0.9" />

      {/* Thân & cành đào/mai uốn lượn */}
      <path
        d="M110 202 C108 168 118 142 102 108 C92 86 98 62 96 42"
        stroke="#78350F"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M106 144 C82 130 62 118 42 104"
        stroke="#78350F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M104 116 C126 104 150 96 172 90"
        stroke="#78350F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M98 84 C78 76 66 72 52 65"
        stroke="#78350F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M97 70 C118 64 132 60 144 56"
        stroke="#78350F"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Chồi lộc xanh non */}
      <ellipse cx="64" cy="61" rx="6" ry="2.8" transform="rotate(-24 64 61)" fill="#34D399" />
      <ellipse cx="132" cy="54" rx="6" ry="2.8" transform="rotate(18 132 54)" fill="#10B981" />
      <ellipse cx="158" cy="88" rx="6.5" ry="3" transform="rotate(-15 158 88)" fill="#34D399" />
      <ellipse cx="52" cy="100" rx="5.5" ry="2.6" transform="rotate(20 52 100)" fill="#10B981" />

      {/* Đèn lồng Tết lớn treo cành phải */}
      <g className="animate-festive-sway">
        <line x1="158" y1="92" x2="158" y2="112" stroke="#F59E0B" strokeWidth="1.6" />
        <rect x="148" y="111" width="20" height="4.5" rx="2" fill="#FDE047" />
        <ellipse cx="158" cy="133" rx="18" ry="19" fill={`url(#${gLantern1})`} stroke="#FDE047" strokeWidth="1.2" />
        <ellipse cx="158" cy="133" rx="8.5" ry="18.6" stroke="#FDE68A" strokeWidth="1" strokeOpacity="0.7" />
        <polygon points="158,125 165,133 158,141 151,133" fill="#FDE047" fillOpacity="0.9" />
        <rect x="149" y="151" width="18" height="4" rx="1.8" fill="#FDE047" />
        <line x1="154" y1="155" x2="153" y2="173" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="158" y1="155" x2="158" y2="177" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="162" y1="155" x2="163" y2="173" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Đèn lồng nhỏ & Bao lì xì treo cành trái */}
      <g className="animate-festive-sway-reverse">
        <line x1="56" y1="112" x2="56" y2="128" stroke="#F59E0B" strokeWidth="1.4" />
        <rect x="49" y="127" width="14" height="3.5" rx="1.5" fill="#FDE047" />
        <ellipse cx="56" cy="143" rx="12.5" ry="13.5" fill={`url(#${gLantern2})`} stroke="#FDE047" strokeWidth="1" />
        <rect x="50" y="155" width="12" height="3" rx="1.2" fill="#FDE047" />
        <line x1="56" y1="158" x2="56" y2="171" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      <g className="animate-festive-sway" style={{ animationDelay: "0.7s" }}>
        <line x1="126" y1="103" x2="126" y2="118" stroke="#FDE047" strokeWidth="1.2" />
        <rect x="118" y="118" width="16" height="22" rx="2.5" fill="#E11D48" stroke="#FDE047" strokeWidth="1.1" />
        <circle cx="126" cy="129" r="3" fill="#FDE047" />
      </g>

      {/* Hoa Đào & Hoa Mai 5 cánh nở rộ */}
      {blossoms.map((b, idx) => {
        const petalColor = b.type === "dao" ? "#FF8AAF" : "#FDE047";
        const petalHighlight = b.type === "dao" ? "#FFC9DA" : "#FEF08A";
        const centerColor = b.type === "dao" ? "#E11D48" : "#EA580C";
        return (
          <g
            key={idx}
            transform={`translate(${b.x}, ${b.y}) scale(${b.scale})`}
            className="animate-festive-bob"
            style={{ animationDelay: b.delay }}
          >
            <circle cx="0" cy="-6.2" r="4.3" fill={petalColor} />
            <circle cx="5.9" cy="-1.9" r="4.3" fill={petalHighlight} />
            <circle cx="3.6" cy="5.0" r="4.3" fill={petalColor} />
            <circle cx="-3.6" cy="5.0" r="4.3" fill={petalHighlight} />
            <circle cx="-5.9" cy="-1.9" r="4.3" fill={petalColor} />
            <circle cx="0" cy="0" r="2.4" fill={centerColor} />
          </g>
        );
      })}

      {/* Chậu gốm đỏ Tết viền vàng */}
      <path d="M80 198 L140 198 L131 238 L89 238 Z" fill={`url(#${gPot})`} stroke="#FDE047" strokeWidth="1.4" />
      <rect x="75" y="192" width="70" height="8" rx="4" fill="#F43F5E" stroke="#FDE047" strokeWidth="1.2" />
      <polygon points="110,208 119,218 110,228 101,218" fill="#FDE047" fillOpacity="0.92" />
    </svg>
  );
}

/**
 * Dải dây thông Noel + Đèn tiên nhấp nháy + Đèn lồng Tết & Quả châu vắt ngang mép trên.
 * Tách góc trái/phải giữ đúng tỷ lệ (không bị méo oval trên Mobile) + bóng đèn tròn bằng CSS.
 */
export function FestiveTopSwag({
  hideLeftOrnament = false,
  idPrefix = "top-swag",
}: {
  hideLeftOrnament?: boolean;
  idPrefix?: string;
}) {
  const bulbs = [
    { left: "10%", top: "14px", color: "#FDE047", delay: "0s" },
    { left: "18%", top: "20px", color: "#FF4D8D", delay: "0.35s" },
    { left: "26%", top: "15px", color: "#38BDF8", delay: "0.7s" },
    { left: "34%", top: "19px", color: "#FDE047", delay: "1.05s" },
    { left: "42%", top: "13px", color: "#34D399", delay: "0.2s" },
    { left: "50%", top: "21px", color: "#FF4D8D", delay: "1.4s" },
    { left: "58%", top: "14px", color: "#FDE047", delay: "0.55s" },
    { left: "66%", top: "20px", color: "#38BDF8", delay: "1.7s" },
    { left: "74%", top: "14px", color: "#FB7185", delay: "0.85s" },
    { left: "82%", top: "20px", color: "#FDE047", delay: "1.2s" },
    { left: "90%", top: "14px", color: "#FF4D8D", delay: "0.4s" },
  ];

  return (
    <div className="relative w-full h-14 sm:h-16 lg:h-[76px] pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Dây đồng mỏng uốn lượn suốt chiều ngang */}
      <svg
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        fill="none"
        className="absolute top-0 left-0 w-full h-10"
      >
        <path
          d="M0 4 Q150 32 300 10 T600 12 T900 10 T1200 6"
          stroke="#F59E0B"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
      </svg>

      {/* Bóng đèn tròn lấp lánh chuẩn tỷ lệ 1:1 trên mọi màn hình */}
      {bulbs.map((b, idx) => (
        <span
          key={idx}
          style={{
            left: b.left,
            top: b.top,
            backgroundColor: b.color,
            boxShadow: `0 0 8px 2px ${b.color}`,
            animationDelay: b.delay,
          }}
          className={`absolute w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-festive-twinkle ${
            idx % 2 === 1 ? "hidden sm:block" : ""
          }`}
        />
      ))}

      {/* Góc trái: Nhành thông phủ tuyết + Quả châu + Chuông vàng (giữ đúng tỷ lệ) */}
      {!hideLeftOrnament && (
        <svg
          viewBox="0 0 180 86"
          fill="none"
          className="absolute top-0 left-0 w-[124px] sm:w-[168px] lg:w-[200px] h-auto"
        >
          <path d="M-4 4 C46 12 102 16 164 5" stroke="#059669" strokeWidth="11" strokeLinecap="round" />
          <path d="M-2 10 C48 21 100 20 156 8" stroke="#10B981" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M6 2 C50 8 98 11 152 4" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeOpacity="0.9" />
          <g className="animate-festive-sway">
            <line x1="46" y1="14" x2="46" y2="34" stroke="#FDE047" strokeWidth="1.5" />
            <circle cx="46" cy="43" r="9.5" fill="#FF4D8D" stroke="#FFF5F8" strokeWidth="1.4" />
            <circle cx="43" cy="40" r="2.6" fill="#FFFFFF" fillOpacity="0.75" />
          </g>
          <g className="animate-festive-sway-reverse">
            <line x1="94" y1="14" x2="94" y2="30" stroke="#FDE047" strokeWidth="1.4" />
            <circle cx="94" cy="37" r="7" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="1.2" />
          </g>
          <g transform="translate(20, 12)" className="animate-festive-bob">
            <circle cx="0" cy="-4.2" r="2.9" fill="#FFC9DA" />
            <circle cx="4" cy="-1.3" r="2.9" fill="#FFC9DA" />
            <circle cx="2.5" cy="3.4" r="2.9" fill="#FFC9DA" />
            <circle cx="-2.5" cy="3.4" r="2.9" fill="#FFC9DA" />
            <circle cx="-4" cy="-1.3" r="2.9" fill="#FFC9DA" />
            <circle cx="0" cy="0" r="1.6" fill="#E11D48" />
          </g>
        </svg>
      )}

      {/* Góc phải: Nhành thông + Đèn lồng Tết đỏ vàng + Hoa Mai (giữ đúng tỷ lệ) */}
      <svg
        viewBox="0 0 180 86"
        fill="none"
        className="absolute top-0 right-0 w-[124px] sm:w-[168px] lg:w-[200px] h-auto"
      >
        <path d="M184 4 C134 12 78 16 16 5" stroke="#059669" strokeWidth="11" strokeLinecap="round" />
        <path d="M182 10 C132 21 80 20 24 8" stroke="#10B981" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M174 2 C130 8 82 11 28 4" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeOpacity="0.9" />
        <g className="animate-festive-sway">
          <line x1="136" y1="13" x2="136" y2="29" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="128" y="28" width="16" height="3.5" rx="1.4" fill="#FDE047" />
          <ellipse cx="136" cy="43" rx="12" ry="13" fill="#E11D48" stroke="#FDE047" strokeWidth="1.2" />
          <ellipse cx="136" cy="43" rx="5.5" ry="12.6" stroke="#FDE68A" strokeWidth="0.9" strokeOpacity="0.7" />
          <rect x="129" y="55" width="14" height="3" rx="1.2" fill="#FDE047" />
          <line x1="136" y1="58" x2="136" y2="72" stroke="#FDE047" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <g transform="translate(92, 13)" className="animate-festive-bob">
          <circle cx="0" cy="-4.4" r="3" fill="#FDE047" />
          <circle cx="4.2" cy="-1.3" r="3" fill="#FDE047" />
          <circle cx="2.6" cy="3.5" r="3" fill="#FDE047" />
          <circle cx="-2.6" cy="3.5" r="3" fill="#FDE047" />
          <circle cx="-4.2" cy="-1.3" r="3" fill="#FDE047" />
          <circle cx="0" cy="0" r="1.6" fill="#EA580C" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Trang trí nền lễ hội Giáng Sinh & Tết nổi bật cho Hero trang chủ (LandingPage).
 * Tối ưu cho cả Mobile & PC, hoàn toàn `pointer-events-none`, nằm sau `z-10` nội dung chính.
 */
export function HeroFestiveBackdrop({ idPrefix = "hero" }: { idPrefix?: string }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-[2]"
      aria-hidden="true"
    >
      {/* Quầng sáng ấm Noel & Tết ở 2 bên Hero */}
      <div className="absolute -top-12 -left-16 w-72 h-72 rounded-full bg-sky-200/35 blur-3xl" />
      <div className="absolute -top-12 -right-16 w-72 h-72 rounded-full bg-amber-200/35 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-44 rounded-full bg-rose-200/25 blur-3xl" />

      {/* Dải đèn tiên & đồ trang trí ở mép trên Hero */}
      <div className="absolute top-0 left-0 right-0 opacity-95">
        <FestiveTopSwag idPrefix={`${idPrefix}-swag`} />
      </div>

      {/* Cây thông Noel bên trái Hero (lớn & rõ hơn trên cả Mobile & PC) */}
      <div className="absolute -left-2 sm:left-3 lg:left-8 bottom-0 sm:bottom-1 w-[118px] sm:w-[172px] lg:w-[232px] opacity-80 sm:opacity-90 lg:opacity-95 transition-all">
        <ChristmasTreeSvg idPrefix={`${idPrefix}-left-tree`} className="w-full h-auto drop-shadow-md" />
      </div>

      {/* Cành Đào/Mai Tết & Đèn lồng đỏ bên phải Hero (lớn & rõ hơn trên cả Mobile & PC) */}
      <div className="absolute -right-2 sm:right-3 lg:right-8 bottom-0 sm:bottom-1 w-[114px] sm:w-[168px] lg:w-[224px] opacity-80 sm:opacity-90 lg:opacity-95 transition-all">
        <TetBlossomBranchSvg idPrefix={`${idPrefix}-right-tet`} className="w-full h-auto drop-shadow-md" />
      </div>

      {/* Đồi tuyết băng giá pastel phủ đáy Hero */}
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-10 sm:h-14"
      >
        <path
          d="M0 52 Q360 8 720 44 T1440 32 L1440 84 L0 84 Z"
          fill="#E0F2FE"
          fillOpacity="0.45"
        />
        <path
          d="M0 60 Q420 24 860 54 T1440 46 L1440 84 L0 84 Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
      </svg>
    </div>
  );
}
