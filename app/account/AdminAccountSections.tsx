"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import OrderManager, { type AdminOrder } from "../admin/orders/OrderManager";

type Section = "overview" | "products" | "banners" | "orders" | "users";
type BusinessMetricIcon = "revenue" | "netRevenue" | "averageOrder" | "returns";

const currency = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 });
const completedStatuses = new Set(["completed", "success", "successful", "succeeded", "da hoan thanh", "thanh cong", "da giao"]);
const cancelledStatuses = new Set(["cancelled", "canceled", "da huy"]);
const returnedStatuses = new Set(["returned", "return", "refunded", "hoan hang", "da hoan hang"]);

function normalizeOrderStatus(status: string) {
  return status
    .trim()
    .toLocaleLowerCase("vi-VN")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function calculateBusinessMetrics(orders: AdminOrder[]) {
  let grossRevenue = 0;
  let completedOrderCount = 0;
  let cancelledOrReturnedRevenue = 0;
  let cancelledOrReturnedCount = 0;

  for (const order of orders) {
    const status = normalizeOrderStatus(order.status);
    if (completedStatuses.has(status)) {
      grossRevenue += order.totalAmount;
      completedOrderCount += 1;
    } else if (cancelledStatuses.has(status) || returnedStatuses.has(status)) {
      cancelledOrReturnedRevenue += order.totalAmount;
      cancelledOrReturnedCount += 1;
    }
  }

  const netRevenue = grossRevenue - cancelledOrReturnedRevenue;

  return {
    grossRevenue,
    netRevenue,
    averageOrderValue: completedOrderCount === 0 ? 0 : netRevenue / completedOrderCount,
    returnRate: orders.length === 0 ? 0 : (cancelledOrReturnedCount / orders.length) * 100,
  };
}

const businessMetricIcons: Record<BusinessMetricIcon, ReactNode> = {
  revenue: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 6V4h10v2m-5 7v3m2-1.5h-4" />
    </svg>
  ),
  netRevenue: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5M8 12h8m-8 4h8" />
    </svg>
  ),
  averageOrder: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3m-5 5h4" />
    </svg>
  ),
  returns: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M9 14 5 10l4-4M5 10h9a5 5 0 0 1 0 10h-2" />
      <path d="m15 10 4 4-4 4" />
    </svg>
  ),
};

const sections: Array<{ id: Section; label: string }> = [
  { id: "overview", label: "Tổng quan" },
  { id: "products", label: "Sản phẩm" },
  { id: "banners", label: "Banner & khuyến mãi" },
  { id: "orders", label: "Đơn hàng" },
  { id: "users", label: "Người dùng" },
];

export default function AdminAccountSections({
  productCount,
  orderCount,
  userCount,
  pendingOrderCount,
  initialOrders,
  productsPanel,
  bannersPanel,
  usersPanel,
}: {
  productCount: number;
  orderCount: number;
  userCount: number;
  pendingOrderCount: number;
  initialOrders: AdminOrder[];
  productsPanel: ReactNode;
  bannersPanel: ReactNode;
  usersPanel: ReactNode;
}) {
  const [section, setSection] = useState<Section>("overview");
  const [orders, setOrders] = useState(initialOrders);
  const businessMetrics = useMemo(() => {
    const totals = calculateBusinessMetrics(orders);
    return [
      { label: "Tổng doanh thu", value: `${currency.format(totals.grossRevenue)} đ`, icon: "revenue" as const },
      {
        label: "Doanh thu thuần",
        value: `${currency.format(totals.netRevenue)} đ`,
        note: "Đã trừ đơn hủy & hoàn hàng",
        icon: "netRevenue" as const,
      },
      {
        label: "Giá trị đơn hàng trung bình",
        value: `${currency.format(totals.averageOrderValue)} đ`,
        note: "Trên mỗi đơn hàng hoàn thành",
        icon: "averageOrder" as const,
      },
      {
        label: "Tỷ lệ hoàn hàng",
        value: `${totals.returnRate.toFixed(1)}%`,
        note: "Đơn hủy & hoàn hàng / tổng đơn",
        icon: "returns" as const,
        warning: totals.returnRate > 5,
      },
    ];
  }, [orders]);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("section");
    if (sections.some(item => item.id === requested)) setSection(requested as Section);
  }, []);

  function selectSection(next: Section) {
    setSection(next);
    const url = new URL(window.location.href);
    url.pathname = "/tai-khoan/quan-tri";
    url.searchParams.delete("tab");
    if (next === "overview") url.searchParams.delete("section");
    else url.searchParams.set("section", next);
    window.history.replaceState(null, "", url);
  }

  return (
    <section className="account-admin">
      <header className="account-admin-heading">
        <p className="account-eyebrow">KCJ STORE / QUẢN TRỊ</p>
        <h2>Quản trị hệ thống</h2>
        <p>Quản lý cửa hàng trong trang tài khoản. Các thao tác vẫn được xác thực quyền Admin ở API.</p>
      </header>
      <nav className="account-admin-tabs" aria-label="Các chức năng quản trị">
        {sections.map(item => (
          <button
            key={item.id}
            type="button"
            className={section === item.id ? "is-active" : ""}
            aria-current={section === item.id ? "page" : undefined}
            onClick={() => selectSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="account-admin-body">
        {section === "overview" && (
          <>
            <div className="admin-overview-grid" aria-label="Thống kê cửa hàng">
              <button type="button" className="admin-overview-card" onClick={() => selectSection("products")}><span>Sản phẩm</span><strong>{productCount}</strong></button>
              <button type="button" className="admin-overview-card" onClick={() => selectSection("orders")}><span>Đơn hàng</span><strong>{orderCount}</strong></button>
              <button type="button" className="admin-overview-card" onClick={() => selectSection("users")}><span>Người dùng</span><strong>{userCount}</strong></button>
              <button type="button" className="admin-overview-card" onClick={() => selectSection("orders")}><span>Đơn chờ xử lý</span><strong>{pendingOrderCount}</strong></button>
            </div>
            <section className="admin-business-metrics" aria-labelledby="admin-business-metrics-title">
              <header className="admin-business-metrics-heading">
                <h3 id="admin-business-metrics-title">Chỉ số Kinh doanh</h3>
                <span>Từ danh sách đơn hàng</span>
              </header>
              <div className="admin-business-metrics-grid">
                {businessMetrics.map(metric => (
                  <article className="admin-business-metric" key={metric.label}>
                    <div className="admin-business-metric-top">
                      <span className="admin-business-metric-label">{metric.label}</span>
                      <span className="admin-business-metric-icon">{businessMetricIcons[metric.icon]}</span>
                    </div>
                    <div className="admin-business-metric-value-row">
                      <strong className={`admin-business-metric-value${metric.warning ? " is-warning" : ""}`}>
                        {metric.value}
                      </strong>
                    </div>
                    {metric.note && <p className="admin-business-metric-note">{metric.note}</p>}
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
        {section === "products" && productsPanel}
        {section === "banners" && bannersPanel}
        {section === "orders" && (
          <OrderManager
            initialOrders={initialOrders}
            orders={orders}
            onOrdersChange={setOrders}
          />
        )}
        {section === "users" && usersPanel}
      </div>
    </section>
  );
}
