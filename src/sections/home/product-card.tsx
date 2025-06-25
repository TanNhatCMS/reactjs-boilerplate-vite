import { Heart, Eye, ShoppingCart } from "lucide-react";
import useCart from "../../hook/use-cart";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardFooter,
} from "../../components/card";
import { Button } from "../../components/button";
import { Image } from "../../components/image";
import { cn } from "../../utils/cn";

import type { IProductType } from "../../types/product";

interface ProductCardProps {
  product: IProductType;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, isInCart, getItemQuantity } = useCart();

  const productQuantityInCart = getItemQuantity(product.product_id);

  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  // Truncate description if too long
  const truncateDescription = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const handleAddItemToCart = async (productId: string) => {
    const data = {
      productId,
      quantity: 1,
    };
    await addToCart(data);
  };

  return (
    <Card
      className={cn(
        "group h-full flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300",
        "border-0 shadow-sm hover:shadow-xl hover:-translate-y-1",
        className
      )}
    >
      {/* Product Image Container */}
      <div className="relative overflow-hidden bg-gray-50">
        <Image
          src={product.product_image}
          alt={product.product_name}
          aspectRatio="square"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          fallback="/images/product-placeholder.jpg"
          zoomOnHover={false} // Disable default zoom because we have custom hover
        />

        {/* Overlay Actions - show on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 hover:bg-white border-white/20 backdrop-blur-sm"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="bg-white/90 hover:bg-white border-white/20 backdrop-blur-sm"
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>

        {/* Badge - show when stock is low */}
        {product.product_quantity <= 5 && product.product_quantity > 0 && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-md text-xs font-medium">
            Low Stock
          </div>
        )}

        {/* Badge - out of stock */}
        {product.product_quantity === 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium">
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold line-clamp-2 min-h-[3.5rem] leading-relaxed">
          {product.product_name}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 pb-2">
        <p className="text-gray-600 text-sm line-clamp-3 min-h-[4.5rem] leading-relaxed mb-3">
          {truncateDescription(product.product_description)}
        </p>

        {/* Price and Stock info */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            {formatPrice(product.product_price)}
          </span>

          <span
            className={cn(
              "text-sm px-2 py-1 rounded-md",
              product.product_quantity === 0
                ? "bg-red-100 text-red-600"
                : product.product_quantity <= 5
                  ? "bg-orange-100 text-orange-600"
                  : "bg-green-100 text-green-600"
            )}
          >
            {product.product_quantity === 0
              ? "Out of Stock"
              : `${product.product_quantity} left`}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant="outline"
          onClick={() => {
            handleAddItemToCart(product.product_id);
          }}
        >
          <ShoppingCart />
          {isInCart(product.product_id)
            ? `${productQuantityInCart} In Cart`
            : ""}
        </Button>
      </CardFooter>
    </Card>
  );
}
