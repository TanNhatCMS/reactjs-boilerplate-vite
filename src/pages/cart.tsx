import { Helmet } from "react-helmet-async";
import { CartView } from "../sections/cart";

export default function CartPage() {
  return (
    <>
      <Helmet>
        <title>Shopping Cart</title>
      </Helmet>

      <CartView />
    </>
  );
}
