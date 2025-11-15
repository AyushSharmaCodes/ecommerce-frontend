import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo, useRef, useEffect } from "react";
import { OrderTrackingDialog } from "./OrderTrackingDialog";
import { OrderDetailDialog } from "./OrderDetailDialog";
import { CancelOrderDialog } from "./CancelOrderDialog";
import { ReturnOrderDialog } from "./ReturnOrderDialog";
import { TransactionCard } from "./TransactionCard";
import { toast } from "sonner";

// Mock order data - Extended to show pagination
const mockOrders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    total: 2500,
    status: "delivered",
    items: [
      { name: "Organic Cow Milk", quantity: 2, price: 500 },
      { name: "Pure Ghee", quantity: 1, price: 1500 },
    ],
    trackingNumber: "TRK123456789",
  },
  {
    id: "ORD-002",
    date: "2024-01-20",
    total: 1800,
    status: "shipped",
    items: [{ name: "Cow Dung Fertilizer", quantity: 3, price: 600 }],
    trackingNumber: "TRK987654321",
  },
  {
    id: "ORD-003",
    date: "2024-01-25",
    total: 3200,
    status: "processing",
    items: [{ name: "Natural Soap", quantity: 4, price: 800 }],
    trackingNumber: "TRK456789123",
  },
  {
    id: "ORD-004",
    date: "2024-02-01",
    total: 4500,
    status: "delivered",
    items: [{ name: "Organic Cow Milk", quantity: 5, price: 900 }],
    trackingNumber: "TRK111222333",
  },
  {
    id: "ORD-005",
    date: "2024-02-05",
    total: 2100,
    status: "outfordelivery",
    items: [{ name: "Pure Ghee", quantity: 2, price: 2100 }],
    trackingNumber: "TRK444555666",
  },
  {
    id: "ORD-006",
    date: "2024-02-10",
    total: 1500,
    status: "confirmed",
    items: [{ name: "Cow Dung Fertilizer", quantity: 2, price: 1500 }],
    trackingNumber: "TRK777888999",
  },
  {
    id: "ORD-007",
    date: "2024-02-15",
    total: 3800,
    status: "shipped",
    items: [{ name: "Natural Soap", quantity: 6, price: 3800 }],
    trackingNumber: "TRK123123123",
  },
  {
    id: "ORD-008",
    date: "2024-02-20",
    total: 2900,
    status: "cancelled",
    items: [{ name: "Organic Cow Milk", quantity: 3, price: 2900 }],
    trackingNumber: "TRK456456456",
  },
  {
    id: "ORD-009",
    date: "2024-02-25",
    total: 5200,
    status: "returned",
    items: [{ name: "Pure Ghee", quantity: 3, price: 5200 }],
    trackingNumber: "TRK789789789",
  },
  {
    id: "ORD-010",
    date: "2024-03-01",
    total: 1900,
    status: "confirmed",
    items: [{ name: "Natural Soap", quantity: 3, price: 1900 }],
    trackingNumber: "TRK321321321",
  },
  {
    id: "ORD-011",
    date: "2024-03-05",
    total: 4100,
    status: "shipped",
    items: [{ name: "Organic Cow Milk", quantity: 4, price: 4100 }],
    trackingNumber: "TRK654654654",
  },
  {
    id: "ORD-012",
    date: "2024-03-10",
    total: 3300,
    status: "delivered",
    items: [{ name: "Pure Ghee", quantity: 2, price: 3300 }],
    trackingNumber: "TRK987987987",
  },
];

const ORDERS_PER_PAGE = 10;

