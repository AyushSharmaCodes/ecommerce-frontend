import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AlertCircle } from "lucide-react";

interface CancelOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  onConfirm: (orderId: string, reason: string, comments: string) => void;
}

const CANCEL_REASONS = [
  "Found a better price elsewhere",
  "Ordered by mistake",
  "Changed my mind",
  "Delivery time is too long",
  "Need to change shipping address",
  "Payment issues",
  "Other",
];

export function CancelOrderDialog({
  open,
  onOpenChange,
  orderId,
  onConfirm,
}: CancelOrderDialogProps) {
  const [selectedReason, setSelectedReason] = useState("");
  const [comments, setComments] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!selectedReason) {
      alert("Please select a reason for cancellation");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      onConfirm(orderId, selectedReason, comments);
      setIsSubmitting(false);
      // Reset form
      setSelectedReason("");
      setComments("");
      onOpenChange(false);
    }, 1000);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setSelectedReason("");
      setComments("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-destructive" />
            Cancel Order
          </DialogTitle>
          <DialogDescription>
            Order ID: <span className="font-semibold">{orderId}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Information Alert */}
          <div className="bg-muted p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">
              Your cancellation request will be sent to our admin team for
              review. You will be notified once the request is processed.
              Refunds typically take 5-7 business days to process.
            </p>
          </div>

          {/* Reason Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Reason for Cancellation{" "}
              <span className="text-destructive">*</span>
            </Label>
            <RadioGroup
              value={selectedReason}
              onValueChange={setSelectedReason}
            >
              {CANCEL_REASONS.map((reason) => (
                <div key={reason} className="flex items-center space-x-2">
                  <RadioGroupItem value={reason} id={reason} />
                  <Label
                    htmlFor={reason}
                    className="font-normal cursor-pointer"
                  >
                    {reason}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Additional Comments */}
          <div className="space-y-3">
            <Label htmlFor="comments" className="text-base font-semibold">
              Additional Comments (Optional)
            </Label>
            <Textarea
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Please provide any additional details about your cancellation..."
              rows={4}
              disabled={isSubmitting}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Keep Order
          </Button>
          <Button
            variant="destructive"
            onClick={handleSubmit}
            disabled={isSubmitting || !selectedReason}
          >
            {isSubmitting ? "Submitting..." : "Confirm Cancellation"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
