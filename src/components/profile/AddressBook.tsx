import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Plus, Edit, Trash2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { AddressDialog } from "./AddressDialog";
import type { Address } from "@/types";

export function AddressBook() {
  const { t } = useTranslation();
  const { user, updateUser } = useAuthStore();
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const handleAddAddress = () => {
    setEditingAddress(null);
    setAddressDialogOpen(true);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setAddressDialogOpen(true);
  };

  const handleDeleteAddress = (addressId: string) => {
    if (user?.addresses) {
      const updatedAddresses = user.addresses.filter(
        (addr) => addr.id !== addressId
      );
      updateUser({ addresses: updatedAddresses });
    }
  };

  const handleSaveAddress = (address: Address) => {
    if (!user) return;

    if (editingAddress) {
      // Update existing address
      const updatedAddresses = user.addresses.map((addr) =>
        addr.id === address.id ? address : addr
      );
      updateUser({ addresses: updatedAddresses });
    } else {
      // Add new address
      const newAddress = {
        ...address,
        id: Math.random().toString(36).substr(2, 9),
      };
      updateUser({ addresses: [...(user.addresses || []), newAddress] });
    }
  };

  const handleSetDefault = (addressId: string) => {
    if (user?.addresses) {
      const updatedAddresses = user.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === addressId,
      }));
      updateUser({ addresses: updatedAddresses });
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Manage Address
            </CardTitle>
            <Button onClick={handleAddAddress}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Address
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!user?.addresses || user.addresses.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No addresses saved yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {user.addresses.map((address) => (
                <div
                  key={address.id}
                  className="border rounded-lg p-4 space-y-3 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {address.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {address.phone}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {address.isDefault && (
                          <Badge variant="default">Default</Badge>
                        )}
                        <Badge variant="secondary" className="capitalize">
                          {address.addressType}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditAddress(address)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteAddress(address.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{address.addressLine}</p>
                    <p>{address.locality}</p>
                    <p>
                      {address.city}, {address.state} - {address.pincode}
                    </p>
                    {address.landmark && <p>Landmark: {address.landmark}</p>}
                    {address.alternatePhone && (
                      <p>Alternate Phone: {address.alternatePhone}</p>
                    )}
                  </div>
                  {!address.isDefault && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSetDefault(address.id)}
                      className="w-full"
                    >
                      Set as Default
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AddressDialog
        open={addressDialogOpen}
        onOpenChange={setAddressDialogOpen}
        address={editingAddress}
        onSave={handleSaveAddress}
      />
    </div>
  );
}
