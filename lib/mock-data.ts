// Enterprise Women's Fashion E-Commerce Mock Data

export const mockCategories = [
    { id: "CAT-W01", name: "Ethnic Wear", slug: "ethnic-wear", parent: null, status: "Active", count: 1250 },
    { id: "CAT-W02", name: "Kurta Sets", slug: "kurta-sets", parent: "CAT-W01", status: "Active", count: 450 },
    { id: "CAT-W03", name: "Western Wear", slug: "western-wear", parent: null, status: "Active", count: 2100 },
    { id: "CAT-W04", name: "Dresses & Jumpsuits", slug: "dresses-jumpsuits", parent: "CAT-W03", status: "Active", count: 850 },
    { id: "CAT-W05", name: "Lingerie & Sleepwear", slug: "lingerie", parent: null, status: "Active", count: 640 },
    { id: "CAT-W06", name: "Activewear", slug: "activewear", parent: null, status: "Active", count: 320 },
];

export const mockBrands = [
    { id: "BRD-01", name: "Biba", logo: "/hero-tailor.png", status: "Active", products: 450 },
    { id: "BRD-02", name: "W for Woman", logo: "/hero-tailor.png", status: "Active", products: 380 },
    { id: "BRD-03", name: "H&M", logo: "/hero-tailor.png", status: "Active", products: 1200 },
    { id: "BRD-04", name: "Zara", logo: "/hero-tailor.png", status: "Active", products: 890 },
    { id: "BRD-05", name: "Mango", logo: "/hero-tailor.png", status: "Active", products: 420 },
];

export const mockCustomers = [
    { id: "CUS-8091", name: "Priya Sharma", email: "priya.sharma@example.com", phone: "+91 98765 43210", orders: 24, totalSpent: 124500, status: "Platinum", joined: "2023-01-15", clv: 180000, churnRisk: "Low", lastActive: "2 hours ago" },
    { id: "CUS-8092", name: "Ananya Desai", email: "ananya.d@example.com", phone: "+91 99887 76655", orders: 2, totalSpent: 4500, status: "Silver", joined: "2025-11-22", clv: 4500, churnRisk: "High", lastActive: "4 months ago" },
    { id: "CUS-8093", name: "Meera Reddy", email: "meera.reddy@example.com", phone: "+91 91234 56789", orders: 8, totalSpent: 38000, status: "Gold", joined: "2024-06-10", clv: 45000, churnRisk: "Medium", lastActive: "2 weeks ago" },
    { id: "CUS-8094", name: "Sarah Khan", email: "sarah.k@example.com", phone: "+91 98412 10987", orders: 45, totalSpent: 210000, status: "Platinum", joined: "2022-08-05", clv: 300000, churnRisk: "Low", lastActive: "Just now" },
];

export const mockOrders = [
    { id: "ORD-9901", customer: "Priya Sharma", date: "2026-06-09", items: 3, total: 8450, status: "Packed", payment: "UPI", timeline: ["Placed", "Confirmed", "Packed"] },
    { id: "ORD-9902", customer: "Sarah Khan", date: "2026-06-09", items: 1, total: 2999, status: "Shipped", payment: "Credit Card", timeline: ["Placed", "Confirmed", "Packed", "Shipped"] },
    { id: "ORD-9903", customer: "Meera Reddy", date: "2026-06-08", items: 2, total: 4500, status: "Delivered", payment: "Net Banking", timeline: ["Placed", "Confirmed", "Packed", "Shipped", "Delivered"] },
    { id: "ORD-9904", customer: "Ananya Desai", date: "2026-06-05", items: 1, total: 1200, status: "Returned", payment: "COD", timeline: ["Placed", "Confirmed", "Packed", "Shipped", "Delivered", "Return Requested", "Returned"] },
];

