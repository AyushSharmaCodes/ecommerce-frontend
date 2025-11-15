import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Plus, ArrowLeft, Package, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";
import { Address } from "@/types";
import { AddressDialog } from "@/components/profile/AddressDialog";

const DELIVERY_THRESHOLD = 2000;
const DELIVERY_CHARGE = 50;

const Checkout = () => {
  const navigate = useNavigate();
  const { items } = useCartStore();
  const { user, isAuthenticated, updateUser } = useAuthStore();
  const [shippingAddressId, setShippingAddressId] = useState<string>("");
  const [billingAddressId, setBillingAddressId] = useState<string>("");
  const [useSameAddress, setUseSameAddress] = useState(true);
  const [showAddressDialog, setShowAddressDialog] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("Please login or register to continue", {
        description: "You need to be logged in to checkout.",
      });
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const addresses = user?.addresses || [];

  // Set default address on mount
  if (!shippingAddressId && addresses.length > 0) {
    const defaultAddress = addresses.find((addr) => addr.isDefault);
    if (defaultAddress && !shippingAddressId) {
      setShippingAddressId(defaultAddress.id);
      setBillingAddressId(defaultAddress.id);
    }
  }

  // Open dialog for new address
  const handleAddNewAddress = () => {
    setEditingAddress(null);
    setShowAddressDialog(true);
  };

  // Open dialog for editing address
  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setShowAddressDialog(true);
  };

  // Save address (add or update)
  const handleSaveAddress = (address: Address) => {
    if (!user) return;

    if (editingAddress) {
      // Update existing address
      const updatedAddresses = user.addresses.map((addr) =>
        addr.id === address.id ? address : addr
      );
      updateUser({ addresses: updatedAddresses });
      toast.success("Address updated successfully");
    } else {
      // Add new address
      const newAddress = {
        ...address,
        id: Math.random().toString(36).substr(2, 9),
      };
      updateUser({ addresses: [...(user.addresses || []), newAddress] });
      setShippingAddressId(newAddress.id);
      toast.success("Address added successfully");
    }

    setShowAddressDialog(false);
    setEditingAddress(null);
  };

  // Calculate pricing
  const getTotalMRP = () => {
    return items.reduce((total, item) => {
      const itemMrp = item.product.mrp || item.product.price;
      return total + itemMrp * item.quantity;
    }, 0);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  };

  const getTotalDiscount = () => {
    return getTotalMRP() - getTotalPrice();
  };

  const getDeliveryCharges = () => {
    const totalPrice = getTotalPrice();
    return totalPrice < DELIVERY_THRESHOLD ? DELIVERY_CHARGE : 0;
  };

  const getOrderTotal = () => {
    return getTotalPrice() + getDeliveryCharges();
  };

  const handleContinueToPayment = () => {
    if (!user?.email || user.email.trim() === "") {
      toast.error("Email Required", {
        description:
          "Please add your email address in profile settings before making a purchase.",
      });
      return;
    }
    if (!shippingAddressId) {
      toast.error("Please select a shipping address");
      return;
    }
    if (!useSameAddress && !billingAddressId) {
      toast.error("Please select a billing address");
      return;
    }
    navigate("/order-summary", {
      state: {
        shippingAddressId,
        billingAddressId: useSameAddress ? shippingAddressId : billingAddressId,
        orderDetails: {
          items,
          totalMRP: getTotalMRP(),
          totalPrice: getTotalPrice(),
          discount: getTotalDiscount(),
          deliveryCharges: getDeliveryCharges(),
          orderTotal: getOrderTotal(),
        },
      },
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Package className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">
            Add items to your cart before checking out
          </p>
          <Button onClick={() => navigate("/shop")}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate("/cart")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Cart
        </Button>

        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Address Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={shippingAddressId}
                  onValueChange={setShippingAddressId}
                  className="space-y-4"
                >
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`relative flex items-start space-x-3 p-4 border-2 rounded-lg transition-all ${
                        shippingAddressId === address.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem
                        value={address.id}
                        id={`shipping-${address.id}`}
                        className="mt-1 cursor-pointer"
                        onClick={() => setShippingAddressId(address.id)}
                      />
                      <Label
                        htmlFor={`shipping-${address.id}`}
                        className="flex-1 cursor-pointer"
                        onClick={() => setShippingAddressId(address.id)}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-base">
                                  {address.name}
                                </span>
                                {address.isDefault && (
                                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                                    Default
                                  </span>
                                )}
                                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded capitalize">
                                  {address.addressType}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {address.phone}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditAddress(address);
                              }}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-sm text-foreground">
                            {address.addressLine}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {address.locality}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {address.city}, {address.state} - {address.pincode}
                          </p>
                          {address.landmark && (
                            <p className="text-sm text-muted-foreground">
                              Landmark: {address.landmark}
                            </p>
                          )}
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={handleAddNewAddress}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Address
                </Button>
              </CardContent>
            </Card>

            {/* Billing Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Billing Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="sameAsShipping"
                      checked={useSameAddress}
                      onChange={(e) => {
                        setUseSameAddress(e.target.checked);
                        if (e.target.checked) {
                          setBillingAddressId(shippingAddressId);
                        }
                      }}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label
                      htmlFor="sameAsShipping"
                      className="text-sm font-normal cursor-pointer"
                    >
                      Same as shipping address
                    </Label>
                  </div>

                  {!useSameAddress && (
                    <>
                      <RadioGroup
                        value={billingAddressId}
                        onValueChange={setBillingAddressId}
                        className="space-y-4"
                      >
                        {addresses.map((address) => (
                          <div
                            key={address.id}
                            className={`relative flex items-start space-x-3 p-4 border-2 rounded-lg transition-all ${
                              billingAddressId === address.id
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <RadioGroupItem
                              value={address.id}
                              id={`billing-${address.id}`}
                              className="mt-1 cursor-pointer"
                              onClick={() => setBillingAddressId(address.id)}
                            />
                            <Label
                              htmlFor={`billing-${address.id}`}
                              className="flex-1 cursor-pointer"
                              onClick={() => setBillingAddressId(address.id)}
                            >
                              <div className="space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-semibold text-base">
                                        {address.name}
                                      </span>
                                      {address.isDefault && (
                                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                                          Default
                                        </span>
                                      )}
                                      <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded capitalize">
                                        {address.addressType}
                                      </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                      {address.phone}
                                    </p>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEditAddress(address);
                                    }}
                                  >
                                    <Edit2 className="h-4 w-4" />
                                  </Button>
                                </div>
                                <p className="text-sm text-foreground">
                                  {address.addressLine}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {address.locality}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {address.city}, {address.state} -{" "}
                                  {address.pincode}
                                </p>
                                {address.landmark && (
                                  <p className="text-sm text-muted-foreground">
                                    Landmark: {address.landmark}
                                  </p>
                                )}
                              </div>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>

                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handleAddNewAddress}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add New Address
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Order Items Summary */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Order Items ({items.length}{" "}
                  {items.length === 1 ? "item" : "items"})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm line-clamp-1">
                        {item.product.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-medium text-primary mt-1">
                        ₹{item.product.price * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right: Price Details */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Price Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items Price</span>
                  <span className="font-medium">₹{getTotalMRP()}</span>
                </div>

                {getTotalDiscount() > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Discount Price
                    </span>
                    <span className="font-medium text-green-600">
                      −₹{getTotalDiscount()}
                    </span>
                  </div>
                )}

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Delivery Charges
                  </span>
                  <span className="font-medium">
                    {getDeliveryCharges() === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      `₹${getDeliveryCharges()}`
                    )}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-bold">Order Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ₹{getOrderTotal()}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleContinueToPayment}
                  disabled={
                    !shippingAddressId || (!useSameAddress && !billingAddressId)
                  }
                >
                  Continue to Payment
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>

      {/* Address Dialog */}
      <AddressDialog
        open={showAddressDialog}
        onOpenChange={setShowAddressDialog}
        address={editingAddress}
        onSave={handleSaveAddress}
      />
    </div>
  );
};

export default Checkout;
