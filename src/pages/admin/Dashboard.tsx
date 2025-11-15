import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Calendar, FileText, ShoppingCart, Users, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const { data: stats } = useQuery({
    queryKey: ['admin-dashboard-stats'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { productStorage, eventStorage, blogStorage, orderStorage, userStorage } = await import('@/lib/localStorage');
      
      const products = productStorage.getAll();
      const events = eventStorage.getAll();
      const blogs = blogStorage.getAll();
      const orders = orderStorage.getAll();
      const users = userStorage.getAll();
      
      const productsByCategory = products.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
      
      return {
        productCategories: Object.entries(productsByCategory).map(([category, count]) => ({
          category,
          count,
          trend: '+' + Math.floor(Math.random() * 15) + '%',
        })),
        totalProducts: products.length,
        activeEvents: events.length,
        blogPosts: blogs.length,
        totalOrders: orders.length,
        totalCustomers: users.length,
        revenue: totalRevenue,
      };
    },
  });

  const dashboardStats = [
    {
      title: 'Active Events',
      value: stats?.activeEvents?.toString() || '0',
      icon: Calendar,
      trend: '+' + (stats?.activeEvents || 0),
      trendUp: true,
    },
    {
      title: 'Blog Posts',
      value: stats?.blogPosts?.toString() || '0',
      icon: FileText,
      trend: '+' + (stats?.blogPosts || 0),
      trendUp: true,
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders?.toString() || '0',
      icon: ShoppingCart,
      trend: '+' + (stats?.totalOrders || 0),
      trendUp: true,
    },
    {
      title: 'Total Customers',
      value: stats?.totalCustomers?.toString() || '0',
      icon: Users,
      trend: '+' + (stats?.totalCustomers || 0),
      trendUp: true,
    },
    {
      title: 'Revenue',
      value: '₹' + (stats?.revenue?.toLocaleString() || '0'),
      icon: TrendingUp,
      trend: '₹' + (stats?.revenue?.toLocaleString() || '0'),
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Overview of your cow welfare platform</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products by Category</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {stats?.productCategories && stats.productCategories.length > 0 ? (
              <div className="space-y-3">
                {stats.productCategories.map((cat) => (
                  <div key={cat.category} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{cat.category}</p>
                      <p className="text-xs text-muted-foreground">{cat.count} products</p>
                    </div>
                    <p className="text-xs text-green-600">{cat.trend}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No products yet</p>
            )}
          </CardContent>
        </Card>

        {dashboardStats.slice(1).map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Order #{1000 + i}</p>
                    <p className="text-sm text-muted-foreground">Customer Name {i}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹2,500</p>
                    <p className="text-sm text-muted-foreground">Pending</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Event Title {i}</p>
                    <p className="text-sm text-muted-foreground">Date: 2024-0{i}-15</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">25 Registered</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
