import { Plot } from "@/data/plots";
import { Check, X } from "lucide-react";

interface PlotCardProps {
  plot: Plot;
  onToggle?: (id: number) => void;
}

const PlotCard = ({ plot, onToggle }: PlotCardProps) => {
  const isInteractive = !!onToggle;

  return (
    <button
      onClick={isInteractive ? () => onToggle(plot.id) : undefined}
      title={`Plot ${plot.id} — ${plot.sold ? "Sold Out" : "Available"}`}
      className={`group relative flex flex-col items-center justify-center rounded-lg border-2 p-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 ${isInteractive ? "cursor-pointer" : "cursor-default"
        } ${plot.sold
          ? "border-sold/50 bg-sold/8 hover:border-sold/70 hover:shadow-md"
          : "border-available/50 bg-available/8 hover:border-available/70 hover:shadow-md"
        }`}
    >
      {/* Plot number */}
      <span className="font-display text-sm font-bold text-foreground/90">
        {plot.id}
      </span>

      {/* Status icon + label */}
      <div className={`mt-1.5 flex items-center gap-1 rounded-full px-2 py-0.5 ${plot.sold
        ? "bg-sold text-sold-foreground"
        : "bg-available text-available-foreground"
        }`}>
        {plot.sold ? (
          <X className="h-2.5 w-2.5" strokeWidth={3} />
        ) : (
          <Check className="h-2.5 w-2.5" strokeWidth={3} />
        )}
        <span className="text-[9px] font-bold uppercase tracking-wider">
          {plot.sold ? "Sold" : "Open"}
        </span>
      </div>
    </button>
  );
};

export default PlotCard;
