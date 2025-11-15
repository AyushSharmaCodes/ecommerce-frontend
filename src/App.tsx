import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n/config";
import { MainLayout } from "@/components/layout/MainLayout";
import { ScrollToTop } from "@/components/ScrollToTop";
import { CookieConsent } from "@/components/CookieConsent";
import Index from "./pages/Index";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSummary from "./pages/OrderSummary";
import Profile from "./pages/Profile";
import Gallery from "./pages/Gallery";
import Donate from "./pages/Donate";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import EventRegistration from "./pages/EventRegistration";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Refund from "./pages/Refund";
import FAQ from "./pages/FAQ";
import NotFound from "./pages/NotFound";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import ProductsManagement from "./pages/admin/ProductsManagement";
import AllCategoriesManagement from "./pages/admin/AllCategoriesManagement";
import OrdersManagement from "./pages/admin/OrdersManagementNew";
import EventsManagement from "./pages/admin/EventsManagement";
import BlogsManagement from "./pages/admin/BlogsManagement";
import GalleryManagement from "./pages/admin/GalleryManagement";
import UsersManagement from "./pages/admin/UsersManagement";
import ContactManagement from "./pages/admin/ContactManagement";
import FlaggedCommentsManagement from "./pages/admin/FlaggedCommentsManagement";
import FAQsManagement from "./pages/admin/FAQsManagement";
import AboutUsManagement from "./pages/admin/AboutUsManagement";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nextProvider i18n={i18n}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <CookieConsent />
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:productId" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-summary" element={<OrderSummary />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/events" element={<Events />} />
              <Route path="/event/:eventId" element={<EventDetail />} />
              <Route
                path="/event/register/:eventId"
                element={<EventRegistration />}
              />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:postId" element={<BlogPost />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/refund" element={<Refund />} />
              <Route path="/faq" element={<FAQ />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="products" element={<ProductsManagement />} />
              <Route path="categories" element={<AllCategoriesManagement />} />
              <Route path="orders" element={<OrdersManagement />} />
              <Route path="events" element={<EventsManagement />} />
              <Route path="blogs" element={<BlogsManagement />} />
              <Route path="gallery" element={<GalleryManagement />} />
              <Route path="users" element={<UsersManagement />} />
              <Route
                path="flagged-comments"
                element={<FlaggedCommentsManagement />}
              />
              <Route path="faqs" element={<FAQsManagement />} />
              <Route
                path="contact-management"
                element={<ContactManagement />}
              />
              <Route path="about-us" element={<AboutUsManagement />} />
            </Route>

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </I18nextProvider>
  </QueryClientProvider>
);

export default App;
