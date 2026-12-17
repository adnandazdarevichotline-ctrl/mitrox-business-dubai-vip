import { useEffect, useId, useRef, useState } from "react";
import type { QuietLuxuryCopy } from "../data/quietLuxuryCopy";

export type LeafKey = "business" | "supercars" | "villas" | "yachts";

interface FourLeafEmblemProps {
  labels: QuietLuxuryCopy["emblem"];
}

interface LeafSpec {
  key: LeafKey;
  targetId: string;
  rotation: number;
  labelKey: keyof Omit<QuietLuxuryCopy["emblem"], "ariaLabel">;
  hitPath: string;
}

const LEAVES: LeafSpec[] = [
  {
    key: "business",
    targetId: "business-visa",
    rotation: 0, // North (Top)
    labelKey: "business",
    hitPath: "M60 60 L10 0 L110 0 Z",
  },
  {
    key: "supercars",
    targetId: "cars",
    rotation: 90, // East (Right)
    labelKey: "supercars",
    hitPath: "M60 60 L120 10 L120 110 Z",
  },
  {
    key: "villas",
    targetId: "villas",
    rotation: 180, // South (Bottom)
    labelKey: "villas",
    hitPath: "M60 60 L110 120 L10 120 Z",
  },
  {
    key: "yachts",
    targetId: "yachts",
    rotation: 270, // West (Left)
    labelKey: "yachts",
    hitPath: "M60 60 L0 110 L0 10 Z",
  },
];

function scrollToSection(targetId: string) {
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function EmblemSvg({
  size,
  highlighted,
  activeSection,
  interactive,
  labels,
  onHover,
  onSelect,
}: {
  size: number;
  highlighted: LeafKey | null;
  activeSection: LeafKey | null;
  interactive: boolean;
  labels: QuietLuxuryCopy["emblem"];
  onHover?: (key: LeafKey | null) => void;
  onSelect?: (targetId: string) => void;
}) {
  const gradId = useId();
  const fillGradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block select-none"
      aria-hidden={!interactive || undefined}
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9CC6E" />
          <stop offset="50%" stopColor="#C9A23A" />
          <stop offset="100%" stopColor="#8F6E1B" />
        </linearGradient>
        <linearGradient id={fillGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E9CC6E" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#A4821F" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* Subtle outer hairline diamond accent */}
      <circle cx="60" cy="60" r="56" stroke={`url(#${gradId})`} strokeOpacity="0.24" strokeWidth="0.9" />

      {LEAVES.map((leaf) => {
        const isHovered = highlighted === leaf.key;
        const isActive = activeSection === leaf.key;
        const label = labels[leaf.labelKey];

        return (
          <g
            key={leaf.key}
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? label : undefined}
            className={interactive ? "cursor-pointer outline-none" : undefined}
            onMouseEnter={interactive ? () => onHover?.(leaf.key) : undefined}
            onMouseLeave={interactive ? () => onHover?.(null) : undefined}
            onFocus={interactive ? () => onHover?.(leaf.key) : undefined}
            onBlur={interactive ? () => onHover?.(null) : undefined}
            onClick={
              interactive
                ? (e) => {
                    e.stopPropagation();
                    onSelect?.(leaf.targetId);
                  }
                : undefined
            }
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect?.(leaf.targetId);
                    }
                  }
                : undefined
            }
          >
            {interactive && <title>{label}</title>}
            {interactive && <path d={leaf.hitPath} fill="transparent" />}

            <g transform={`rotate(${leaf.rotation} 60 60)`}>
              {/* Outer refined gold leaf petal */}
              <path
                d="M60 54 C46 43 43 22 60 8 C77 22 74 43 60 54 Z"
                fill={
                  isHovered
                    ? `url(#${fillGradId})`
                    : isActive
                      ? "rgba(212, 175, 55, 0.16)"
                      : "rgba(10, 9, 12, 0.72)"
                }
                stroke={`url(#${gradId})`}
                strokeWidth={isHovered ? "1.9" : isActive ? "1.5" : "1.15"}
                strokeOpacity={isHovered ? "1" : isActive ? "0.95" : "0.72"}
                className="transition-all duration-150"
              />
              {/* Inner hairline architectural vein */}
              <path
                d="M60 48 C51 39 50 25 60 15 C70 25 69 39 60 48 Z"
                stroke={`url(#${gradId})`}
                strokeWidth="0.65"
                strokeOpacity={isHovered ? "0.85" : "0.32"}
              />
              <line
                x1="60"
                y1="50"
                x2="60"
                y2="19"
                stroke={`url(#${gradId})`}
                strokeWidth="0.65"
                strokeOpacity={isHovered ? "0.9" : "0.38"}
              />
            </g>
          </g>
        );
      })}

      {/* Center geometric diamond */}
      <rect
        x="56"
        y="56"
        width="8"
        height="8"
        transform="rotate(45 60 60)"
        fill="#050506"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
      />
      <circle cx="60" cy="60" r="1.4" fill="#E6C761" />
    </svg>
  );
}

