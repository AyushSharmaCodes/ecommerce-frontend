import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Save, X, QrCode, Building2 } from "lucide-react";
import { BankDetails } from "@/types/contact";
import { toast } from "sonner";

interface BankDetailsSectionProps {
  bankDetails: BankDetails[];
  onUpdate: (bankDetails: BankDetails[]) => void;
}

export function BankDetailsSection({
  bankDetails,
  onUpdate,
}: BankDetailsSectionProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<BankDetails>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [newDetails, setNewDetails] = useState<Partial<BankDetails>>({
    type: "general",
  });

  const handleAdd = () => {
    if (
      !newDetails.accountName ||
      !newDetails.accountNumber ||
      !newDetails.ifscCode ||
      !newDetails.bankName
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    const details: BankDetails = {
      id: Date.now().toString(),
      accountName: newDetails.accountName!,
      accountNumber: newDetails.accountNumber!,
      ifscCode: newDetails.ifscCode!,
      bankName: newDetails.bankName!,
      branchName: newDetails.branchName || "",
      upiId: newDetails.upiId || "",
      type: newDetails.type as "general" | "donation",
    };

    onUpdate([...bankDetails, details]);
    setNewDetails({ type: "general" });
    setIsAdding(false);
    toast.success("Bank details added");
  };

  const handleUpdate = (id: string) => {
    if (
      !editData.accountName ||
      !editData.accountNumber ||
      !editData.ifscCode ||
      !editData.bankName
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    const updated = bankDetails.map((detail) =>
      detail.id === id ? { ...detail, ...editData } : detail
    );
    onUpdate(updated);
    setEditingId(null);
    setEditData({});
    toast.success("Bank details updated");
  };

  const handleDelete = (id: string) => {
    onUpdate(bankDetails.filter((detail) => detail.id !== id));
    toast.success("Bank details removed");
  };

  const startEdit = (detail: BankDetails) => {
    setEditingId(detail.id);
    setEditData(detail);
  };

  const generateQRData = (detail: BankDetails) => {
    if (detail.upiId) {
      return `upi://pay?pa=${detail.upiId}&pn=${encodeURIComponent(
        detail.accountName
      )}`;
    }
    return `Account: ${detail.accountNumber}, IFSC: ${detail.ifscCode}`;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Bank Details & QR Codes
          </CardTitle>
          <Button onClick={() => setIsAdding(true)} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Bank Account
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAdding && (
          <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
            <h4 className="font-semibold">Add New Bank Details</h4>

            <div className="space-y-2">
              <Label>
                Account Type <span className="text-destructive">*</span>
              </Label>
              <Select
                value={newDetails.type}
                onValueChange={(value) =>
                  setNewDetails({
                    ...newDetails,
                    type: value as "general" | "donation",
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General (Footer)</SelectItem>
                  <SelectItem value="donation">Donation (Anonymous)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                {newDetails.type === "general"
                  ? "Will be displayed in footer with QR code"
                  : "Will be used for anonymous donations with separate QR code"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  Account Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={newDetails.accountName}
                  onChange={(e) =>
                    setNewDetails({
                      ...newDetails,
                      accountName: e.target.value,
                    })
                  }
                  placeholder="Account holder name"
                />
              </div>
              <div className="space-y-2">
                <Label>
                  Account Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={newDetails.accountNumber}
                  onChange={(e) =>
                    setNewDetails({
                      ...newDetails,
                      accountNumber: e.target.value,
                    })
                  }
                  placeholder="1234567890"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  IFSC Code <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={newDetails.ifscCode}
                  onChange={(e) =>
                    setNewDetails({ ...newDetails, ifscCode: e.target.value })
                  }
                  placeholder="BANK0001234"
                />
              </div>
              <div className="space-y-2">
                <Label>
                  Bank Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={newDetails.bankName}
                  onChange={(e) =>
                    setNewDetails({ ...newDetails, bankName: e.target.value })
                  }
                  placeholder="Bank name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Branch Name (Optional)</Label>
                <Input
                  value={newDetails.branchName}
                  onChange={(e) =>
                    setNewDetails({ ...newDetails, branchName: e.target.value })
                  }
                  placeholder="Branch name"
                />
              </div>
              <div className="space-y-2">
                <Label>UPI ID (Optional)</Label>
                <Input
                  value={newDetails.upiId}
                  onChange={(e) =>
                    setNewDetails({ ...newDetails, upiId: e.target.value })
                  }
                  placeholder="example@upi"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleAdd} size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsAdding(false);
                  setNewDetails({ type: "general" });
                }}
                size="sm"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        )}

        {bankDetails.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No bank details added yet. Click "Add Bank Account" to get started.
          </p>
        ) : (
          <div className="space-y-4">
            {bankDetails.map((detail) => (
              <div
                key={detail.id}
                className="border rounded-lg p-4 space-y-4 bg-card"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <QrCode className="h-8 w-8 text-primary" />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{detail.accountName}</p>
                        <span
                          className={`text-xs px-2 py-0.5 rounded ${
                            detail.type === "donation"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {detail.type === "donation" ? "Donation" : "General"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {detail.bankName}
                        {detail.branchName && ` - ${detail.branchName}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {editingId !== detail.id && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(detail)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(detail.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {editingId === detail.id ? (
                  <div className="space-y-4 pt-2 border-t">
                    <div className="space-y-2">
                      <Label>Account Type</Label>
                      <Select
                        value={editData.type}
                        onValueChange={(value) =>
                          setEditData({
                            ...editData,
                            type: value as "general" | "donation",
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">
                            General (Footer)
                          </SelectItem>
                          <SelectItem value="donation">
                            Donation (Anonymous)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Account Name</Label>
                        <Input
                          value={editData.accountName}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              accountName: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Account Number</Label>
                        <Input
                          value={editData.accountNumber}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              accountNumber: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>IFSC Code</Label>
                        <Input
                          value={editData.ifscCode}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              ifscCode: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Bank Name</Label>
                        <Input
                          value={editData.bankName}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              bankName: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Branch Name</Label>
                        <Input
                          value={editData.branchName}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              branchName: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>UPI ID</Label>
                        <Input
                          value={editData.upiId}
                          onChange={(e) =>
                            setEditData({ ...editData, upiId: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdate(detail.id)} size="sm">
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setEditingId(null);
                          setEditData({});
                        }}
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Account Number</p>
                      <p className="font-mono">{detail.accountNumber}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">IFSC Code</p>
                      <p className="font-mono">{detail.ifscCode}</p>
                    </div>
                    {detail.upiId && (
                      <div>
                        <p className="text-muted-foreground">UPI ID</p>
                        <p className="font-mono">{detail.upiId}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-muted-foreground">QR Code Data</p>
                      <p className="text-xs font-mono break-all">
                        {generateQRData(detail)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
