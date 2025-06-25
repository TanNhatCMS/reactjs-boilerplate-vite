import { useEffect } from "react";
import { useDispatch, useSelector, type RootState } from "../../redux/store";
import { getProductsAction } from "../../redux/slices/product";
import ProductCard from "./product-card";
import Container from "../../components/container";

export default function HomeView() {
  const dispatch = useDispatch();
  const { products } = useSelector((state: RootState) => state.product);

  useEffect(() => {
    dispatch(getProductsAction());
  }, [dispatch]);

  return (
    <Container size="xl" padding="lg" section="md" className="mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.product_id} product={product} />
        ))}
      </div>
    </Container>
  );
}
