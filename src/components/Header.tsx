import { SignOutButton } from "../SignOutButton";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface HeaderProps {
  currentView: "products" | "cart" | "checkout" | "orders" | "admin";
  setCurrentView: (view: "products" | "cart" | "checkout" | "orders" | "admin") => void;
  cartItemsCount: number;
  isAdmin?: boolean;
}

export function Header({ currentView, setCurrentView, cartItemsCount, isAdmin }: HeaderProps) {
  const user = useQuery(api.auth.loggedInUser);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-purple-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent cursor-pointer"
              onClick={() => setCurrentView("products")}
            >
              🛍️ متجري الإلكتروني
            </h1>
            
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => setCurrentView("products")}
                className={`px-4 py-2 rounded-full transition-all ${
                  currentView === "products"
                    ? "bg-purple-100 text-purple-700 font-semibold"
                    : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
                }`}
              >
                المنتجات
              </button>
              <button
                onClick={() => setCurrentView("orders")}
                className={`px-4 py-2 rounded-full transition-all ${
                  currentView === "orders"
                    ? "bg-purple-100 text-purple-700 font-semibold"
                    : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
                }`}
              >
                طلباتي
              </button>
              {isAdmin && (
                <button
                  onClick={() => setCurrentView("admin")}
                  className={`px-4 py-2 rounded-full transition-all ${
                    currentView === "admin"
                      ? "bg-purple-100 text-purple-700 font-semibold"
                      : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
                  }`}
                >
                  🎛️ لوحة التحكم
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              مرحباً، {user?.email?.split('@')[0] || 'عزيزي العميل'}
              {isAdmin && (
                <span className="ml-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  مدير
                </span>
              )}
            </div>
            
            <button
              onClick={() => setCurrentView("cart")}
              className="relative bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl"
            >
              🛒 السلة
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <SignOutButton />
          </div>
        </div>
      </div>
    </header>
  );
}
