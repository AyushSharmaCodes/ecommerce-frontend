import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/Tag";
import { Plus, Search, Edit, Trash2, Package, Download } from "lucide-react";
import { ProductDialog } from "@/components/admin/ProductDialog";
import { DeleteConfirmDialog } from "@/components/admin/DeleteConfirmDialog";
import { toast } from "@/hooks/use-toast";
import { downloadCSV, flattenObject } from "@/lib/exportUtils";
import type { Product } from "@/types";

export default function ProductsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products", searchQuery],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { productStorage } = await import("@/lib/localStorage");
      const allProducts = productStorage.getAll();
      return allProducts.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    },
  });

  const productMutation = useMutation({
    mutationFn: async (product: Partial<Product>) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { productStorage } = await import("@/lib/localStorage");

      if (product.id) {
        return productStorage.update(product.id, product);
      } else {
        return productStorage.create(
          product as Omit<Product, "id" | "createdAt">
        );
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      toast({
        title: "Success",
        description: selectedProduct
          ? "Product updated successfully"
          : "Product created successfully",
      });
      setProductDialogOpen(false);
      setSelectedProduct(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { productStorage } = await import("@/lib/localStorage");
      productStorage.delete(id);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      toast({
        title: "Success",
        description: "Product deleted successfully",
      });
      setDeleteDialogOpen(false);
      setSelectedProduct(null);
    },
  });

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setProductDialogOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setProductDialogOpen(true);
  };

  const handleDelete = (product: Product) => {
    setSelectedProduct(product);
    setDeleteDialogOpen(true);
  };

  const handleExport = () => {
    if (products.length === 0) {
      toast({
        title: "No data to export",
        description: "There are no products to export.",
        variant: "destructive",
      });
      return;
    }

    const exportData = products.map((product) =>
      flattenObject({
        id: product.id,
        title: product.title,
        description: product.description,
        price: product.price,
        category: product.category,
        inventory: product.inventory || 0,
        rating: product.rating || 0,
        isNew: product.isNew ? "Yes" : "No",
        createdAt: product.createdAt,
        tags: product.tags?.join(", ") || "",
      })
    );

    downloadCSV(exportData, "products");
    toast({
      title: "Export successful",
      description: "Products data has been downloaded.",
    });
  };

  const handleSaveProduct = (product: Partial<Product>) => {
    productMutation.mutate(product);
  };

  const handleConfirmDelete = () => {
    if (selectedProduct) {
      deleteMutation.mutate(selectedProduct.id);
    }
  };

  const getStockStatus = (inventory?: number) => {
    if (!inventory || inventory === 0)
      return { label: "Sold Out", variant: "destructive" as const };
    if (inventory < 15)
      return {
        label: "Critical - Only " + inventory + " left",
        variant: "destructive" as const,
      };
    if (inventory < 50)
      return {
        label: "Low Stock - " + inventory + " units",
        variant: "secondary" as const,
      };
    return { label: "In Stock", variant: "default" as const };
  };

  const lowStockProducts = products.filter((p) => (p.inventory || 0) < 15);
  const runningLowProducts = products.filter(
    (p) => (p.inventory || 0) >= 15 && (p.inventory || 0) < 50
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          Products Management
        </h2>
        <p className="text-muted-foreground">
          Manage your product catalog, inventory, and pricing
        </p>
      </div>

      {/* Low Stock Alert */}
      {(lowStockProducts.length > 0 || runningLowProducts.length > 0) && (
        <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="text-amber-600 dark:text-amber-400">⚠️</div>
              <div className="flex-1">
                <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">
                  Low Stock Alert
                </h3>
                {lowStockProducts.length > 0 && (
                  <p className="text-sm text-amber-800 dark:text-amber-200 mb-1">
                    <strong>
                      {lowStockProducts.length} product
                      {lowStockProducts.length > 1 ? "s" : ""}
                    </strong>{" "}
                    critically low (below 15 units)
                  </p>
                )}
                {runningLowProducts.length > 0 && (
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    <strong>
                      {runningLowProducts.length} product
                      {runningLowProducts.length > 1 ? "s" : ""}
                    </strong>{" "}
                    running low (below 50 units)
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              All Products ({products.length})
            </CardTitle>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={handleAddProduct}>
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-12">Loading...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No products found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>MRP Price</TableHead>
                    <TableHead>Selling Price</TableHead>
                    <TableHead>Inventory</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => {
                    const stockStatus = getStockStatus(product.inventory);
                    return (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={product.images[0]}
                              alt={product.title}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div>
                              <p className="font-medium">{product.title}</p>
                              <p className="text-sm text-muted-foreground truncate max-w-xs">
                                {product.description}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {product.mrp ? `₹${product.mrp}` : "-"}
                        </TableCell>
                        <TableCell className="font-semibold">
                          ₹{product.price}
                        </TableCell>
                        <TableCell>{product.inventory ?? 0} units</TableCell>
                        <TableCell>
                          <Badge variant={stockStatus.variant}>
                            {stockStatus.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditProduct(product)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(product)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <ProductDialog
        open={productDialogOpen}
        onOpenChange={setProductDialogOpen}
        product={selectedProduct}
        onSave={handleSaveProduct}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Product"
        description={`Are you sure you want to delete "${selectedProduct?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
