import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Doc, Id } from "../../convex/_generated/dataModel";

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders">("overview");
  
  const stats = useQuery(api.admin.getStats);
  const products = useQuery(api.admin.getAllProducts);
  const orders = useQuery(api.admin.getAllOrders, { limit: 20 });

  if (!stats) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="text-purple-600 hover:text-purple-800 mr-4"
        >
          ← العودة للمتجر
        </button>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          🎛️ لوحة التحكم
        </h1>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-8">
        {[
          { id: "overview", label: "نظرة عامة", icon: "📊" },
          { id: "products", label: "المنتجات", icon: "📦" },
          { id: "orders", label: "الطلبات", icon: "🛒" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-white text-purple-600 shadow-md"
                : "text-gray-600 hover:text-purple-600"
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && <OverviewTab stats={stats} />}
      {activeTab === "products" && <ProductsTab products={products} />}
      {activeTab === "orders" && <OrdersTab orders={orders} />}
    </div>
  );
}

function OverviewTab({ stats }: { stats: any }) {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="إجمالي المنتجات"
          value={stats.totalProducts}
          icon="📦"
          color="bg-blue-500"
        />
        <StatCard
          title="إجمالي الطلبات"
          value={stats.totalOrders}
          icon="🛒"
          color="bg-green-500"
        />
        <StatCard
          title="إجمالي العملاء"
          value={stats.totalUsers}
          icon="👥"
          color="bg-purple-500"
        />
        <StatCard
          title="إجمالي الإيرادات"
          value={`${stats.totalRevenue.toFixed(2)} ر.س`}
          icon="💰"
          color="bg-yellow-500"
        />
      </div>

      {/* Order Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">حالة الطلبات</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span>طلبات قيد المراجعة</span>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold">
                {stats.pendingOrders}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>طلبات مكتملة</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                {stats.completedOrders}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">مبيعات الفئات</h3>
          <div className="space-y-3">
            {stats.categorySales.slice(0, 5).map((item: any) => (
              <div key={item.category} className="flex justify-between items-center">
                <span>{item.category}</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
                  {item.sales}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4">الإيرادات الشهرية</h3>
        <div className="grid grid-cols-6 gap-4">
          {stats.monthlyRevenue.map((month: any, index: number) => (
            <div key={index} className="text-center">
              <div
                className="bg-gradient-to-t from-purple-500 to-blue-500 rounded-t-lg mb-2"
                style={{
                  height: `${Math.max((month.revenue / Math.max(...stats.monthlyRevenue.map((m: any) => m.revenue))) * 100, 10)}px`
                }}
              ></div>
              <div className="text-sm font-semibold">{month.month}</div>
              <div className="text-xs text-gray-600">{month.revenue.toFixed(0)} ر.س</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductsTab({ products }: { products?: Doc<"products">[] }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Doc<"products"> | null>(null);

  if (!products) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">إدارة المنتجات</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-blue-600 transition-all"
        >
          ➕ إضافة منتج جديد
        </button>
      </div>

      {showAddForm && (
        <ProductForm
          onClose={() => setShowAddForm(false)}
          onSuccess={() => {
            setShowAddForm(false);
            toast.success("تم إضافة المنتج بنجاح!");
          }}
        />
      )}

      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSuccess={() => {
            setEditingProduct(null);
            toast.success("تم تحديث المنتج بنجاح!");
          }}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onEdit={() => setEditingProduct(product)}
          />
        ))}
      </div>
    </div>
  );
}

function OrdersTab({ orders }: { orders?: any[] }) {
  const updateOrderStatus = useMutation(api.admin.updateOrderStatus);

  const handleStatusUpdate = async (orderId: Id<"orders">, status: string) => {
    try {
      await updateOrderStatus({ orderId, status });
      toast.success("تم تحديث حالة الطلب!");
    } catch (error) {
      toast.error("حدث خطأ في تحديث الطلب");
    }
  };

  if (!orders) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">إدارة الطلبات</h2>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold">طلب رقم: {order._id.slice(-8)}</h3>
                <p className="text-gray-600">
                  العميل: {order.customerInfo.name} ({order.user?.email})
                </p>
                <p className="text-gray-600">
                  التاريخ: {new Date(order._creationTime).toLocaleDateString('ar-SA')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-purple-600">
                  {order.totalAmount.toFixed(2)} ر.س
                </p>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                  className="mt-2 px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="pending">قيد المراجعة</option>
                  <option value="confirmed">مؤكد</option>
                  <option value="shipped">تم الشحن</option>
                  <option value="delivered">تم التسليم</option>
                </select>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">المنتجات:</h4>
              <div className="space-y-2">
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{item.productName} × {item.quantity}</span>
                    <span>{(item.price * item.quantity).toFixed(2)} ر.س</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4 mt-4">
              <h4 className="font-semibold mb-2">معلومات التسليم:</h4>
              <div className="text-sm text-gray-600">
                <p>الهاتف: {order.customerInfo.phone}</p>
                <p>العنوان: {order.customerInfo.address}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: {
  title: string;
  value: string | number;
  icon: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`${color} text-white p-3 rounded-xl text-2xl`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onEdit }: {
  product: Doc<"products">;
  onEdit: () => void;
}) {
  const deleteProduct = useMutation(api.admin.deleteProduct);

  const handleDelete = async () => {
    if (confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
      try {
        await deleteProduct({ productId: product._id });
        toast.success("تم حذف المنتج بنجاح!");
      } catch (error) {
        toast.error("حدث خطأ في حذف المنتج");
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-purple-600 font-bold">{product.price} ر.س</span>
          <span className={`px-2 py-1 rounded-full text-xs ${
            product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}>
            {product.inStock ? "متوفر" : "غير متوفر"}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={onEdit}
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            تعديل
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            حذف
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductForm({ product, onClose, onSuccess }: {
  product?: Doc<"products">;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price: product?.price || 0,
    imageUrl: product?.imageUrl || "",
    category: product?.category || "",
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? false,
  });

  const createProduct = useMutation(api.admin.createProduct);
  const updateProduct = useMutation(api.admin.updateProduct);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (product) {
        await updateProduct({ productId: product._id, ...formData });
      } else {
        await createProduct(formData);
      }
      onSuccess();
    } catch (error) {
      toast.error("حدث خطأ في حفظ المنتج");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">
            {product ? "تعديل المنتج" : "إضافة منتج جديد"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">اسم المنتج</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الوصف</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">السعر (ر.س)</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">رابط الصورة</label>
            <input
              type="url"
              required
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الفئة</label>
            <input
              type="text"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.inStock}
                onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                className="mr-2"
              />
              متوفر
            </label>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="mr-2"
              />
              منتج مميز
            </label>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-blue-600 transition-all"
            >
              {product ? "تحديث" : "إضافة"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
