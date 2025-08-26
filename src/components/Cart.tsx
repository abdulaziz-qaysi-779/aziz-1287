import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

import { Doc, Id } from "../../convex/_generated/dataModel";

interface CartItem {
  _id: Id<"cartItems">;
  quantity: number;
  product: Doc<"products"> | null;
}

interface CartProps {
  cartItems?: CartItem[];
  onCheckout: () => void;
}

export function Cart({ cartItems, onCheckout }: CartProps) {
  const updateQuantity = useMutation(api.cart.updateQuantity);
  const removeItem = useMutation(api.cart.removeItem);

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    try {
      await updateQuantity({ itemId: itemId as any, quantity: newQuantity });
    } catch (error) {
      toast.error("حدث خطأ في تحديث الكمية");
    }
  };

  const handleRemoveItem = async (itemId: string, productName: string) => {
    try {
      await removeItem({ itemId: itemId as any });
      toast.success(`تم حذف ${productName} من السلة`);
    } catch (error) {
      toast.error("حدث خطأ في حذف المنتج");
    }
  };

  if (!cartItems) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">السلة فارغة</h2>
        <p className="text-gray-600 mb-8">لم تقم بإضافة أي منتجات بعد</p>
      </div>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + ((item.product?.price || 0) * item.quantity), 0);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        🛒 سلة التسوق
      </h2>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="divide-y divide-gray-200">
          {cartItems.filter(item => item.product).map((item) => (
            <div key={item._id} className="p-6 flex items-center space-x-4">
              <img
                src={item.product!.imageUrl}
                alt={item.product!.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.product!.name}
                </h3>
                <p className="text-purple-600 font-bold">
                  {item.product!.price} ر.س
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                  className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                >
                  -
                </button>
                
                <span className="w-12 text-center font-semibold">
                  {item.quantity}
                </span>
                
                <button
                  onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>

              <div className="text-lg font-bold text-gray-800">
                {((item.product!.price * item.quantity)).toFixed(2)} ر.س
              </div>

              <button
                onClick={() => handleRemoveItem(item._id, item.product!.name)}
                className="text-red-500 hover:text-red-700 p-2 transition-colors"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-6">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xl font-semibold">المجموع الكلي:</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {total.toFixed(2)} ر.س
            </span>
          </div>

          <button
            onClick={onCheckout}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl"
          >
            متابعة الدفع 💳
          </button>
        </div>
      </div>
    </div>
  );
}
