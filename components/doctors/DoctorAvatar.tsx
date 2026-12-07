import type { AvatarSpec, HairStyle } from "@/components/data/doctors";

const INK = "#22160F";
const TUBE = "#26313D";

const FACE =
  "M120 54.6 C139.6 54.6 152.4 68.6 152.4 90 C152.4 104 151.4 115 147.4 124.2 C142.4 133.6 131.6 140.4 120 140.4 C108.4 140.4 97.6 133.6 92.6 124.2 C88.6 115 87.6 104 87.6 90 C87.6 68.6 100.4 54.6 120 54.6 Z";
const BEARD =
  "M89 104.6 C89.4 114.6 91.6 122.4 95.6 128.4 C101 136.6 110 141.6 120 141.8 C130 141.6 139 136.6 144.4 128.4 C148.4 122.4 150.6 114.6 151 104.6 C149.4 109.6 147.2 113.8 143.6 117 C140.4 120.6 136.4 122.4 132 123.2 C130.6 126.6 128 129.6 124.2 130.6 C122.8 131 121.4 131.2 120 131.2 C118.6 131.2 117.2 131 115.8 130.6 C112 129.6 109.4 126.6 108 123.2 C103.6 122.4 99.6 120.6 96.4 117 C92.8 113.8 90.6 109.6 89 104.6 Z";
const MUSTACHE =
  "M109.4 123.6 C111.6 120.6 115.6 119.6 120 121.2 C124.4 119.6 128.4 120.6 130.6 123.6 C128 124.2 125.6 124.4 123.4 124.8 C122.2 125.1 121 125.2 120 124.9 C119 125.2 117.8 125.1 116.6 124.8 C114.4 124.4 112 124.2 109.4 123.6 Z";

// Hair mass behind the head; only these styles reach past the face outline.
const BACK_HAIR: Partial<Record<HairStyle, string>> = {
  long: "M85 100 C81 74 92 50.5 120 49 C148 50.5 159 74 155 100 C153.4 122 157.4 148 164.6 176 C156 182 146.6 183.6 139 181.4 C137.4 169 136.4 158 136.2 148 L103.8 148 C103.6 158 102.6 169 101 181.4 C93.4 183.6 84 182 75.4 176 C82.6 148 86.6 122 85 100 Z",
  bob: "M85 98 C81 72 94 50.6 120.6 49.4 C147 50.6 159.6 72 155.6 98 C154.6 112 156.6 126 161 139 C150.6 145 141.4 144.6 137 140.6 L103 140.6 C98.6 144.6 89.4 145 79 139 C83.4 126 85.6 112 85 98 Z",
};

const FRONT_HAIR: Record<HairStyle, string> = {
  "side-part":
    "M88.2 100 C86.4 92 85.6 84 86.8 76 C88 64 95 54.5 106 49.5 C114 45.8 124 44.6 133 46.4 C144 48.6 152 55.5 154.4 66 C155.6 72 155.2 80 154.2 87 C153.8 91 153 95 151.8 99 C151 93 150.2 88 148.6 84 C146.4 78.8 142.4 75.4 137 74 C131 72.4 125 72.6 119 73 C112.5 73.4 107 72.2 102.6 70.8 C97.6 72.8 94 77 92.2 82.4 C91 86 90.4 90 89.8 94 Z",
  receding:
    "M88.2 100 C86.4 92 85.8 84 87 76.4 C88.6 65 95.6 55.6 106.4 50.6 C114.4 47 124.4 46 133.2 47.8 C143.8 50 151.6 56.6 154.2 66.6 C155.6 72.4 155.2 80.2 154.2 87 C153.8 91 153 95 151.8 99 C151 93 150.4 88.4 149.4 84.4 C148.4 80.6 147 77.4 145 74.6 C142.6 70.2 139.2 68.6 135 68.4 C130 70.4 125 71 120 71 C115 71 110 70.4 105 68.4 C100.8 68.6 97.4 70.2 95 74.6 C93 77.4 91.6 80.6 90.6 84.4 C90.2 87.6 90 90.8 89.8 94 Z",
  long: "M120 52.4 C104.4 52.4 91.6 61.6 88.6 80.4 C87 92 87.4 106 89.2 118.6 C91.6 104.6 95.2 91.4 102.8 80.4 C108.2 72.8 114.8 64.6 120 57.4 C125.2 64.6 131.8 72.8 137.2 80.4 C144.8 91.4 148.4 104.6 150.8 118.6 C152.6 106 153 92 151.4 80.4 C148.4 61.6 135.6 52.4 120 52.4 Z",
  bob: "M136 52.6 C116 50 97 58.6 90.4 76 C87.4 84.6 87 96 88 110 C90.6 96 94.6 86 101 79 C110 69.6 123.6 66 138.6 67 C144 71.4 148.4 78 151 87 C153.4 98 153.4 108 152 116 C155.4 104 155.8 90 153.6 79 C151 65.6 145 56.4 136 52.6 Z",
};

