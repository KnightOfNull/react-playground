import { Badge } from "./ui/badge";
import { Star } from "lucide-react";
import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

interface Product {
  id: number;
  name: string;
  rating: number;
  price: number;
  dummyPrice: number;
  discountRate: string;
}

interface BodyTabProps {
  products: Product[];
}

export function BodyTab({ products }: BodyTabProps) {
  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center">
        <p>No products match your search...</p>
      </div>
    );
  }

  return (
    <main className="bg-slate-100 gap-2 min-h-screen px-35 py-6 grid grid-cols-4">
      {products.map((product) => (
        <Card key={product.id} className="relative mx-auto w-full h-fit max-w-sm pt-0">
          <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
          <img
            src="https://avatar.vercel.sh/shadcn1"
            alt="Event cover"
            className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
          />
          <CardHeader>
            <CardTitle>{product.name}</CardTitle>
            <CardAction>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-600 text-amber-600" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
            </CardAction>
            <CardDescription className="space-y-2">
              <div>
                ₦{product.price}
              </div>

              <div className="flex items-center gap-2">
                <div className="line-through">
                  ₦{product.dummyPrice}
                </div>
                <Badge className="rounded-md bg-emerald-600">{product.discountRate}</Badge>
              </div>
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </main>
  );
}
