import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function Orders() {
  const orders = useQuery(api.orders.getUserOrders);

  if (!orders) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">لا توجد طلبات</h2>
        <p className="text-gray-600">لم تقم بإنشاء أي طلبات بعد</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "confirmed": return "bg-blue-100 text-blue-800";
      case "shipped": return "bg-purple-100 text-purple-800";
      case "delivered": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending": return "قيد المراجعة";
      case "confirmed": return "مؤكد";
      case "shipped": return "تم الشحن";
      case "delivered": return "تم التسليم";
      default: return status;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        📦 طلباتي
      </h2>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    طلب رقم: {order._id.slice(-8)}
                  </h3>
                  <p className="text-gray-600">
                    {new Date(order._creationTime).toLocaleDateString('ar-SA')}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                  <p className="text-xl font-bold text-purple-600 mt-2">
                    {order.totalAmount.toFixed(2)} ر.س
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h4 className="font-semibold mb-4">المنتجات:</h4>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">
                      {(item.price * item.quantity).toFixed(2)} ر.س
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t">
                <h4 className="font-semibold mb-2">معلومات التسليم:</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>الاسم:</strong> {order.customerInfo.name}</p>
                  <p><strong>الهاتف:</strong> {order.customerInfo.phone}</p>
                  <p><strong>العنوان:</strong> {order.customerInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