export function OrderHistory() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<
    (typeof mockOrders)[0] | null
  >(null);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [returnDialogOpen, setReturnDialogOpen] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState<string | null>(null);
  const [orderToReturn, setOrderToReturn] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const cardRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(orders.length / ORDERS_PER_PAGE);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
    const endIndex = startIndex + ORDERS_PER_PAGE;
    return orders.slice(startIndex, endIndex);
  }, [currentPage, orders]);

  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [currentPage]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500";
      case "shipped":
      case "outfordelivery":
        return "bg-blue-500";
      case "confirmed":
        return "bg-yellow-500";
      case "processing":
        return "bg-gray-500";

      // Final statuses
      case "cancelled":
        return "bg-red-500";
      case "returned":
        return "bg-orange-500";

      // Cancellation flow statuses
      case "cancellationrequested":
        return "bg-amber-400";
      case "cancellationpending":
        return "bg-amber-500";
      case "cancellationapproved":
        return "bg-yellow-500";
      case "cancellationrejected":
        return "bg-red-400";
      case "cancellationprocessing":
      case "refundinitiated":
        return "bg-blue-400";
      case "refundinprogress":
        return "bg-blue-500";
      case "refundcompleted":
        return "bg-green-400";

      // Return flow statuses
      case "returnrequested":
        return "bg-purple-400";
      case "returnpending":
        return "bg-purple-500";
      case "returnapproved":
        return "bg-purple-600";
      case "returnrejected":
        return "bg-red-400";
      case "pickupscheduled":
        return "bg-indigo-400";
      case "pickupattempted":
        return "bg-indigo-500";
      case "pickupcompleted":
        return "bg-indigo-600";
      case "intransittowarehouse":
        return "bg-blue-600";
      case "qcinprogress":
        return "bg-yellow-400";
      case "qcpassed":
        return "bg-green-400";
      case "qcfailed":
        return "bg-red-500";
      case "returncompleted":
        return "bg-green-500";
      case "returnclosed":
        return "bg-gray-600";

      default:
        return "bg-gray-500";
    }
  };

  const handleTrackOrder = (order: (typeof mockOrders)[0]) => {
    setSelectedOrder(order);
    setTrackingOpen(true);
  };

  const handleCancelOrder = (orderId: string) => {
    setOrderToCancel(orderId);
    setCancelDialogOpen(true);
  };

  const handleCancelConfirm = (
    orderId: string,
    reason: string,
    comments: string
  ) => {
    // Update order status to cancellation requested
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: "cancellationrequested" }
          : order
      )
    );
    // Update selected order if it's the one being cancelled
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: "cancellationrequested" });
    }

    // Close any open parent dialogs
    setTrackingOpen(false);
    setDetailOpen(false);

    toast.success("Cancellation Request Submitted", {
      description: `Your cancellation request for order ${orderId} has been sent to admin for review. You will be notified once processed.`,
    });

    console.log(`Cancellation request for order ${orderId}:`, {
      reason,
      comments,
    });
  };

  const handleReturnOrder = (orderId: string) => {
    setOrderToReturn(orderId);
    setReturnDialogOpen(true);
  };

  const handleReturnConfirm = (
    orderId: string,
    reason: string,
    issue: string,
    images: File[]
  ) => {
    // Update order status to return requested
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: "returnrequested" } : order
      )
    );
    // Update selected order if it's the one being returned
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: "returnrequested" });
    }

    // Close detail dialog
    setDetailOpen(false);

    toast.success("Return Request Submitted", {
      description: `Your return request for order ${orderId} has been sent to admin for review. You will be notified once approved.`,
    });

    console.log(`Return request for order ${orderId}:`, {
      reason,
      issue,
      imageCount: images.length,
    });
  };

  return (
    <div className="space-y-4">
      <Card ref={cardRef}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            {t("profile.orderHistory")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{t("profile.noOrders")}</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {paginatedOrders.map((order) => (
                  <TransactionCard
                    key={order.id}
                    id={order.id}
                    date={order.date}
                    total={order.total}
                    idLabel="Order ID"
                    dateLabel="Ordered"
                    detailsLabel="Product Details"
                    badge={{
                      label: t(`orderStatus.${order.status}`),
                      color: getStatusColor(order.status),
                    }}
                    items={order.items}
                    onClick={() => {
                      setSelectedOrder(order);
                      setDetailOpen(true);
                    }}
                    actions={
                      order.status === "cancelled" ||
                      order.status === "returned" ||
                      order.status === "returncompleted" ||
                      order.status === "returnclosed" ||
                      order.status === "cancellationrejected" ||
                      order.status === "returnrejected"
                        ? []
                        : [
                            {
                              label: t("profile.trackOrder"),
                              icon: <Eye className="h-4 w-4 mr-2" />,
                              onClick: () => handleTrackOrder(order),
                              variant: "outline" as const,
                            },
                          ]
                    }
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t">
                  <div className="text-sm text-muted-foreground">
                    Showing {(currentPage - 1) * ORDERS_PER_PAGE + 1} to{" "}
                    {Math.min(currentPage * ORDERS_PER_PAGE, orders.length)} of{" "}
                    {orders.length} orders
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(1, prev - 1))
                      }
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => (
                          <Button
                            key={page}
                            variant={
                              currentPage === page ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            className="w-9 h-9 p-0"
                          >
                            {page}
                          </Button>
                        )
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                      }
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {selectedOrder && (
        <>
          <OrderTrackingDialog
            open={trackingOpen}
            onOpenChange={setTrackingOpen}
            order={selectedOrder}
            onCancelOrder={handleCancelOrder}
          />
          <OrderDetailDialog
            open={detailOpen}
            onOpenChange={setDetailOpen}
            order={selectedOrder}
            getStatusColor={getStatusColor}
            onCancelOrder={handleCancelOrder}
            onReturnOrder={handleReturnOrder}
          />
        </>
      )}

      {/* Cancel Order Dialog */}
      {orderToCancel && (
        <CancelOrderDialog
          open={cancelDialogOpen}
          onOpenChange={setCancelDialogOpen}
          orderId={orderToCancel}
          onConfirm={handleCancelConfirm}
        />
      )}

      {/* Return Order Dialog */}
      {orderToReturn && (
        <ReturnOrderDialog
          open={returnDialogOpen}
          onOpenChange={setReturnDialogOpen}
          orderId={orderToReturn}
          onConfirm={handleReturnConfirm}
        />
      )}
    </div>
  );
}
