// Enterprise Women's Fashion E-Commerce Mock Data (Chennai, Tamil Nadu focus)

export const mockProducts = [
    {
        id: "PRD-001",
        title: "Royal Crimson Silk Saree",
        price: 8999,
        compareAtPrice: 12999,
        sku: "SAR-01",
        barcode: "8901234567890",
        quantity: 15,
        status: "Active",
        category: "Sarees",
        tags: ["Bridal", "Silk", "Traditional"],
        isFeatured: true,
        isNewArrival: false,
        isBestSeller: true,
        description: "A majestic crimson silk saree with intricate gold zari borders, perfect for grand occasions and bridal wear. Handcrafted with the finest silk for a regal drape.",
        image: "/images/boutique/product-1.png",
        options: [{ name: "Size", values: ["Free Size"] }]
    },
    {
        id: "PRD-002",
        title: "Purple Mysore Silk Saree",
        price: 6499,
        compareAtPrice: null,
        sku: "SAR-02",
        barcode: "8901234567891",
        quantity: 8,
        status: "Active",
        category: "Sarees",
        tags: ["Silk", "Formal"],
        isFeatured: false,
        isNewArrival: false,
        isBestSeller: false,
        description: "Elegant Mysore silk saree in a rich purple hue, known for its light weight and smooth texture. A timeless choice for formal events.",
        image: "/images/boutique/product-2.png",
        options: [{ name: "Size", values: ["Free Size"] }]
    },
    {
        id: "PRD-003",
        title: "Emerald Banarasi Saree",
        price: 11999,
        compareAtPrice: 15999,
        sku: "SAR-03",
        barcode: "8901234567892",
        quantity: 2, // Low stock
        status: "Active",
        category: "Sarees",
        tags: ["Bridal", "Banarasi", "Green"],
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: false,
        description: "Opulent Banarasi saree in emerald green, featuring traditional floral motifs and heavy gold weave. A masterpiece of Indian craftsmanship.",
        image: "/images/boutique/product-3.png",
        options: [{ name: "Size", values: ["Free Size"] }]
    }
];

export const mockCategories = [
    { id: "CAT-W01", name: "Sarees", slug: "sarees", parent: null, status: "Active", count: 1250, description: "Traditional & Modern Sarees", icon: "Image" },
    { id: "CAT-W02", name: "Silk Sarees", slug: "silk-sarees", parent: "CAT-W01", status: "Active", count: 450, description: "Kanchipuram, Banarasi Silk", icon: "Image" },
    { id: "CAT-W03", name: "Kurtis", slug: "kurtis", parent: null, status: "Active", count: 2100, description: "Everyday & Festive Kurtis", icon: "Image" },
    { id: "CAT-W04", name: "Salwar Sets", slug: "salwar-sets", parent: null, status: "Active", count: 850, description: "Complete sets with Dupatta", icon: "Image" },
    { id: "CAT-W05", name: "Western Wear", slug: "western-wear", parent: null, status: "Active", count: 640, description: "Dresses, Tops, Jumpsuits", icon: "Image" },
    { id: "CAT-W06", name: "Bridal Collections", slug: "bridal-collections", parent: null, status: "Active", count: 320, description: "Exclusive Wedding Attire", icon: "Image" },
    { id: "CAT-W07", name: "Accessories", slug: "accessories", parent: null, status: "Active", count: 500, description: "Jewelry, Bags", icon: "Image" },
];

export const mockCustomers = [
    { id: "CUS-8091", name: "Priya Sharma", email: "priya.sharma@example.com", phone: "+91 98765 43210", address: "Anna Nagar, Chennai", orders: 24, totalSpent: 124500, status: "Platinum", joined: "2023-01-15", clv: 180000, churnRisk: "Low", lastActive: "2 hours ago", wishlistCount: 15, cartActivity: "High" },
    { id: "CUS-8092", name: "Ananya Desai", email: "ananya.d@example.com", phone: "+91 99887 76655", address: "T. Nagar, Chennai", orders: 2, totalSpent: 4500, status: "Silver", joined: "2025-11-22", clv: 4500, churnRisk: "High", lastActive: "4 months ago", wishlistCount: 2, cartActivity: "Low" },
    { id: "CUS-8093", name: "Meera Reddy", email: "meera.reddy@example.com", phone: "+91 91234 56789", address: "Adyar, Chennai", orders: 8, totalSpent: 38000, status: "Gold", joined: "2024-06-10", clv: 45000, churnRisk: "Medium", lastActive: "2 weeks ago", wishlistCount: 8, cartActivity: "Medium" },
    { id: "CUS-8094", name: "Sarah Khan", email: "sarah.k@example.com", phone: "+91 98412 10987", address: "Velachery, Chennai", orders: 45, totalSpent: 210000, status: "Platinum", joined: "2022-08-05", clv: 300000, churnRisk: "Low", lastActive: "Just now", wishlistCount: 25, cartActivity: "High" },
    { id: "CUS-8095", name: "Kavitha M", email: "kavitha.m@example.com", phone: "+91 97890 12345", address: "OMR, Chennai", orders: 12, totalSpent: 65000, status: "Gold", joined: "2024-01-12", clv: 85000, churnRisk: "Low", lastActive: "1 day ago", wishlistCount: 10, cartActivity: "Medium" },
];

