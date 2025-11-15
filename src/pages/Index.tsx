import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { ProductQuickView } from "@/components/ProductQuickView";
import { EventCard } from "@/components/EventCard";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockApi } from "@/lib/mockData";
import { Product, Testimonial } from "@/types";
import {
  Milk,
  Leaf,
  Recycle,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Index = () => {
  const { t } = useTranslation();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const { data: productsData } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: () => mockApi.getProducts({ sort: "newest" }),
  });

  const { data: eventsData } = useQuery({
    queryKey: ["events", "upcoming"],
    queryFn: () => mockApi.getEvents("upcoming"),
  });

  const { data: blogsData } = useQuery({
    queryKey: ["blogs"],
    queryFn: mockApi.getBlogs,
  });

  const { data: testimonialsData } = useQuery({
    queryKey: ["testimonials"],
    queryFn: mockApi.getTestimonials,
  });

  const featuredProducts = productsData?.data.slice(0, 8) || [];
  const upcomingEvents = eventsData?.data.slice(0, 8) || [];
  const latestBlogs = blogsData?.data.slice(0, 3) || [];
  const testimonials = testimonialsData?.data || [];

  const productsScrollRef = useRef<HTMLDivElement>(null);
  const eventsScrollRef = useRef<HTMLDivElement>(null);
  const testimonialsScrollRef = useRef<HTMLDivElement>(null);

  const scroll = (
    ref: React.RefObject<HTMLDivElement>,
    direction: "left" | "right"
  ) => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = (ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) return;

    const container = ref.current;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const scrollLeft = container.scrollLeft;

    // When scrolled to the end, reset to beginning
    if (scrollLeft + clientWidth >= scrollWidth - 10) {
      container.scrollLeft = 0;
    }
    // When scrolled to the beginning (backward), jump to end
    else if (scrollLeft <= 10) {
      container.scrollLeft = (scrollWidth - clientWidth) / 2;
    }
  };

  const benefits = [
    {
      icon: Milk,
      title: "Pure Dairy Products",
      description: "Fresh milk, ghee, and dairy products rich in nutrients",
    },
    {
      icon: Leaf,
      title: "Organic & Natural",
      description: "Chemical-free, traditional farming methods",
    },
    {
      icon: Recycle,
      title: "Eco-Friendly",
      description: "Sustainable farming with natural fertilizers",
    },
    {
      icon: Heart,
      title: "Cultural Heritage",
      description: "Preserving ancient wisdom and traditions",
    },
  ];

  return (
    <div className="min-h-screen">
      <ProductQuickView
        product={quickViewProduct}
        open={quickViewProduct !== null}
        onOpenChange={(open) => !open && setQuickViewProduct(null)}
      />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {t("products.title")}
              </h2>
              <p className="text-muted-foreground">
                Discover our range of pure, organic cow products
              </p>
            </div>
            <Link to="/shop">
              <Button variant="outline">{t("products.viewAll")}</Button>
            </Link>
          </div>

          <div className="relative">
            {featuredProducts.length > 1 && (
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full shadow-lg bg-background"
                onClick={() => scroll(productsScrollRef, "left")}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
            <div
              ref={productsScrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              onScroll={() => handleScroll(productsScrollRef)}
            >
              {featuredProducts.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-[320px]">
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </div>
              ))}
              {/* Duplicate for infinite scroll */}
              {featuredProducts.map((product) => (
                <div
                  key={`${product.id}-dup`}
                  className="flex-shrink-0 w-[320px]"
                >
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </div>
              ))}
            </div>
            {featuredProducts.length > 1 && (
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full shadow-lg bg-background"
                onClick={() => scroll(productsScrollRef, "right")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {t("events.title")}
              </h2>
              <p className="text-muted-foreground">
                Join us in our community events and programs
              </p>
            </div>
            <Link to="/events">
              <Button variant="outline">{t("events.viewAll")}</Button>
            </Link>
          </div>

          <div className="relative">
            {upcomingEvents.length > 1 && (
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full shadow-lg bg-background"
                onClick={() => scroll(eventsScrollRef, "left")}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
            <div
              ref={eventsScrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              onScroll={() => handleScroll(eventsScrollRef)}
            >
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex-shrink-0 w-[420px]">
                  <EventCard event={event} />
                </div>
              ))}
              {/* Duplicate for infinite scroll */}
              {upcomingEvents.map((event) => (
                <div
                  key={`${event.id}-dup`}
                  className="flex-shrink-0 w-[420px]"
                >
                  <EventCard event={event} />
                </div>
              ))}
            </div>
            {upcomingEvents.length > 1 && (
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full shadow-lg bg-background"
                onClick={() => scroll(eventsScrollRef, "right")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Benefits of Cow */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {t("benefits.title")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("benefits.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-card shadow-soft hover:shadow-elevated transition-all animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's New - Blogs */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {t("whatsNew")}
              </h2>
              <p className="text-muted-foreground">
                Latest news and articles from our community
              </p>
            </div>
            <Link to="/blog">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Only show if testimonials exist */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                What People Say About Us
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Hear from our satisfied customers and community members
              </p>
            </div>

            <div className="relative">
              {testimonials.length > 1 && (
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full shadow-lg bg-background"
                  onClick={() => scroll(testimonialsScrollRef, "left")}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              )}
              <div
                ref={testimonialsScrollRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                onScroll={() => handleScroll(testimonialsScrollRef)}
              >
                {testimonials.slice(0, 3).map((testimonial: Testimonial) => (
                  <div
                    key={testimonial.id}
                    className="flex-shrink-0 w-[380px] bg-card p-6 rounded-lg shadow-soft hover:shadow-elevated transition-all"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      {testimonial.image ? (
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-semibold text-lg">
                            {testimonial.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {testimonial.name}
                        </h3>
                        {testimonial.role && (
                          <p className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-4 w-4 ${
                            i < testimonial.rating
                              ? "text-accent fill-accent"
                              : "text-muted fill-muted"
                          }`}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                  </div>
                ))}
                {/* Duplicate for infinite scroll */}
                {testimonials.slice(0, 3).map((testimonial: Testimonial) => (
                  <div
                    key={`${testimonial.id}-dup`}
                    className="flex-shrink-0 w-[380px] bg-card p-6 rounded-lg shadow-soft hover:shadow-elevated transition-all"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      {testimonial.image ? (
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-semibold text-lg">
                            {testimonial.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {testimonial.name}
                        </h3>
                        {testimonial.role && (
                          <p className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-4 w-4 ${
                            i < testimonial.rating
                              ? "text-accent fill-accent"
                              : "text-muted fill-muted"
                          }`}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
              {testimonials.length > 1 && (
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full shadow-lg bg-background"
                  onClick={() => scroll(testimonialsScrollRef, "right")}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;
