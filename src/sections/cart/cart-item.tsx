import { useState, useEffect } from "react";

import type { ICartItem } from "../../types/cart";
import { Card } from "../../components/card";
import { Button } from "../../components/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Image } from "../../components/image";

interface CartItemProps {
  item: ICartItem;
  isUpdating: boolean;
  onUpdate: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItem({
  item,
  isUpdating,
  onUpdate,
  onRemove,
}: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity);

  useEffect(() => {
    setQuantity(item.quantity);
  }, [item.quantity]);

  const handleIncrease = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onUpdate(item.productId, newQuantity);
  };

  // Handle quantity decrease
  const handleDecrease = () => {
    const newQuantity = quantity - 1;
    if (newQuantity > 0) {
      setQuantity(newQuantity);
      onUpdate(item.productId, newQuantity);
    } else {
      onRemove(item.productId);
    }
  };

  return (
    <Card key={item.id} variant="outlined" className="p-4">
      <div className="flex gap-4">
        {/* Product image */}
        <div className="flex-shrink-0">
          <Image
            src={item.productImage}
            alt={item.productName}
            className="w-20 h-20 object-cover"
            rounded="md"
          />
        </div>

        {/* Product information */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-gray-900 truncate">
            {item.productName}
          </h3>
          <p className="text-blue-600 font-medium text-lg">
            ${item.productPrice.toLocaleString("en-US")}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-end gap-3">
          {/* Quantity controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecrease}
              disabled={isUpdating}
              className="h-8 w-8 p-0"
            >
              <Minus className="w-4 h-4" />
            </Button>

            <span className="w-12 text-center font-medium">{quantity}</span>

            <Button
              variant="outline"
              size="sm"
              onClick={handleIncrease}
              disabled={isUpdating}
              className="h-8 w-8 p-0"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <Button
            variant="default"
            size="sm"
            onClick={() => onRemove(item.productId)}
            disabled={isUpdating}
          >
            <Trash2 className="w-4 h-4" />
            <span>Remove</span>
          </Button>

          {/* Subtotal */}
          <p className="text-sm font-medium text-gray-600">
            Total: ${(item.productPrice * quantity).toLocaleString("en-US")}
          </p>
        </div>
      </div>
    </Card>
  );
}
