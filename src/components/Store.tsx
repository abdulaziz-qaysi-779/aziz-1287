import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Header } from "./Header";
import { ProductGrid } from "./ProductGrid";
import { Cart } from "./Cart";
import { Checkout } from "./Checkout";
import { Orders } from "./Orders";
import { AdminDashboard } from "./AdminDashboard";

export function Store() {
  const [currentView, setCurrentView] = useState<"products" | "cart" | "checkout" | "orders" | "admin">("products");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  const products = useQuery(api.products.list, { category: selectedCategory });
  const featuredProducts = useQuery(api.products.getFeatured);
  const categories = useQuery(api.products.getCategories);
  const cartItems = useQuery(api.cart.getItems);
  const user = useQuery(api.auth.loggedInUser);

  const cartItemsCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  // Check if user is admin (for demo purposes)
  const isAdmin = user?.email?.includes("admin") || user?.email === "admin@example.com";

  return (
    <div className="min-h-screen">
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartItemsCount={cartItemsCount}
        isAdmin={isAdmin}
      />

      <main className="container mx-auto px-4 py-8">
        {currentView === "products" && (
          <ProductGrid
            products={products}
            featuredProducts={featuredProducts}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {currentView === "cart" && (
          <Cart 
            cartItems={cartItems}
            onCheckout={() => setCurrentView("checkout")}
          />
        )}

        {currentView === "checkout" && (
          <Checkout 
            cartItems={cartItems}
            onSuccess={() => setCurrentView("orders")}
            onBack={() => setCurrentView("cart")}
          />
        )}

        {currentView === "orders" && (
          <Orders />
        )}

        {currentView === "admin" && isAdmin && (
          <AdminDashboard onBack={() => setCurrentView("products")} />
        )}
      </main>
    </div>
  );
}
