export interface Product {
  id: string;
  name: string;
  category: "WITH CAMERA" | "WITHOUT CAMERA" | "BATTERIES";
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  isSoldOut: boolean;
  isTrending?: boolean;
  discount?: number;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "StarFighter Jet (L25)",
    category: "WITHOUT CAMERA",
    price: 1500,
    description: "High-speed StarFighter Jet for indoor and outdoor fun. Durable and easy to fly.",
    images: ["https://picsum.photos/seed/drone1/400/400", "https://picsum.photos/seed/drone1-2/400/400"],
    isSoldOut: false,
    isTrending: true,
  },
  {
    id: "2",
    name: "X5HW Brushless 4K",
    category: "WITH CAMERA",
    price: 2500,
    description: "Powerful brushless motors with a 4K HD camera for crystal clear aerial photography.",
    images: ["https://picsum.photos/seed/drone2/400/400", "https://picsum.photos/seed/drone2-2/400/400"],
    isSoldOut: true,
  },
  {
    id: "3",
    name: "DM 97 Drone",
    category: "WITH CAMERA",
    price: 1000,
    description: "Compact and foldable drone with stable flight and HD camera.",
    images: ["https://picsum.photos/seed/drone3/400/400"],
    isSoldOut: false,
  },
  {
    id: "4",
    name: "Drone S9",
    category: "WITH CAMERA",
    price: 999,
    originalPrice: 2000,
    description: "Mini drone with 50% discount. Perfect for beginners.",
    images: ["https://picsum.photos/seed/drone4/400/400"],
    isSoldOut: false,
    discount: 50,
    isTrending: true,
  },
  {
    id: "5",
    name: "Lipo Battery 7.4V",
    category: "BATTERIES",
    price: 450,
    description: "High-capacity replacement battery for RC drones.",
    images: ["https://picsum.photos/seed/battery1/400/400"],
    isSoldOut: false,
  },
  {
    id: "6",
    name: "Phantom Pro X",
    category: "WITH CAMERA",
    price: 4500,
    description: "Professional grade drone with GPS and 4K gimbal camera.",
    images: ["https://picsum.photos/seed/drone5/400/400"],
    isSoldOut: false,
  }
];
