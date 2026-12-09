import { HeaderTab } from "./components/HeaderTab";
import { BodyTab } from "./components/BodyTab";
import { useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  rating: number;
  price: number;
  dummyPrice: number;
  discountRate: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const fetchProducts = setTimeout(() => {
      setProducts([
        {
          id: 1,
          name: "Wireless Noise-Canceling Headphones",
          rating: 4.8,
          price: 120.0,
          dummyPrice: 150.0,
          discountRate: "20%",
        },
        {
          id: 2,
          name: "Mechanical Gaming Keyboard (RGB)",
          rating: 4.6,
          price: 68.0,
          dummyPrice: 85.0,
          discountRate: "20%",
        },
        {
          id: 3,
          name: "Ergonomic Office Chair",
          rating: 4.5,
          price: 180.0,
          dummyPrice: 240.0,
          discountRate: "25%",
        },
        {
          id: 4,
          name: "27-Inch 4K UHD IPS Monitor",
          rating: 4.7,
          price: 279.0,
          dummyPrice: 310.0,
          discountRate: "10%",
        },
        {
          id: 5,
          name: "Portable Bluetooth Waterproof Speaker",
          rating: 4.4,
          price: 45.0,
          dummyPrice: 60.0,
          discountRate: "25%",
        },
        {
          id: 6,
          name: "Smart Fitness Watch & Heart Rate Tracker",
          rating: 4.3,
          price: 75.0,
          dummyPrice: 100.0,
          discountRate: "25%",
        },
        {
          id: 7,
          name: "USB-C Multiport Hub Adapter (7-in-1)",
          rating: 4.6,
          price: 35.0,
          dummyPrice: 50.0,
          discountRate: "30%",
        },
        {
          id: 8,
          name: "1TB External NVMe Solid State Drive",
          rating: 4.9,
          price: 96.0,
          dummyPrice: 120.0,
          discountRate: "20%",
        },
        {
          id: 9,
          name: "1080p HD Webcam with Ring Light",
          rating: 4.2,
          price: 42.0,
          dummyPrice: 70.0,
          discountRate: "40%",
        },
        {
          id: 10,
          name: "Adjustable Aluminum Laptop Stand",
          rating: 4.7,
          price: 28.0,
          dummyPrice: 40.0,
          discountRate: "30%",
        },
        {
          id: 11,
          name: "20,000mAh Fast-Charging Power Bank",
          rating: 4.5,
          price: 36.0,
          dummyPrice: 45.0,
          discountRate: "20%",
        },
        {
          id: 12,
          name: "Wireless Vertical Ergonomic Mouse",
          rating: 4.4,
          price: 24.0,
          dummyPrice: 30.0,
          discountRate: "20%",
        },
      ]);
    }, 1000);
    return () => clearTimeout(fetchProducts);
  }, []);

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
  return (
    <>
      <HeaderTab searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <BodyTab products={filteredProducts} />
    </>
  );
}

export default App;
