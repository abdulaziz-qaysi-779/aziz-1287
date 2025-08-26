import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

import { Doc, Id } from "../../convex/_generated/dataModel";

interface CartItem {
  _id: Id<"cartItems">;
  quantity: number;
  product: Doc<"products"> | null;
}

interface CheckoutProps {
  cartItems?: CartItem[];
  onSuccess: () => void;
  onBack: () => void;
}

export function Checkout({ cartItems, onSuccess, onBack }: CheckoutProps) {
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createOrder = useMutation(api.orders.create);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cartItems || cartItems.length === 0) return;

    setIsSubmitting(true);
    try {
      const orderItems = cartItems
        .filter(item => item.product)
        .map(item => ({
          productId: item.product!._id as any,
          productName: item.product!.name,
          price: item.product!.price,
          quantity: item.quantity,
        }));

      const totalAmount = cartItems
        .filter(item => item.product)
        .reduce((sum, item) => sum + (item.product!.price * item.quantity), 0);

      await createOrder({
        items: orderItems,
        totalAmount,
        customerInfo,
      });

      toast.success("تم إنشاء الطلب بنجاح! 🎉");
      onSuccess();
    } catch (error) {
      toast.error("حدث خطأ في إنشاء الطلب");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">لا توجد منتجات للدفع</h2>
        <button
          onClick={onBack}
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl"
        >
          العودة للسلة
        </button>
      </div>
    );
  }

  const total = cartItems
    .filter(item => item.product)
    .reduce((sum, item) => sum + (item.product!.price * item.quantity), 0);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="text-purple-600 hover:text-purple-800 mr-4"
        >
          ← العودة
        </button>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          💳 إتمام الطلب
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">ملخص الطلب</h3>
          <div className="space-y-4">
            {cartItems.filter(item => item.product).map((item) => (
              <div key={item._id} className="flex items-center space-x-3">
                <img
                  src={item.product!.imageUrl}
                  alt={item.product!.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-semibold">{item.product!.name}</p>
                  <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                </div>
                <p className="font-bold">
                  {(item.product!.price * item.quantity).toFixed(2)} ر.س
                </p>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold">المجموع:</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {total.toFixed(2)} ر.س
              </span>
            </div>
          </div>
        </div>

        {/* Customer Information Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">معلومات العميل</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                الاسم الكامل *
              </label>
              <input
                type="text"
                required
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="أدخل اسمك الكامل"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                البريد الإلكتروني *
              </label>
              <input
                type="email"
                required
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                رقم الهاتف *
              </label>
              <input
                type="tel"
                required
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="05xxxxxxxx"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                العنوان *
              </label>
              <textarea
                required
                value={customerInfo.address}
                onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
                placeholder="أدخل عنوانك الكامل"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {isSubmitting ? "جاري إنشاء الطلب..." : "تأكيد الطلب 🎉"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
