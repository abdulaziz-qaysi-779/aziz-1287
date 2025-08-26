import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Doc } from "../../convex/_generated/dataModel";

interface ProductGridProps {
  products?: Doc<"products">[];
  featuredProducts?: Doc<"products">[];
  categories?: string[];
  selectedCategory?: string;
  setSelectedCategory: (category: string | undefined) => void;
}

export function ProductGrid({ 
  products, 
  featuredProducts, 
  categories, 
  selectedCategory, 
  setSelectedCategory 
}: ProductGridProps) {
  const addToCart = useMutation(api.cart.addItem);
  const initializeDemoProducts = useMutation(api.demoData.initializeDemoProducts);

  const handleAddToCart = async (productId: string, productName: string) => {
    try {
      await addToCart({ productId: productId as any, quantity: 1 });
      toast.success(`تم إضافة ${productName} إلى السلة`);
    } catch (error) {
      toast.error("حدث خطأ في إضافة المنتج");
    }
  };

  const handleInitializeDemoProducts = async () => {
    try {
      const result = await initializeDemoProducts({});
      toast.success("تم إضافة المنتجات التجريبية بنجاح!");
    } catch (error) {
      toast.error("حدث خطأ في إضافة المنتجات");
    }
  };

  if (!products || !featuredProducts || !categories) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-4">مرحباً بك في متجرنا الإلكتروني</h2>
        <p className="text-xl opacity-90 mb-6">اكتشف أفضل المنتجات بأسعار مميزة</p>
        {products.length === 0 && (
          <button
            onClick={handleInitializeDemoProducts}
            className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            إضافة منتجات تجريبية
          </button>
        )}
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => setSelectedCategory(undefined)}
          className={`px-6 py-3 rounded-full transition-all ${
            !selectedCategory
              ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
              : "bg-white text-gray-700 hover:bg-purple-50 border border-gray-200"
          }`}
        >
          جميع المنتجات
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-full transition-all ${
              selectedCategory === category
                ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-purple-50 border border-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured Products */}
      {!selectedCategory && featuredProducts.length > 0 && (
        <div>
          <h3 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            ⭐ المنتجات المميزة
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
                featured
              />
            ))}
          </div>
        </div>
      )}

      {/* All Products */}
      <div>
        <h3 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          {selectedCategory ? `منتجات ${selectedCategory}` : "جميع المنتجات"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Doc<"products">;
  onAddToCart: (productId: string, productName: string) => void;
  featured?: boolean;
}

function ProductCard({ product, onAddToCart, featured }: ProductCardProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group ${
      featured ? "ring-2 ring-purple-200" : ""
    }`}>
      <div className="relative overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {featured && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full text-sm font-bold">
            ⭐ مميز
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">غير متوفر</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="mb-2">
          <span className="text-sm text-purple-600 font-semibold bg-purple-100 px-3 py-1 rounded-full">
            {product.category}
          </span>
        </div>
        
        <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
          {product.name}
        </h4>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {product.price} ر.س
          </div>
          
          <button
            onClick={() => onAddToCart(product._id, product.name)}
            disabled={!product.inStock}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.inStock ? "إضافة للسلة" : "غير متوفر"}
          </button>
        </div>
      </div>
    </div>
  );
}