export function FourLeafEmblem({ labels }: FourLeafEmblemProps) {
  const [desktopExpanded, setDesktopExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLeaf, setHoveredLeaf] = useState<LeafKey | null>(null);
  const [activeSection, setActiveSection] = useState<LeafKey | null>(null);
  const mobileWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids: Array<{ key: LeafKey; id: string }> = [
      { key: "business", id: "business-visa" },
      { key: "villas", id: "villas" },
      { key: "yachts", id: "yachts" },
      { key: "supercars", id: "cars" },
    ];
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: LeafKey | null = null;
      for (const item of ids) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (marker >= top && marker <= bottom) {
          current = item.key;
          break;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (mobileWrapRef.current && !mobileWrapRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleNavigate = (targetId: string) => {
    scrollToSection(targetId);
    setDesktopExpanded(false);
    setMobileOpen(false);
    setHoveredLeaf(null);
  };

  return (
    <>
      {/* Desktop: sleek compact 4-leaf gold emblem docked on the left edge */}
      <aside
        dir="ltr"
        aria-label={labels.ariaLabel}
        onMouseEnter={() => setDesktopExpanded(true)}
        onMouseLeave={() => {
          setDesktopExpanded(false);
          setHoveredLeaf(null);
        }}
        className="hidden lg:flex fixed left-3 xl:left-4 top-1/2 -translate-y-1/2 z-30 items-center"
      >
        <div className="flex items-center border border-[#D4AF37]/40 bg-[#050506]/90 backdrop-blur-md p-1.5 transition-colors duration-150 hover:border-[#D4AF37]/75">
          <EmblemSvg
            size={46}
            highlighted={hoveredLeaf}
            activeSection={activeSection}
            interactive
            labels={labels}
            onHover={setHoveredLeaf}
            onSelect={handleNavigate}
          />
        </div>

        {/* Quiet 4-leaf index appearing smoothly on hover/focus */}
        <div
          className={`ms-2 border border-[#D4AF37]/35 bg-[#050506]/95 backdrop-blur-md transition-all duration-150 origin-left ${
            desktopExpanded
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 -translate-x-1.5 pointer-events-none"
          }`}
        >
          <ul className="divide-y divide-white/[0.06] py-0.5">
            {LEAVES.map((leaf) => {
              const label = labels[leaf.labelKey];
              const focused = hoveredLeaf === leaf.key || activeSection === leaf.key;
              return (
                <li key={leaf.key}>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredLeaf(leaf.key)}
                    onMouseLeave={() => setHoveredLeaf(null)}
                    onFocus={() => {
                      setDesktopExpanded(true);
                      setHoveredLeaf(leaf.key);
                    }}
                    onClick={() => handleNavigate(leaf.targetId)}
                    className={`flex h-9 w-full items-center justify-between gap-4 px-3.5 text-left text-xs tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      focused
                        ? "bg-[#D4AF37]/12 text-[#E6C761]"
                        : "text-[#C8C1B3] hover:text-[#F5F2EB]"
                    }`}
                  >
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Mobile / Tablet: compact 48x48 bottom-left emblem aligned with AI button band */}
      <div ref={mobileWrapRef} dir="ltr" className="lg:hidden fixed bottom-4 left-4 z-40">
        {mobileOpen && (
          <div
            role="dialog"
            aria-label={labels.ariaLabel}
            className="absolute bottom-14 left-0 w-60 max-w-[calc(100vw-32px)] border border-[#D4AF37]/45 bg-[#08080A]/96 backdrop-blur-md shadow-2xl"
          >
            <div className="flex items-center justify-center border-b border-white/[0.08] py-4">
              <EmblemSvg
                size={112}
                highlighted={hoveredLeaf}
                activeSection={activeSection}
                interactive
                labels={labels}
                onHover={setHoveredLeaf}
                onSelect={handleNavigate}
              />
            </div>
            <ul className="divide-y divide-white/[0.07]">
              {LEAVES.map((leaf) => {
                const label = labels[leaf.labelKey];
                const isActive = activeSection === leaf.key;
                return (
                  <li key={leaf.key}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(leaf.targetId)}
                      className={`flex h-11 w-full items-center justify-between px-4 text-left text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                        isActive ? "bg-[#D4AF37]/12 text-[#E6C761]" : "text-[#E5DFD2]"
                      }`}
                    >
                      <span>{label}</span>
                      <span className="text-[#D4AF37]/75" aria-hidden="true">
                        →
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={labels.ariaLabel}
          className={`flex h-12 w-12 items-center justify-center border bg-[#050506]/92 backdrop-blur-md transition-colors duration-150 cursor-pointer ${
            mobileOpen ? "border-[#E6C761]" : "border-[#D4AF37]/55 hover:border-[#E6C761]"
          }`}
        >
          <EmblemSvg
            size={34}
            highlighted={mobileOpen ? activeSection : null}
            activeSection={activeSection}
            interactive={false}
            labels={labels}
          />
        </button>
      </div>
    </>
  );
}
