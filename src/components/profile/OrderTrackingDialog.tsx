import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Circle,
  Package,
  Truck,
  Home,
  XCircle,
  AlertCircle,
  RotateCcw,
  ClipboardCheck,
  PackageCheck,
  Warehouse,
  DollarSign,
} from "lucide-react";

interface OrderTrackingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: {
    id: string;
    status: string;
    trackingNumber: string;
    items: Array<{ name: string; quantity: number; price: number }>;
    total: number;
  };
  onCancelOrder?: (orderId: string) => void;
}

export function OrderTrackingDialog({
  open,
  onOpenChange,
  order,
  onCancelOrder,
}: OrderTrackingDialogProps) {
  const { t } = useTranslation();

  // Determine tracking type based on order status
  const isCancellationFlow =
    order.status.includes("cancellation") || order.status === "cancelled";
  const isReturnFlow =
    order.status.includes("return") ||
    order.status === "returned" ||
    order.status.includes("pickup") ||
    order.status.includes("qc") ||
    order.status.includes("intransit");

  const canCancel =
    order.status === "processing" ||
    order.status === "confirmed" ||
    order.status === "shipped" ||
    order.status === "outfordelivery";

  const handleCancelOrder = () => {
    onCancelOrder?.(order.id);
  };

  // Normal delivery tracking steps
  const deliverySteps = [
    { key: "processing", icon: Package, label: t("orderStatus.processing") },
    { key: "confirmed", icon: CheckCircle2, label: t("orderStatus.confirmed") },
    { key: "shipped", icon: Truck, label: t("orderStatus.shipped") },
    {
      key: "outfordelivery",
      icon: Truck,
      label: t("orderStatus.outfordelivery"),
    },
    { key: "delivered", icon: Home, label: t("orderStatus.delivered") },
  ];

  // Cancellation tracking steps
  const cancellationSteps = [
    {
      key: "cancellationrequested",
      icon: AlertCircle,
      label: t("orderStatus.cancellationrequested"),
    },
    {
      key: "cancellationpending",
      icon: Circle,
      label: t("orderStatus.cancellationpending"),
    },
    {
      key: "cancellationapproved",
      icon: CheckCircle2,
      label: t("orderStatus.cancellationapproved"),
    },
    {
      key: "refundinitiated",
      icon: DollarSign,
      label: t("orderStatus.refundinitiated"),
    },
    {
      key: "refundcompleted",
      icon: CheckCircle2,
      label: t("orderStatus.refundcompleted"),
    },
    { key: "cancelled", icon: XCircle, label: t("orderStatus.cancelled") },
  ];

  // Return tracking steps
  const returnSteps = [
    {
      key: "returnpending",
      icon: Circle,
      label: t("orderStatus.returnpending"),
    },
    {
      key: "pickupscheduled",
      icon: Package,
      label: t("orderStatus.pickupscheduled"),
    },
    {
      key: "pickupcompleted",
      icon: PackageCheck,
      label: t("orderStatus.pickupcompleted"),
    },
    {
      key: "intransittowarehouse",
      icon: Truck,
      label: t("orderStatus.intransittowarehouse"),
    },
    {
      key: "qcinprogress",
      icon: ClipboardCheck,
      label: t("orderStatus.qcinprogress"),
    },
    {
      key: "refundinitiated",
      icon: DollarSign,
      label: t("orderStatus.refundinitiated"),
    },
    {
      key: "returncompleted",
      icon: CheckCircle2,
      label: t("orderStatus.returncompleted"),
    },
  ];

  // Select appropriate steps based on order status
  const trackingSteps = isCancellationFlow
    ? cancellationSteps
    : isReturnFlow
    ? returnSteps
    : deliverySteps;

  const statusIndex = trackingSteps.findIndex(
    (step) => step.key === order.status
  );

  // Get title based on flow type
  const getTitle = () => {
    if (isCancellationFlow) return "Cancellation Tracking";
    if (isReturnFlow) return "Return Tracking";
    return "Order Tracking";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {getTitle()} - #{order.id}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Tracking Number */}
          <div className="bg-muted p-3 sm:p-4 rounded-lg">
            <p className="text-xs sm:text-sm text-muted-foreground">
              Tracking Number
            </p>
            <p className="font-mono font-semibold text-sm sm:text-base">
              {order.trackingNumber}
            </p>
          </div>

          {/* Unified Tracking Timeline - Horizontal Layout for All Types */}
          <div className="overflow-x-auto pb-4">
            <div
              className={`flex items-start justify-between px-2 ${
                trackingSteps.length > 6 ? "min-w-[900px]" : "min-w-[600px]"
              }`}
            >
              {trackingSteps.map((step, index) => {
                const isCompleted = index <= statusIndex;
                const isCurrent = index === statusIndex;
                const Icon = step.icon;
                const isRejected =
                  step.key.includes("rejected") || step.key.includes("failed");

                return (
                  <div
                    key={step.key}
                    className="flex flex-col items-center flex-1 relative"
                  >
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center z-10 transition-colors ${
                        isCompleted
                          ? isRejected
                            ? "bg-red-500 text-white"
                            : "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}
                    >
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>

                    {/* Connecting Line */}
                    {index < trackingSteps.length - 1 && (
                      <div className="absolute top-6 sm:top-7 left-[50%] w-full h-0.5 -z-0">
                        <div
                          className={`h-full transition-colors ${
                            isCompleted
                              ? isRejected
                                ? "bg-red-500"
                                : "bg-primary"
                              : "bg-muted"
                          }`}
                        />
                      </div>
                    )}

                    {/* Label */}
                    <div className="mt-3 text-center max-w-[120px]">
                      <p
                        className={`text-xs sm:text-sm font-medium transition-colors ${
                          isCurrent
                            ? "text-primary"
                            : isCompleted
                            ? isRejected
                              ? "text-red-500"
                              : "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3 text-sm sm:text-base">
              Order Items
            </h4>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between text-xs sm:text-sm"
                >
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-medium">₹{item.price}</span>
                </div>
              ))}
              <div className="flex justify-between font-semibold pt-2 border-t text-sm sm:text-base">
                <span>Total</span>
                <span>₹{order.total}</span>
              </div>
            </div>
          </div>

          {/* Cancel Order Button */}
          {canCancel && onCancelOrder && (
            <div className="pt-4 border-t">
              <Button
                onClick={handleCancelOrder}
                variant="destructive"
                className="w-full"
                size="lg"
              >
                Cancel Order
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
