import { ShoppingCart, ArrowLeft } from "lucide-react";

// components
import Container from "../../components/container/container";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/card/card";
import { Button } from "../../components/button/button";
// hooks
import { useCart } from "../../hook/use-cart";
//
import CartItem from "./cart-item";

export default function CartView() {
  const {
    cart,
    isLoading,
    isUpdating,
    updateItemQuantityCart,
    removeItemFromCart,
  } = useCart();

  // Calculate total amount
  const totalAmount =
    cart?.items?.reduce((total, item) => {
      return total + item.productPrice * item.quantity;
    }, 0) || 0;

  // Calculate total items
  const totalItems =
    cart?.items?.reduce((total, item) => {
      return total + item.quantity;
    }, 0) || 0;

  // Handle quantity update
  const handleUpdateQuantity = async (
    productId: string,
    newQuantity: number
  ) => {
    if (newQuantity < 1) {
      await handleRemoveItem(productId);
      return;
    }

    await updateItemQuantityCart({
      productId,
      quantity: newQuantity.toString(),
    });
  };

  // Handle item removal
  const handleRemoveItem = async (productId: string) => {
    await removeItemFromCart(productId);
  };

  // Loading state
  if (isLoading) {
    return (
      <Container className="py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          <span className="ml-3 text-lg">Loading cart...</span>
        </div>
      </Container>
    );
  }

  // Empty cart state
  if (!cart?.items?.length) {
    return (
      <Container className="py-8">
        <Card className="text-center py-12">
          <CardContent>
            <ShoppingCart className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <CardTitle className="text-2xl mb-4">Your cart is empty</CardTitle>
            <p className="text-gray-600 mb-6 text-lg">
              You don't have any products in your cart yet
            </p>
            <Button
              variant="default"
              size="lg"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => window.history.back()}
            >
              Continue shopping
            </Button>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items list */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-6 h-6" />
                Your cart ({totalItems} {totalItems === 1 ? "item" : "items"})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  isUpdating={isUpdating}
                  onUpdate={handleUpdateQuantity}
                  onRemove={handleRemoveItem}
                />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Order summary */}
        <div>
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>
                  Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"}):
                </span>
                <span>${totalAmount.toLocaleString("en-US")}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span className="text-green-600">Free</span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span className="text-blue-600">
                  ${totalAmount.toLocaleString("en-US")}
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-3">
              <Button
                size="lg"
                fullWidth
                variant="default"
                disabled={isUpdating}
              >
                Proceed to checkout
              </Button>

              <Button
                size="lg"
                fullWidth
                variant="outline"
                leftIcon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => window.history.back()}
              >
                Continue shopping
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </Container>
  );
}
