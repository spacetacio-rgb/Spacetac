import { Suspense } from "react";
import OrderContent from "./order-content";

export default function OrderPage() {
  return (
    <Suspense>
      <OrderContent />
    </Suspense>
  );
}