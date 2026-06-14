import { ThemePreset } from "../types";

interface ThemePreviewCardProps {
  theme: ThemePreset;
  selected: boolean;
  onSelect: () => void;
}

export function ThemePreviewCard({ theme, selected, onSelect }: ThemePreviewCardProps) {
  return (
    <div
      id={`theme-card-${theme.id}`}
      onClick={onSelect}
      className={`border rounded-2xl cursor-pointer overflow-hidden transition-all duration-300 transform hover:scale-[1.02] ${
        selected
          ? "border-blue-500 bg-[#0c1425] shadow-lg shadow-blue-500/5 ring-1 ring-blue-500/20"
          : "border-slate-800 hover:border-slate-700 bg-[#080d17]/60 text-slate-100 p-0.5"
      }`}
    >
      {/* Visual representation of the theme */}
      <div 
        className="h-28 p-3.5 flex flex-col justify-between border-b border-slate-900 relative transition-all rounded-t-2xl"
        style={{ backgroundColor: theme.bgColor, color: theme.textColor }}
      >
        <div className="flex justify-between items-start gap-1">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ fontFamily: theme.id === "retro" ? "monospace" : "inherit" }}>
            {theme.name}
          </div>
          <span 
            className="w-2.5 h-2.5 rounded-full inline-block shadow-sm"
            style={{ backgroundColor: theme.accentColor }} 
          />
        </div>

        <div className="space-y-1.5">
          <div className="text-[10px] opacity-75 leading-tight max-w-[90%] font-medium">
            The quick brown fox jumps over the lazy dog.
          </div>
          <div className="flex gap-2">
            <span 
              className="text-[9px] px-2 py-0.5 rounded-md text-white font-medium shadow-sm" 
              style={{ backgroundColor: theme.accentColor }}
            >
              Accent
            </span>
            <span className="text-[9px] border px-2 py-0.5 rounded-md opacity-80" style={{ borderColor: theme.textColor }}>
              Button
            </span>
          </div>
        </div>

        {/* Small bottom visual gradient indicator */}
        <div className="absolute right-2.5 bottom-2 font-mono text-[9px] opacity-40">
          {theme.bgColor.toUpperCase()}
        </div>
      </div>

      {/* Description Panel */}
      <div className="p-3.5 bg-slate-950/30 text-xs">
        <p className="font-bold text-slate-100">{theme.name}</p>
        <p className="text-slate-400 mt-1 line-clamp-2 h-8 leading-relaxed text-[11px]">{theme.description}</p>
        <div className="mt-2.5 text-[10px] text-slate-500 flex items-center justify-between">
          <span className="font-mono">{theme.styleNotes}</span>
          {selected && (
            <span className="text-blue-400 font-bold flex items-center gap-1">
              ✓ Actif
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
