import { OrderManager } from "@/components/admin/order-manager";
import { getOrders } from "@/lib/admin/backend";

export default async function AdminOrdersPage() {
  const orders = await getOrders();
  return <OrderManager initialOrders={orders} />;
}
