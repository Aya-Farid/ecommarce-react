import Image from "next/image";
import { CalendarDays, ChevronDown, CreditCard, MapPin, Package, ReceiptText } from "lucide-react";

type DataRecord = Record<string, unknown>;

function isRecord(value: unknown): value is DataRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function firstValue(record: DataRecord, keys: string[]): unknown {
  for (const key of keys) {
    const value = record[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return undefined;
}

function textValue(value: unknown): string | undefined {
  if (typeof value === "string" || typeof value === "number") return String(value);
  return undefined;
}

function orderArray(response: unknown): DataRecord[] {
  const list = Array.isArray(response) ? response : isRecord(response) && Array.isArray(response.data) ? response.data : null;
  return list?.filter(isRecord) ?? [];
}

function nestedText(value: unknown, keys: string[]): string | undefined {
  if (!isRecord(value)) return textValue(value);
  return textValue(firstValue(value, keys));
}

function formatDate(value: string | undefined) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
}

function formatMoney(value: string | number | undefined) {
  if (value === undefined) return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(number) : value;
}

export function OrdersList({ response }: { response: unknown }) {
  const orders = orderArray(response);
  if (orders.length === 0) {
    return <div className="rounded-2xl border border-[#e9edf1] bg-[#fbfcfd] px-6 py-16 text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#effcf4] text-[#13a64b]"><Package className="size-7" /></span><h2 className="mt-4 text-lg font-semibold text-[#172033]">No orders to show</h2><p className="mt-2 text-sm text-[#667085]">Your order history will appear here when the API returns orders for this account.</p></div>;
  }

  return <div className="space-y-4">{orders.map((order, index) => <OrderCard key={textValue(firstValue(order, ["_id", "id", "orderId"])) ?? index} order={order} />)}</div>;
}

function OrderCard({ order }: { order: DataRecord }) {
  const orderId = textValue(firstValue(order, ["_id", "id", "orderId"]));
  const date = formatDate(textValue(firstValue(order, ["createdAt", "date", "updatedAt"])));
  const total = formatMoney(textValue(firstValue(order, ["totalOrderPrice", "totalPrice", "total"]))) ?? "—";
  const status = textValue(firstValue(order, ["status", "orderStatus"]));
  const payment = textValue(firstValue(order, ["paymentMethodType", "paymentMethod"]));
  const address = firstValue(order, ["shippingAddress", "shippingDetails"]);
  const city = nestedText(address, ["city", "name"]);
  const itemSource = firstValue(order, ["cartItems", "orderItems", "products"]);
  const items = Array.isArray(itemSource) ? itemSource.filter(isRecord) : [];
  const totalCount = items.reduce((sum, item) => {
    const count = Number(firstValue(item, ["count", "quantity"]));
    return sum + (Number.isFinite(count) ? count : 0);
  }, 0);

  return <details className="group overflow-hidden rounded-2xl border border-[#e9edf1] bg-white shadow-sm open:border-[#a6efc0] open:shadow-md">
    <summary className="grid cursor-pointer list-none grid-cols-[76px_minmax(0,1fr)_auto] items-start gap-4 p-4 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:items-center sm:p-6 [&::-webkit-details-marker]:hidden">
      <OrderPreview items={items} />
      <div className="min-w-0">
        {status ? <span className="mb-2 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">{status}</span> : null}
        <h2 className="truncate text-lg font-bold text-[#172033]">{orderId ? `# ${orderId}` : "Order"}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#667085]">
          {date ? <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4 text-[#98a2b3]" />{date}</span> : null}
          {totalCount > 0 ? <span className="inline-flex items-center gap-1.5"><ReceiptText className="size-4 text-[#98a2b3]" />{totalCount} {totalCount === 1 ? "item" : "items"}</span> : items.length > 0 ? <span className="inline-flex items-center gap-1.5"><ReceiptText className="size-4 text-[#98a2b3]" />{items.length} items</span> : null}
          {city ? <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-[#98a2b3]" />{city}</span> : null}
        </div>
      </div>
      <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end"><div className="text-xl font-bold text-[#111827]">{total}<small className="ml-1 text-xs font-normal text-[#98a2b3]">EGP</small></div><span className="inline-flex items-center gap-2 rounded-lg bg-[#f3f4f6] px-3 py-2 text-sm text-[#344054]">Details<ChevronDown className="size-4 transition group-open:rotate-180" /></span></div>
    </summary>
    <div className="border-t border-[#eef0f2] bg-[#fbfcfd] p-4 sm:p-6">
      {items.length > 0 ? <section><h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#172033]"><span className="grid size-6 place-items-center rounded-md bg-[#dcfce8] text-[#13a64b]"><ReceiptText className="size-4" /></span>Order Items</h3><div className="space-y-3">{items.map((item, index) => <OrderItem key={textValue(firstValue(item, ["_id", "id"])) ?? index} item={item} />)}</div></section> : null}
      {(city || payment) ? <div className="mt-4 grid gap-4 md:grid-cols-2">{city ? <div className="rounded-xl border border-[#edf0f2] bg-white p-4"><h3 className="mb-3 flex items-center gap-2 text-sm font-semibold"><MapPin className="size-4 text-blue-500" />Delivery Address</h3><p className="text-sm text-[#667085]">{city}</p></div> : null}{payment ? <div className="rounded-xl border border-[#edf0f2] bg-white p-4"><h3 className="mb-3 flex items-center gap-2 text-sm font-semibold"><CreditCard className="size-4 text-[#13a64b]" />Payment</h3><p className="text-sm text-[#667085]">{payment}</p></div> : null}</div> : null}
      <div className="mt-4 flex justify-between rounded-xl border border-amber-200 bg-amber-100 p-4 text-sm"><span className="font-semibold">Total</span><span className="font-bold">{total} EGP</span></div>
    </div>
  </details>;
}

function OrderPreview({ items }: { items: DataRecord[] }) {
  const first = items[0];
  const product = first && isRecord(first.product) ? first.product : first;
  const image = product ? textValue(firstValue(product, ["imageCover", "image", "img"])) : undefined;
  const alt = product ? textValue(firstValue(product, ["title", "name"])) ?? "Order product" : "Order";
  return <div className="relative grid size-[76px] place-items-center overflow-hidden rounded-2xl border border-[#edf0f2] bg-[#f9fafb] sm:size-24">{image?.startsWith("http") ? <Image src={image} alt={alt} fill sizes="96px" className="object-contain p-2" unoptimized /> : <Package className="size-7 text-[#98a2b3]" />}{items.length > 1 ? <span className="absolute -right-1 -top-1 rounded-full bg-[#111827] px-2 py-1 text-[10px] font-semibold text-white">+{items.length - 1}</span> : null}</div>;
}

function OrderItem({ item }: { item: DataRecord }) {
  const product = isRecord(item.product) ? item.product : item;
  const title = textValue(firstValue(product, ["title", "name"])) ?? "Order item";
  const count = textValue(firstValue(item, ["count", "quantity"]));
  const price = textValue(firstValue(item, ["price", "itemPrice"]));
  const image = textValue(firstValue(product, ["imageCover", "image", "img"]));
  return <div className="flex items-center gap-3 rounded-xl border border-[#edf0f2] bg-white p-3"><div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-[#f8f9fa]">{image?.startsWith("http") ? <Image src={image} alt={title} fill sizes="56px" className="object-contain p-1" unoptimized /> : <Package className="m-auto size-5 text-[#98a2b3]" />}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{title}</p>{count || price ? <p className="text-xs text-[#667085]">{count ? `${count} × ` : ""}{price ? `${formatMoney(price)} EGP` : ""}</p> : null}</div>{price ? <span className="text-right text-sm font-semibold">{formatMoney(price)}<small className="block text-xs font-normal text-[#98a2b3]">EGP</small></span> : null}</div>;
}