export const mockCoupons = [
    { id: "CPN-001", code: "SUMMER50", type: "Percentage", value: "50%", expiry: "2026-07-31", usageLimit: 5000, used: 4250, status: "Active" },
    { id: "CPN-002", code: "FESTIVE1000", type: "Fixed", value: "₹1000", expiry: "2026-10-15", usageLimit: 1000, used: 890, status: "Active" },
    { id: "CPN-003", code: "FREESHIP-PREMIUM", type: "Free Shipping", value: "N/A", expiry: "2026-12-31", usageLimit: 10000, used: 2500, status: "Active" },
];

export const mockReviews = [
    { id: "REV-101", product: "Zara Floral Maxi Dress", customer: "Priya Sharma", rating: 5, comment: "The fit is absolutely perfect! The fabric falls beautifully.", date: "2026-06-08", status: "Approved" },
    { id: "REV-102", product: "Biba Anarkali Suit", customer: "Meera Reddy", rating: 4, comment: "Color is slightly darker than the picture, but quality is good.", date: "2026-06-07", status: "Approved" },
    { id: "REV-103", product: "H&M Ribbed Crop Top", customer: "Ananya Desai", rating: 2, comment: "Shrunk after one wash. Not happy with the material.", date: "2026-06-05", status: "Pending" },
];

export const mockBanners = [
    { id: "BAN-01", title: "End of Reason Sale", type: "Hero Banner", placement: "Homepage Top", image: "/hero-tailor.png", link: "/eors-sale", status: "Active", clicks: 45000, conversion: "4.2%" },
    { id: "BAN-02", title: "Festive Collection '26", type: "Carousel", placement: "Homepage Middle", image: "/hero-tailor.png", link: "/festive", status: "Scheduled", clicks: 0, conversion: "0%" },
];

export const mockRoles = [
    { id: "ROL-1", name: "Super Admin", users: 2, permissions: ["All Access"] },
    { id: "ROL-2", name: "Marketing Manager", users: 4, permissions: ["Banners", "Coupons", "Analytics", "Customers"] },
    { id: "ROL-3", name: "Inventory Specialist", users: 6, permissions: ["Products", "Stock Ledger", "Purchase Orders"] },
    { id: "ROL-4", name: "Customer Support", users: 15, permissions: ["Orders", "Returns", "Reviews", "Customers"] },
];

export const mockSettings = {
    storeName: "E-Store",
    email: "support@fashionstore.com",
    phone: "+91 1800 123 4567",
    address: "Fashion Hub, DLF Cyber City, Gurugram, 122002",
    currency: "INR (₹)",
    taxRate: 12,
};

export const dashboardAnalytics = {
    // Executive KPIs
    grossRevenue: 12500000,
    netRevenue: 10800000,
    revenueGrowth: 15.4,
    totalOrders: 45000,
    averageOrderValue: 2400,
    conversionRate: 3.2,
    cartAbandonment: 68.5,
    returningCustomerRate: 42.8,
    refundRate: 8.2,
    
    // Inventory Insights
    lowStockItems: 124,
    outOfStockItems: 45,
    inventoryValue: 8500000,

    // Real-time
    liveVisitors: 1245,
    activeCarts: 890,
    ordersToday: 412,
    revenueToday: 985000,

    weeklyReport: [
        { day: "Sun", customers: 15000, revenue: 1200000, orders: 450 },
        { day: "Mon", customers: 12000, revenue: 950000, orders: 380 },
        { day: "Tue", customers: 13500, revenue: 1050000, orders: 410 },
        { day: "Wed", customers: 14000, revenue: 1100000, orders: 425 },
        { day: "Thu", customers: 16000, revenue: 1350000, orders: 510 },
        { day: "Fri", customers: 22000, revenue: 1800000, orders: 720 },
        { day: "Sat", customers: 28000, revenue: 2450000, orders: 980 },
    ],
    salesByArea: [
        { area: "Delhi NCR", sales: 4500000, growth: 12.5, icon: "🏛️" },
        { area: "Mumbai", sales: 3800000, growth: 15.8, icon: "🏢" },
        { area: "Bangalore", sales: 2900000, growth: 22.4, icon: "💻" },
        { area: "Chennai", sales: 1300000, growth: 8.2, icon: "🏖️" },
    ]
};
