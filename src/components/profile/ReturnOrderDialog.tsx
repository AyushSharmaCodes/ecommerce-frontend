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
import { Input } from "@/components/ui/input";
import { RotateCcw, Upload, X } from "lucide-react";

interface ReturnOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  onConfirm: (
    orderId: string,
    reason: string,
    issue: string,
    images: File[]
  ) => void;
}

const RETURN_REASONS = [
  "Product damaged or defective",
  "Wrong item received",
  "Product not as described",
  "Quality issues",
  "Size/fit issues",
  "Changed my mind",
  "Other",
];

export function ReturnOrderDialog({
  open,
  onOpenChange,
  orderId,
  onConfirm,
}: ReturnOrderDialogProps) {
  const [selectedReason, setSelectedReason] = useState("");
  const [issue, setIssue] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      // Limit to 5 images
      const totalImages = images.length + newFiles.length;
      if (totalImages > 5) {
        alert("You can upload a maximum of 5 images");
        return;
      }
      setImages([...images, ...newFiles]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!selectedReason) {
      alert("Please select a reason for return");
      return;
    }

    if (!issue.trim()) {
      alert("Please describe the issue with the product");
      return;
    }

    if (
      (selectedReason === "Product damaged or defective" ||
        selectedReason === "Wrong item received" ||
        selectedReason === "Product not as described" ||
        selectedReason === "Quality issues") &&
      images.length === 0
    ) {
      alert("Please upload at least one image for this return reason");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      onConfirm(orderId, selectedReason, issue, images);
      setIsSubmitting(false);
      // Reset form
      setSelectedReason("");
      setIssue("");
      setImages([]);
      onOpenChange(false);
    }, 1000);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setSelectedReason("");
      setIssue("");
      setImages([]);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-orange-500" />
            Return Order
          </DialogTitle>
          <DialogDescription>
            Order ID: <span className="font-semibold">{orderId}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Information Alert */}
          <div className="bg-muted p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground">
              Your return request will be sent to our admin team for review.
              Once approved, we'll arrange a pickup. Refunds are processed
              within 5-7 business days after the product is received.
            </p>
          </div>

          {/* Reason Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Reason for Return <span className="text-destructive">*</span>
            </Label>
            <RadioGroup
              value={selectedReason}
              onValueChange={setSelectedReason}
            >
              {RETURN_REASONS.map((reason) => (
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

          {/* Issue Description */}
          <div className="space-y-3">
            <Label htmlFor="issue" className="text-base font-semibold">
              Describe the Issue <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="issue"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              placeholder="Please provide detailed information about the issue with the product..."
              rows={4}
              disabled={isSubmitting}
            />
            <p className="text-xs text-muted-foreground">
              Minimum 10 characters required
            </p>
          </div>

          {/* Image Upload */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Upload Product Images{" "}
              {(selectedReason === "Product damaged or defective" ||
                selectedReason === "Wrong item received" ||
                selectedReason === "Product not as described" ||
                selectedReason === "Quality issues") && (
                <span className="text-destructive">*</span>
              )}
            </Label>
            <p className="text-sm text-muted-foreground">
              Upload clear images showing the issue (Max 5 images, up to 5MB
              each)
            </p>

            {/* Upload Button */}
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => document.getElementById("image-upload")?.click()}
                disabled={isSubmitting || images.length >= 5}
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Images
              </Button>
              <span className="text-sm text-muted-foreground">
                {images.length}/5 images uploaded
              </span>
            </div>
            <Input
              id="image-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
              disabled={isSubmitting}
            />

            {/* Image Previews */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square rounded-lg border overflow-hidden">
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeImage(index)}
                      disabled={isSubmitting}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                    <p className="text-xs text-center mt-1 truncate">
                      {image.name}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            disabled={
              isSubmitting || !selectedReason || issue.trim().length < 10
            }
          >
            {isSubmitting ? "Submitting..." : "Submit Return Request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
