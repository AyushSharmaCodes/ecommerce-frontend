import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface TransactionItem {
  name: string;
  quantity?: number;
  price: number;
}

interface TransactionCardProps {
  id: string;
  date: string;
  total: number;
  badge?: {
    label: string;
    color: string;
  };
  items?: TransactionItem[];
  action?: {
    label: string;
    icon: ReactNode;
    onClick: () => void;
    show: boolean;
  };
  actions?: Array<{
    label: string;
    icon: ReactNode;
    onClick: () => void;
    variant?: "default" | "outline" | "destructive";
  }>;
  idLabel?: string;
  dateLabel?: string;
  detailsLabel?: string;
  onClick?: () => void;
}

export function TransactionCard({
  id,
  date,
  total,
  badge,
  items,
  action,
  actions,
  idLabel = "ID",
  dateLabel = "Date",
  detailsLabel = "Details",
  onClick,
}: TransactionCardProps) {
  return (
    <div
      className={`border rounded-lg p-4 hover:bg-muted/50 transition-colors ${
        onClick ? "cursor-pointer" : ""
      }`}
      onClick={onClick}
    >
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <h3 className="font-semibold text-lg">
              {idLabel}: {id}
            </h3>
            {badge && <Badge className={badge.color}>{badge.label}</Badge>}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <p className="text-sm text-muted-foreground">
              {dateLabel}: {new Date(date).toLocaleDateString()}
            </p>
            <p className="font-semibold text-lg">₹{total}</p>
          </div>
        </div>

        {/* Items/Details Section */}
        {items && items.length > 0 && (
          <div className="border-t pt-3">
            <h4 className="text-sm font-medium mb-2">{detailsLabel}:</h4>
            <div className="space-y-1">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center text-sm"
                >
                  <span className="text-muted-foreground">
                    {item.quantity ? `${item.quantity}x ` : ""}
                    {item.name}
                  </span>
                  <span className="font-medium">₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {action && action.show && (
          <div className="flex justify-end pt-2 border-t">
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                action.onClick();
              }}
            >
              {action.icon}
              {action.label}
            </Button>
          </div>
        )}
        {actions && actions.length > 0 && (
          <div className="flex flex-wrap justify-end gap-2 pt-2 border-t">
            {actions.map((act, idx) => (
              <Button
                key={idx}
                variant={act.variant || "outline"}
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  act.onClick();
                }}
              >
                {act.icon}
                {act.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
