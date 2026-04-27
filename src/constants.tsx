import { Laptop, Monitor, MousePointer2, Settings, Truck, Store, MessageSquare, Headphones, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const BUSINESS_INFO = {
  name: "Tagum Computer Store",
  tagline: "Durable. Affordable. Yours.",
  address: "Suaybaguio Ave., Magugpo North, Tagum City, Philippines",
  phone: "+63 938 869 4778",
  email: "niccogoodboy24@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=100092566254326",
  messenger: "https://m.me/profile.php?id=100092566254326",
  hours: "Always Open (24/7)"
};

export const CATEGORIES = ["All", "Laptops", "Desktops", "Accessories", "Second-Hand"];

export const PRODUCTS = [
  {
    id: 1,
    name: "Lenovo X1 Carbon",
    category: "Laptops",
    tag: "New Arrival",
    specs: "Intel Core i5 7th Gen | 8GB RAM | Refurbished",
    detailedSpecs: [
      "Processor: Intel Core i5-7200U",
      "Memory: 8GB LPDDR3",
      "Storage: 256GB SSD",
      "Display: 14-inch Full HD",
      "OS: Windows 10 Pro",
      "Weight: 1.13 kg"
    ],
    price: 18500,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    limited: true
  },
  {
    id: 2,
    name: "Budget Gaming Desktop",
    category: "Desktops",
    tag: "Best Seller",
    specs: "Ryzen 5 | 16GB RAM | GTX 1650",
    detailedSpecs: [
      "CPU: AMD Ryzen 5 3600",
      "RAM: 16GB RGB 3200MHz",
      "GPU: NVIDIA GTX 1650 4GB",
      "Storage: 500GB NVMe SSD",
      "Case: RGB Tempered Glass",
      "PSU: 500W 80+"
    ],
    price: 28000,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    interestCount: 205
  },
  {
    id: 3,
    name: "HP Office Laptop",
    category: "Laptops",
    tag: "Sale",
    specs: "Intel Core i3 | 8GB RAM | 256GB SSD",
    detailedSpecs: [
      "Processor: Intel Core i3 11th Gen",
      "Memory: 8GB DDR4",
      "Storage: 256GB NVMe SSD",
      "Display: 15.6-inch HD",
      "Battery: Up to 7 hours"
    ],
    price: 16500,
    originalPrice: 19000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop",
    inStock: true
  },
  {
    id: 4,
    name: "All-in-One Desktop",
    category: "Desktops",
    tag: "Popular",
    specs: "Intel Core i5 | 8GB RAM | 21-inch Display",
    detailedSpecs: [
      "CPU: Intel Core i5-10400",
      "RAM: 8GB DDR4",
      "Display: 21.5-inch Borderless",
      "Webcam: Integrated 720p",
      "Wireless: Wi-Fi + Bluetooth"
    ],
    price: 22000,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop",
    inStock: true
  },
  {
    id: 5,
    name: "Refurbished Business Laptop",
    category: "Second-Hand",
    tag: "Pre-Loved",
    specs: "Core i5 5th Gen | 4GB RAM | 500GB HDD",
    detailedSpecs: [
      "Processor: Intel Core i5-5300U",
      "Memory: 4GB DDR3L",
      "Storage: 500GB HDD",
      "Display: 12.5-inch Anti-glare",
      "Status: Grade A Cosmetic Condition"
    ],
    price: 8500,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop",
    inStock: false
  },
  {
    id: 6,
    name: "Rainbow Mechanical Keyboard",
    category: "Accessories",
    tag: "Accessory",
    specs: "RGB Backlit | TKL | Blue Switches",
    detailedSpecs: [
      "Keys: 87 Mechanical Switches",
      "Backlight: 18 RGB Modes",
      "Connection: Detachable USB-C",
      "Keycaps: Double-shot PBT"
    ],
    price: 1200,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    limited: true
  },
  {
    id: 7,
    name: "Gaming Mouse Bundle",
    category: "Accessories",
    tag: "Bundle Deal",
    specs: "DPI 800-3200 | RGB | Large Mousepad",
    detailedSpecs: [
      "Mouse: 7-button Gaming Mouse",
      "DPI: Adjustable up to 3200",
      "Mousepad: Premium Soft Cloth",
      "Lighting: Breathing RGB"
    ],
    price: 650,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop",
    inStock: true
  },
  {
    id: 8,
    name: "APC UPS Battery Backup",
    category: "Accessories",
    tag: "Recommended",
    specs: "650VA | Surge Protection | 4 Outlets",
    detailedSpecs: [
      "Capacity: 650VA / 360W",
      "Outlets: 4 Universal Sockets",
      "Protection: Surge + Battery Backup",
      "Warranty: 1 Year Service"
    ],
    price: 2800,
    image: "https://images.unsplash.com/photo-1624701928517-44c8ad49d9a7?q=80&w=800&auto=format&fit=crop",
    inStock: true,
    limited: true
  }
];

export const SERVICES = [
  {
    id: 1,
    title: "Computer & Laptop Sales",
    description: "Brand new and pre-loved units for every budget.",
    icon: Laptop,
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 2,
    title: "Computer Repair",
    description: "Hardware and software troubleshooting, OS reinstall, virus removal.",
    icon: Settings,
    color: "bg-orange-100 text-orange-600"
  },
  {
    id: 3,
    title: "Delivery Service",
    description: "We deliver within Tagum City — fast and reliable.",
    icon: Truck,
    color: "bg-green-100 text-green-600"
  },
  {
    id: 4,
    title: "In-Store Pickup",
    description: "Order online, pick up at our store at Suaybaguio Ave., Magugpo North.",
    icon: Store,
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: 5,
    title: "Custom Desktop Builds",
    description: "Tell us your budget and use case. We'll build your dream PC.",
    icon: Monitor,
    color: "bg-cyan-100 text-cyan-600"
  },
  {
    id: 6,
    title: "Tech Consultation",
    description: "Not sure what to buy? Message us. We'll help you decide for free.",
    icon: MessageSquare,
    color: "bg-pink-100 text-pink-600"
  }
];

export const TESTIMONIALS = [
  { name: "Rommel D.", location: "Magugpo", text: "Best presyo sa Tagum! Mura ug tarong ang serbisyo.", rating: 5 },
  { name: "Ana M.", location: "Tagum", text: "Gi-repair nila akong laptop in less than 24 hours. Legit!", rating: 5 },
  { name: "Jun P.", location: "Tagum", text: "Mura ko nakapalit ug gaming PC para sa akong anak. Salamat!", rating: 5 }
];

export const STATS = [
  { label: "Facebook Followers", value: 6817 },
  { label: "Always Open", value: "24/7" },
  { label: "Happy Customers", value: 5000 },
  { label: "Years in Business", value: 10 }
];

export const TRUST_SEALS = [
  { label: "Secure Transactions", icon: ShieldCheck },
  { label: "Fast Service", icon: CheckCircle2 },
  { label: "Affordable Prices", icon: ShieldCheck },
  { label: "Local Business", icon: Store }
];

export const ORDER_STEPS = [
  { title: "Browse Products", description: "Scroll or message", icon: MousePointer2 },
  { title: "Message or Call", description: "Facebook or Hotline", icon: MessageSquare },
  { title: "Confirm Order", description: "& delivery/payment", icon: CheckCircle2 },
  { title: "Pickup/Delivery", description: "Within Tagum City", icon: Truck }
];