export const mockOrders = [
    { id: "ORD-9901", customer: "Priya Sharma", date: "2026-06-09", items: 3, total: 8450, status: "Packed", payment: "UPI", timeline: ["Pending", "Confirmed", "Packed"] },
    { id: "ORD-9902", customer: "Sarah Khan", date: "2026-06-09", items: 1, total: 2999, status: "Shipped", payment: "Credit Card", timeline: ["Pending", "Confirmed", "Packed", "Shipped"] },
    { id: "ORD-9903", customer: "Meera Reddy", date: "2026-06-08", items: 2, total: 4500, status: "Delivered", payment: "Net Banking", timeline: ["Pending", "Confirmed", "Packed", "Shipped", "Out For Delivery", "Delivered"] },
    { id: "ORD-9904", customer: "Ananya Desai", date: "2026-06-05", items: 1, total: 1200, status: "Returned", payment: "COD", timeline: ["Pending", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled", "Returned"] },
    { id: "ORD-9905", customer: "Kavitha M", date: "2026-06-10", items: 5, total: 15400, status: "Pending", payment: "UPI", timeline: ["Pending"] },
];

export const mockCoupons = [
    { id: "CPN-001", code: "SUMMER50", type: "Percentage", value: "50%", expiry: "2026-07-31", usageLimit: 5000, used: 4250, status: "Active" },
    { id: "CPN-002", code: "FESTIVE1000", type: "Fixed", value: "₹1000", expiry: "2026-10-15", usageLimit: 1000, used: 890, status: "Active" },
    { id: "CPN-003", code: "CHENNAISILKS", type: "Percentage", value: "20%", expiry: "2026-12-31", usageLimit: 10000, used: 2500, status: "Active" },
];

export const mockReviews = [
    { id: "REV-101", product: "Kanchipuram Silk Saree - Red", customer: "Priya Sharma", rating: 5, comment: "The quality is absolutely perfect! The color is stunning.", date: "2026-06-08", status: "Approved" },
    { id: "REV-102", product: "Anarkali Kurta Set", customer: "Meera Reddy", rating: 4, comment: "Color is slightly darker than the picture, but quality is good.", date: "2026-06-07", status: "Approved" },
    { id: "REV-103", product: "Western Floral Dress", customer: "Ananya Desai", rating: 2, comment: "Shrunk after one wash. Not happy with the material.", date: "2026-06-05", status: "Pending" },
];

export const mockBanners = [
    { id: "BAN-01", title: "Aadi Sale - Up to 50% Off", subtitle: "Grab the best silk sarees", type: "Hero Banner", placement: "Homepage Top", image: "/hero-tailor.png", link: "/aadi-sale", status: "Active", clicks: 45000, conversion: "4.2%", position: 1, cta: "Shop Now", startDate: "2026-07-01", endDate: "2026-08-15" },
    { id: "BAN-02", title: "Festive Collection '26", subtitle: "New arrivals in Kurtis & Sets", type: "Carousel", placement: "Homepage Middle", image: "/hero-tailor.png", link: "/festive", status: "Scheduled", clicks: 0, conversion: "0%", position: 2, cta: "Explore", startDate: "2026-09-01", endDate: "2026-11-15" },
];

export const dashboardAnalytics = {
    // Executive KPIs
    grossRevenue: 12500000,
    totalOrders: 45000,
    totalCustomers: 12000,
    productsCount: 3450,
    activeCoupons: 12,
    lowStockItems: 124,

    // Charts
    salesOverview: [
        { month: "Jan", sales: 850000 },
        { month: "Feb", sales: 900000 },
        { month: "Mar", sales: 1100000 },
        { month: "Apr", sales: 1250000 },
        { month: "May", sales: 1500000 },
        { month: "Jun", sales: 1800000 },
    ],
    categorySales: [
        { name: "Sarees", value: 45 },
        { name: "Kurtis", value: 25 },
        { name: "Western Wear", value: 15 },
        { name: "Salwar Sets", value: 10 },
        { name: "Accessories", value: 5 },
    ],
    topProducts: [
        { name: "Kanchipuram Pure Silk", sales: 450, revenue: 1125000 },
        { name: "Cotton Anarkali Set", sales: 320, revenue: 480000 },
        { name: "Chiffon Floral Saree", sales: 280, revenue: 420000 },
        { name: "Georgette Maxi Dress", sales: 210, revenue: 315000 },
        { name: "Banarasi Silk Saree", sales: 190, revenue: 760000 },
    ],
};
