import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Download, Package, Calendar, CreditCard, MapPin } from "lucide-react";
import { differenceInDays } from "date-fns";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  total: number;
  status: string;
  items: OrderItem[];
  trackingNumber: string;
}

interface OrderDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  getStatusColor: (status: string) => string;
  onCancelOrder?: (orderId: string) => void;
  onReturnOrder?: (orderId: string) => void;
}

export function OrderDetailDialog({
  open,
  onOpenChange,
  order,
  getStatusColor,
  onCancelOrder,
  onReturnOrder,
}: OrderDetailDialogProps) {
  const { t } = useTranslation();

  if (!order) return null;

  // Can cancel if order is active and not already in cancel/return process
  const canCancel =
    order.status === "processing" ||
    order.status === "confirmed" ||
    order.status === "shipped" ||
    order.status === "outfordelivery";

  // Can return only if:
  // 1. Order status is delivered
  // 2. At least one product is returnable
  // 3. Order was placed within 3 days (or product's returnDays)
  const canReturn = (() => {
    if (order.status !== "delivered") return false;

    // Check if order date is within 3 days
    const orderDate = new Date(order.date);
    const daysSinceOrder = differenceInDays(new Date(), orderDate);

    // Check if any item is returnable and within return window
    const hasReturnableItems = order.items?.some((item: any) => {
      const product = item.product || item;
      const isReturnable = product.isReturnable !== false; // Default to true if not specified
      const returnDays = product.returnDays || 3; // Default to 3 days
      return isReturnable && daysSinceOrder <= returnDays;
    });

    return hasReturnableItems;
  })();
  const handleCancelOrder = () => {
    onCancelOrder?.(order.id);
  };

  const handleReturnOrder = () => {
    onReturnOrder?.(order.id);
  };

  const handleDownloadInvoice = () => {
    // Mock invoice download - In production, this would fetch from backend
    console.log(`Downloading invoice for order ${order.id}`);
    // Create a simple text file as demo
    const invoiceContent = `
INVOICE
Order ID: ${order.id}
Date: ${new Date(order.date).toLocaleDateString()}
Status: ${order.status}

Items:
${order.items
  .map((item) => `${item.quantity}x ${item.name} - ₹${item.price}`)
  .join("\n")}

Subtotal: ₹${order.total}
Tax (18%): ₹${Math.round(order.total * 0.18)}
Total: ₹${Math.round(order.total * 1.18)}

Thank you for your purchase!
    `.trim();

    const blob = new Blob([invoiceContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${order.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const subtotal = order.total;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Order Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-muted rounded-lg">
            <div>
              <h3 className="font-semibold text-lg">Order ID: {order.id}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                <Calendar className="h-4 w-4" />
                {new Date(order.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <Badge className={getStatusColor(order.status)}>
              {t(`orderStatus.${order.status}`)}
            </Badge>
          </div>

          {/* Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Shipping Address */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Shipping Address
              </h4>
              <div className="p-4 border rounded-lg text-sm">
                <p className="font-medium">John Doe</p>
                <p className="text-muted-foreground mt-1">
                  123 Main Street, Apartment 4B
                </p>
                <p className="text-muted-foreground">
                  Mumbai, Maharashtra 400001
                </p>
                <p className="text-muted-foreground">India</p>
                <p className="text-muted-foreground mt-2">
                  Phone: +91 98765 43210
                </p>
              </div>
            </div>

            {/* Billing Address */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Billing Address
              </h4>
              <div className="p-4 border rounded-lg text-sm">
                <p className="font-medium">John Doe</p>
                <p className="text-muted-foreground mt-1">
                  123 Main Street, Apartment 4B
                </p>
                <p className="text-muted-foreground">
                  Mumbai, Maharashtra 400001
                </p>
                <p className="text-muted-foreground">India</p>
                <p className="text-muted-foreground mt-2">
                  Phone: +91 98765 43210
                </p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h4 className="font-semibold mb-3">Order Items</h4>
            <div className="border rounded-lg divide-y">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 flex justify-between items-center"
                >
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{item.price}</p>
                    <p className="text-sm text-muted-foreground">
                      ₹{Math.round(item.price / item.quantity)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Payment Summary */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Payment Summary
            </h4>
            <div className="space-y-2 p-4 bg-muted rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (18%)</span>
                <span className="font-medium">₹{tax}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-lg">₹{total}</span>
              </div>
              <div className="flex justify-between text-sm pt-2">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium">Online Payment</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tracking Number</span>
                <span className="font-mono text-xs">
                  {order.trackingNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Download Invoice - Only for delivered orders */}
            {order.status === "delivered" && (
              <Button
                onClick={handleDownloadInvoice}
                className="flex-1"
                size="lg"
                variant="outline"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Invoice
              </Button>
            )}

            {/* Return Order - Only for delivered orders */}
            {order.status === "delivered" && onReturnOrder && (
              <>
                {canReturn ? (
                  <Button
                    onClick={handleReturnOrder}
                    className="flex-1"
                    size="lg"
                    variant="destructive"
                  >
                    Return Order
                  </Button>
                ) : (
                  <div className="flex-1 flex items-center justify-center p-3 border border-dashed rounded-lg">
                    <p className="text-sm text-muted-foreground text-center">
                      Return window expired or no returnable items
                    </p>
                  </div>
                )}
              </>
            )}

            {/* Cancel Order - For non-delivered orders */}
            {canCancel && onCancelOrder && (
              <Button
                onClick={handleCancelOrder}
                className="flex-1"
                size="lg"
                variant="destructive"
              >
                Cancel Order
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
