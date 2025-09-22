import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  className?: string;
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  changeType = "neutral", 
  icon: Icon,
  className 
}: MetricCardProps) {
  return (
    <div className={cn(
      "bg-card rounded-xl p-6 border border-border shadow-crm-soft hover:shadow-crm-medium transition-all duration-200",
      className
    )}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-gradient-primary rounded-lg">
          <Icon className="w-6 h-6 text-white" />
        </div>
        {change && (
          <div className={cn(
            "px-2 py-1 rounded-full text-xs font-semibold",
            changeType === "positive" && "bg-crm-success/10 text-crm-success",
            changeType === "negative" && "bg-red-100 text-red-600",
            changeType === "neutral" && "bg-muted text-muted-foreground"
          )}>
            {change}
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  );
}