// Swept lock of hair over the forehead, for the short cuts.
const FRINGE_LOCK =
  "M101 70.6 C110 64 124 62.6 137 66.4 C142 68 146.6 71.8 148.8 76 C143 72 136 70.6 128 70.8 C119 71 110 72 101 70.6 Z";

/** Left eye shape, mirrored around its own centre for the right eye. */
const Eye = ({ cx, mirrored = false }: { cx: number; mirrored?: boolean }) => (
  <g transform={mirrored ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>
    <path
      d={`M${cx - 5.6} 100.6 C${cx - 3.4} 97.8 ${cx + 2.6} 97.6 ${cx + 5.2} 100.4 C${cx + 3} 102.6 ${cx - 3.2} 102.8 ${cx - 5.6} 100.6 Z`}
      fill="#F1E9E2"
    />
    <circle cx={cx} cy="100.2" fill="#3B2820" r="2.7" />
    <circle cx={cx} cy="100.2" fill="#120B08" r="1.2" />
    <path
      d={`M${cx - 6.2} 100.6 C${cx - 3.8} 96.8 ${cx + 3} 96.4 ${cx + 5.8} 100`}
      fill="none"
      stroke={INK}
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </g>
);

const Shirt = ({ accent }: { accent: string }) => (
  <g>
    <path d="M103 156 L120 206 L137 156 Z" fill="#D8E9F6" />
    <g fill="#FFFFFF" stroke="#CAD8DE" strokeLinejoin="round" strokeWidth="0.9">
      <path d="M103 154.5 L110.5 175 L120 163.5 L112 157 Z" />
      <path d="M137 154.5 L129.5 175 L120 163.5 L128 157 Z" />
    </g>
    <path d="M116.4 164 L123.6 164 L122.2 172.4 L117.8 172.4 Z" fill={accent} />
    <path d="M117.8 172.4 L122.2 172.4 L126.6 205 L120 213.6 L113.4 205 Z" fill={accent} />
    <path d="M120 172.4 L122.2 172.4 L126.6 205 L120 213.6 Z" fill="#000" opacity="0.16" />
  </g>
);

const Scrubs = ({ accent, skin }: { accent: string; skin: string }) => (
  <g>
    <path d="M101 156 L120 202 L139 156 Z" fill={accent} />
    <path d="M108.5 156.5 L120 181 L131.5 156.5 Z" fill={skin} />
    <path
      d="M108.5 156.5 L120 181 L131.5 156.5"
      fill="none"
      stroke="#000"
      strokeLinejoin="round"
      strokeOpacity="0.2"
      strokeWidth="1.6"
    />
  </g>
);

interface DoctorAvatarProps {
  spec: AvatarSpec;
  /** Unique per page: prefixes the SVG gradient ids. */
  id: string;
  className?: string;
}

/** Illustrated head-and-shoulders portrait of a doctor in a white coat. Decorative. */
export default function DoctorAvatar({ spec, id, className }: DoctorAvatarProps) {
  const { skin, hair, hairStyle, attire, accent, background, glasses, beard, mustache, earrings } =
    spec;
  const brow = hairStyle === "receding" ? "#6F757B" : hair;
  const lips = attire === "scrubs" ? "#B4545C" : "#9E5648";
  const bgId = `${id}-bg`;
  const coatId = `${id}-coat`;
  const metalId = `${id}-metal`;
  const sheenId = `${id}-sheen`;
  const backHair = BACK_HAIR[hairStyle];

  return (
    <svg aria-hidden="true" className={className} viewBox="28 32 184 184">
      <defs>
        <radialGradient cx="50%" cy="36%" id={bgId} r="72%">
          <stop offset="0" stopColor={background[0]} />
          <stop offset="1" stopColor={background[1]} />
        </radialGradient>
        <linearGradient id={coatId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#F3F7F9" />
          <stop offset="1" stopColor="#D3E0E6" />
        </linearGradient>
        <linearGradient id={sheenId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient cx="35%" cy="35%" id={metalId} r="70%">
          <stop offset="0" stopColor="#F4F7F9" />
          <stop offset="1" stopColor="#8E9BA5" />
        </radialGradient>
      </defs>

      <rect fill={`url(#${bgId})`} height="240" width="240" />
      <circle cx="196" cy="54" fill="#FFFFFF" opacity="0.35" r="40" />

      {/* coat, back hair, collar and neck */}
      <path
        d="M16 240 C17 208 34 188 70 177 C86 172.5 98 166 104 157 L136 157 C142 166 154 172.5 170 177 C206 188 223 208 224 240 Z"
        fill={`url(#${coatId})`}
      />
      {backHair && (
        <>
          <path d={backHair} fill={hair} />
          <path d={backHair} fill={`url(#${sheenId})`} />
        </>
      )}
      <path d="M99 151 C107 158 133 158 141 151 L139.5 163 C129.5 168 110.5 168 100.5 163 Z" fill="#E4ECEF" />
      <path
        d="M106.5 126 C106.5 138 106 148 103.6 157.6 C112 165.4 128 165.4 136.4 157.6 C134 148 133.5 138 133.5 126 Z"
        fill={skin}
      />
      <path
        d="M106.5 128 C112.6 138.6 127.4 138.6 133.5 128 L133.5 142 C126.6 148.6 113.4 148.6 106.5 142 Z"
        fill="#000"
        opacity="0.17"
      />

      {attire === "tie" ? <Shirt accent={accent} /> : <Scrubs accent={accent} skin={skin} />}

      {/* lapels */}
      <path
        d="M103.5 157 L85.5 173.5 L94 183 L87.5 189.5 L116.5 232 L119.6 205 Z"
        fill="#FFFFFF"
        stroke="#C3D3DA"
        strokeLinejoin="round"
      />
      <path
        d="M136.5 157 L154.5 173.5 L146 183 L152.5 189.5 L123.5 232 L120.4 205 Z"
        fill="#E8EFF2"
        stroke="#C3D3DA"
        strokeLinejoin="round"
      />

      {/* stethoscope */}
      <g fill="none" strokeLinecap="round">
        <path d="M101 152 C102.6 155.6 103.2 158 103 160 C95 171 91.6 186 94.4 200" stroke={TUBE} strokeWidth="3.4" />
        <path d="M94.4 200 C95.6 206 98.4 209 100 211" stroke="#AEB9C2" strokeWidth="2.1" />
        <path d="M139 152 C137.4 155.6 136.8 158 137 160 C145 172 149.4 188 147.4 204" stroke={TUBE} strokeWidth="3.4" />
      </g>
      <circle cx="100.8" cy="212" fill={TUBE} r="2.2" />
      <circle cx="147.4" cy="211.6" fill={`url(#${metalId})`} r="7.6" stroke="#5D6B76" strokeWidth="1.4" />
      <circle cx="147.4" cy="211.6" fill="#DDE4E9" r="4.2" stroke="#9AA7B1" strokeWidth="0.8" />

      {/* pocket with pen, ID badge */}
      <path d="M154 205 L178 205" stroke="#C6D5DB" strokeWidth="1.4" />
      <path d="M154 205 L155.4 226 L176.6 226 L178 205" fill="none" stroke="#DCE6EA" />
      <rect fill="#0FA3B1" height="14" rx="1.3" width="3.2" x="162" y="193" />
      <rect fill="#FFFFFF" height="9" opacity="0.5" rx="0.6" width="1.2" x="162.6" y="195" />
      <rect fill="#AEB9C2" height="4" rx="1" width="4" x="69" y="195.6" />
      <rect fill="#FFFFFF" height="17" rx="2.4" stroke="#C9D7DD" strokeWidth="0.9" width="28" x="57" y="199" />
      <path d="M57 205 V201.4 A2.4 2.4 0 0 1 59.4 199 H82.6 A2.4 2.4 0 0 1 85 201.4 V205 Z" fill="#00A9B7" />
      <rect fill="#D3DEE3" height="7" rx="1" width="6" x="60" y="207" />
      <rect fill="#9FB0B8" height="1.8" rx="0.9" width="14" x="68" y="207.6" />
      <rect fill="#C6D2D7" height="1.6" rx="0.8" width="10" x="68" y="211.4" />

      {/* ears and face */}
      <path d="M90.6 92 C83.6 88.6 80.4 97.6 82 104.6 C83.2 110.6 86.4 115 91.4 113.4 Z" fill={skin} />
      <path d="M88.4 96.6 C85.6 98 85.4 104.4 88 108.6" fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="1.2" />
      <path d="M149.4 92 C156.4 88.6 159.6 97.6 158 104.6 C156.8 110.6 153.6 115 148.6 113.4 Z" fill={skin} />
      <path d="M149.4 92 C156.4 88.6 159.6 97.6 158 104.6 C156.8 110.6 153.6 115 148.6 113.4 Z" fill="#000" opacity="0.07" />
      <path d="M151.6 96.6 C154.4 98 154.6 104.4 152 108.6" fill="none" stroke="#000" strokeOpacity="0.2" strokeWidth="1.2" />
      <path d={FACE} fill={skin} />
      <path
        d="M151.6 86 C153 104 149.6 120 140.6 131 C135 137 128 140 120 140.4 C131 136.4 141 126 145 112 C147.4 104 148.6 95 151.6 86 Z"
        fill="#000"
        opacity="0.07"
      />
      <ellipse cx="120" cy="74" fill="#000" opacity="0.06" rx="27" ry="6" />

      {/* brows, eyes, nose, mouth */}
      <g fill="none" stroke={brow} strokeLinecap="round" strokeWidth="2.4">
        <path d="M100.6 92.4 C104 89.2 109.4 88.4 114 90" />
        <path d="M139.4 92.4 C136 89.2 130.6 88.4 126 90" />
      </g>
      <Eye cx={107.4} />
      <Eye cx={132.6} mirrored />
      <circle cx="108.3" cy="99.3" fill="#FFFFFF" r="0.7" />
      <circle cx="133.5" cy="99.3" fill="#FFFFFF" r="0.7" />
      <path
        d="M122.4 101.6 C123 107 124.4 111.4 125.4 114.8"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeOpacity="0.14"
        strokeWidth="1.6"
      />
      <path
        d="M115.2 115.6 C116.6 118.2 119 118.8 120 118.6 C121 118.8 123.4 118.2 124.8 115.6"
        fill="none"
        stroke="#000"
        strokeLinecap="round"
        strokeOpacity="0.26"
        strokeWidth="1.3"
      />
      <ellipse cx="119.4" cy="114.6" fill="#FFFFFF" opacity="0.14" rx="1.6" ry="1.1" />
      {beard && <path d={BEARD} fill={hair} opacity="0.9" />}
      <path
        d="M112.4 126.1 C115.4 124.4 118.4 124.6 120 125.4 C121.6 124.6 124.6 124.4 127.6 126.1 Z"
        fill={lips}
        opacity="0.5"
      />
      <path d="M113.4 126.8 C116.4 130 123.6 130 126.6 126.8 Z" fill={lips} opacity="0.32" />
      <path
        d="M110.8 125.4 C114.8 127.8 125.2 127.8 129.2 125.4"
        fill="none"
        stroke="#5B2D25"
        strokeLinecap="round"
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />
      {(beard || mustache) && <path d={MUSTACHE} fill={hair} />}

      {glasses && (
        <g>
          <g fill="#FFFFFF" fillOpacity="0.12" stroke="#3A3F45" strokeWidth="1.6">
            <rect height="13.4" rx="4.6" width="19" x="98.4" y="93.6" />
            <rect height="13.4" rx="4.6" width="19" x="122.6" y="93.6" />
          </g>
          <path
            d="M117.4 98.6 C119 97 121 97 122.6 98.6 M98.4 98 L89.6 96.4 M141.6 98 L150.4 96.4"
            fill="none"
            stroke="#3A3F45"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
          <path
            d="M101 96.8 L105.4 95.8 M125.2 96.8 L129.6 95.8"
            stroke="#FFFFFF"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </g>
      )}

      {/* front hair */}
      <path d={FRONT_HAIR[hairStyle]} fill={hair} />
      <path d={FRONT_HAIR[hairStyle]} fill={`url(#${sheenId})`} />
      {(hairStyle === "side-part" || hairStyle === "receding") && (
        <path d={FRINGE_LOCK} fill="#FFFFFF" opacity="0.07" />
      )}
      {hairStyle === "side-part" && (
        <path d="M104.6 49.6 C102.6 56 101.4 63 101.2 70.4" fill="none" stroke="#000" strokeOpacity="0.28" strokeWidth="1.1" />
      )}

      {earrings && (
        <g fill="#E9B949">
          <circle cx="87.6" cy="115.4" r="1.9" />
          <circle cx="152.4" cy="115.4" r="1.9" />
        </g>
      )}
    </svg>
  );
}
