import { mutation } from "./_generated/server";

// Initialize demo products
export const initializeDemoProducts = mutation({
  args: {},
  handler: async (ctx) => {
    const existingProducts = await ctx.db.query("products").collect();
    if (existingProducts.length > 0) {
      return "Products already exist";
    }

    const demoProducts = [
      {
        name: "هاتف ذكي متطور",
        description: "هاتف ذكي بمواصفات عالية وكاميرا احترافية",
        price: 2500,
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
        category: "إلكترونيات",
        inStock: true,
        featured: true,
      },
      {
        name: "لابتوب للألعاب",
        description: "لابتوب قوي مخصص للألعاب والتصميم",
        price: 4500,
        imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
        category: "إلكترونيات",
        inStock: true,
        featured: true,
      },
      {
        name: "ساعة ذكية رياضية",
        description: "ساعة ذكية لتتبع اللياقة البدنية والصحة",
        price: 800,
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        category: "إلكترونيات",
        inStock: true,
        featured: true,
      },
      {
        name: "قميص قطني أنيق",
        description: "قميص قطني عالي الجودة ومريح للارتداء",
        price: 120,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        category: "ملابس",
        inStock: true,
        featured: false,
      },
      {
        name: "جينز كلاسيكي",
        description: "بنطلون جينز كلاسيكي بقصة مريحة",
        price: 200,
        imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
        category: "ملابس",
        inStock: true,
        featured: false,
      },
      {
        name: "حذاء رياضي مريح",
        description: "حذاء رياضي مريح للجري والأنشطة اليومية",
        price: 350,
        imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
        category: "أحذية",
        inStock: true,
        featured: true,
      },
      {
        name: "كتاب تطوير الذات",
        description: "كتاب ملهم لتطوير الذات وتحقيق الأهداف",
        price: 80,
        imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
        category: "كتب",
        inStock: true,
        featured: false,
      },
      {
        name: "سماعات لاسلكية",
        description: "سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء",
        price: 450,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        category: "إلكترونيات",
        inStock: true,
        featured: true,
      },
      {
        name: "حقيبة ظهر عملية",
        description: "حقيبة ظهر عملية ومقاومة للماء",
        price: 180,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
        category: "حقائب",
        inStock: true,
        featured: false,
      },
      {
        name: "عطر فاخر",
        description: "عطر فاخر برائحة مميزة وثبات عالي",
        price: 300,
        imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
        category: "عطور",
        inStock: true,
        featured: true,
      },
      {
        name: "مكبر صوت محمول",
        description: "مكبر صوت محمول بجودة صوت عالية",
        price: 250,
        imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        category: "إلكترونيات",
        inStock: false,
        featured: false,
      },
      {
        name: "محفظة جلدية أنيقة",
        description: "محفظة جلدية طبيعية بتصميم أنيق وعملي",
        price: 150,
        imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
        category: "إكسسوارات",
        inStock: true,
        featured: false,
      },
    ];

    for (const product of demoProducts) {
      await ctx.db.insert("products", product);
    }

    return `Added ${demoProducts.length} demo products`;
  },
});
