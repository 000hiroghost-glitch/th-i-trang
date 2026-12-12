import type { Metadata } from "next";
import Image from "next/image";
import Link from "./storefront/DocumentLink";
import StorefrontAssets from "./storefront/StorefrontAssets";

export const metadata: Metadata = {
  title: "KCJ — Mặc điều bạn yêu",
  description: "Khám phá những thiết kế thời trang hiện đại, dễ ứng dụng mỗi ngày tại KCJ.",
};

const placeholderImage = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

export default function HomePage() {
  return (
    <>
      <StorefrontAssets scripts={['/script.js', '/navigation.js']} />
    <div className="announcement-bar">

      Miễn phí giao hàng cho đơn từ 699.000₫

      <span aria-hidden="true">
        ✦
      </span>

      Đổi trả dễ dàng trong 7 ngày

    </div>
    <header className="site-header">
      <Link className="brand" href="/" aria-label="KCJ — Trang chủ" reloadDocument>
        KCJ
        <span>
          .
        </span>
      </Link>
      <div className="header-actions">
        <div className="account-menu-container">
          <Link className="account-trigger" id="account-trigger" href="/tai-khoan/ho-so" aria-label="Đi tới hồ sơ cá nhân" aria-haspopup="true" aria-expanded="false" aria-controls="account-menu" reloadDocument>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3.5">
              </circle>
              <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0">
              </path>
            </svg>
            <Image className="account-avatar-image" alt="" hidden src={placeholderImage} width={64} height={64} unoptimized />
            <span className="account-label" id="account-label">
              Tài khoản
            </span>
          </Link>
          <nav className="account-dropdown" id="account-menu" aria-label="Cài đặt tài khoản" inert>
            <Link href="/tai-khoan/ho-so" reloadDocument>
              Hồ sơ cá nhân
            </Link>
            <Link href="/tai-khoan/dia-chi" reloadDocument>
              Địa chỉ giao hàng
            </Link>
            <Link href="/tai-khoan/bao-mat" reloadDocument>
              Mật khẩu &amp; bảo mật
            </Link>
            <Link href="/tai-khoan/cai-dat" reloadDocument>
              Cài đặt tài khoản
            </Link>
            <Link href="/don-hang" reloadDocument>
              Đơn hàng của tôi
            </Link>
            <Link href="/tai-khoan/quan-tri" id="account-admin-link" hidden reloadDocument>
              Quản trị hệ thống
            </Link>
            <button type="button" className="account-dropdown-signout" id="account-signout" hidden>
              Đăng xuất
            </button>
          </nav>
        </div>
        <div className="cart-menu-container">
          <Link className="cart-trigger" id="cart-trigger" href="/cart.html" aria-label="Mở trang giỏ hàng" aria-controls="mini-cart-preview" aria-expanded="false" reloadDocument>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 8H6">
              </path>
              <circle cx="10" cy="20" r="1">
              </circle>
              <circle cx="18" cy="20" r="1">
              </circle>
            </svg>
            <span className="cart-label">
              Giỏ hàng
            </span>
            <span className="cart-count" id="cart-count" aria-live="polite">
              0
            </span>
          </Link>
          <div className="mini-cart-preview" id="mini-cart-preview" aria-label="Xem nhanh giỏ hàng" inert>
            <p className="mini-cart-heading">
              Giỏ hàng của bạn
            </p>
            <div className="mini-cart-items" id="mini-cart-items">
            </div>
            <Link className="mini-cart-view" href="/cart.html" reloadDocument>
              Xem giỏ hàng đầy đủ
            </Link>
          </div>
        </div>
      </div>
    </header>
    <nav className="primary-nav" aria-label="Điều hướng chính">
      <Link href="/" aria-current="page" reloadDocument>
        Trang chủ
      </Link>
      <Link href="/shop.html" reloadDocument>
        Cửa hàng
      </Link>
      <Link href="/about" reloadDocument>
        Giới thiệu & Chính sách
      </Link>
      <Link href="/contact" reloadDocument>
        Liên hệ
      </Link>
    </nav>
    <div className="site-search-row">
      <form className="search-form" id="home-search-form" role="search">
        <label className="sr-only" htmlFor="product-search">
          Tìm kiếm sản phẩm
        </label>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="10.8" cy="10.8" r="6.8">
          </circle>
          <path d="m16 16 4.2 4.2">
          </path>
        </svg>
        <input id="product-search" name="q" type="search" placeholder="Tìm chiếc áo bạn yêu..." autoComplete="off" />
      </form>
    </div>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow" id="hero-eyebrow">
            BỘ SƯU TẬP MỚI
          </p>
          <h1 id="hero-title">
            Mặc điều
            <br />
            bạn{" "}
            <em>
              yêu.
            </em>
          </h1>
          <p className="hero-description" id="hero-description">

            Những thiết kế tối giản, chất liệu dễ chịu và cảm hứng để bạn là
            chính mình mỗi ngày.

          </p>
          <Link className="button button-dark" id="hero-link" href="/shop.html" reloadDocument>
            Khám phá bộ sưu tập
          </Link>
          <div className="hero-note">
            <span className="hero-note-line">
            </span>
            <span id="hero-note">
              Thiết kế cho nhịp sống của bạn
            </span>
          </div>
        </div>
        <div className="hero-image" id="hero-image" role="group" aria-roledescription="slide" aria-label="Phong cách thời trang hiện đại">
          <span className="hero-image-tag" id="hero-image-tag">
            NEW
            <br />
            SEASON
          </span>
          <button className="hero-banner-arrow hero-banner-prev" id="hero-banner-prev" type="button" aria-label="Banner trước">
            ‹
          </button>
          <button className="hero-banner-arrow hero-banner-next" id="hero-banner-next" type="button" aria-label="Banner tiếp theo">
            ›
          </button>
        </div>
        <div className="hero-index" id="hero-index" aria-hidden="true">
          01 / 01
        </div>
        <nav className="hero-banner-controls" id="hero-banner-controls" aria-label="Chọn banner quảng cáo" hidden>
        </nav>
      </section>
      <section className="home-promotions" id="home-promotions" aria-label="Mã giảm giá và khuyến mãi" hidden>
        <div className="home-promotion-heading">
          <p className="eyebrow">
            ƯU ĐÃI DÀNH RIÊNG CHO BẠN
          </p>
          <h2>
            Mã giảm giá mới từ KCJ
          </h2>
        </div>
        <div className="home-promotion-grid" id="home-promotion-grid">
        </div>
      </section>
      <section className="collection-section" id="products" aria-labelledby="products-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              CHỌN MÓN BẠN THÍCH
            </p>
            <h2 id="products-title">
              Được yêu thích
            </h2>
          </div>
          <div className="collection-controls">
            <span className="product-total" id="product-total">
              Đang tải sản phẩm...
            </span>
            <div className="carousel-controls" role="group" aria-label="Điều khiển sản phẩm">
              <button className="carousel-button" type="button" data-carousel-direction="-1" aria-label="Xem sản phẩm trước" aria-controls="product-grid">
                ←
              </button>
              <button className="carousel-button" type="button" data-carousel-direction="1" aria-label="Xem sản phẩm tiếp theo" aria-controls="product-grid">
                →
              </button>
            </div>
          </div>
        </div>
        <nav className="category-filters" id="category-filters" aria-label="Lọc sản phẩm theo danh mục">
          <button className="category-filter is-active" type="button" data-category="all" aria-pressed="true">
            Tất cả
          </button>
        </nav>
        <div className="product-carousel">
          <div className="product-grid" id="product-grid" role="region" aria-roledescription="băng chuyền" aria-label="Sản phẩm được yêu thích" aria-busy="true" tabIndex={0}>
          </div>
        </div>
        <p className="empty-search" id="empty-search" hidden>

          Chưa tìm thấy sản phẩm phù hợp. Bạn thử tìm với từ khóa khác nhé.

        </p>
      </section>
      <section className="newsletter" aria-labelledby="newsletter-title">
        <p className="eyebrow">
          Ở LẠI CÙNG KCJ
        </p>
        <h2 id="newsletter-title">
          Một chút cảm hứng
          <br />
          cho ngày mới.
        </h2>
        <p>
          Khám phá những thiết kế mới và ưu đãi dành riêng cho bạn.
        </p>
        <a href="mailto:hello@kcj.vn" className="newsletter-link">

          Kết nối với chúng tôi{" "}
          <span aria-hidden="true">
            ↗
          </span>
        </a>
      </section>
    </main>
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/" aria-label="KCJ — Trang chủ" reloadDocument>
            KCJ
            <span>
              .
            </span>
          </Link>
          <p>
            Mặc điều bạn yêu.
            <br />
            Tự tin theo cách của riêng bạn.
          </p>
        </div>
        <div className="footer-column">
          <h2>
            Hỗ trợ
          </h2>
          <a href="mailto:000hiroghost@gmail.com">
            000hiroghost@gmail.com
          </a>
          <a href="tel:+84929332399">
            0929 332 399
          </a>
          <span>
            Thứ 2 – Thứ 7, 9:00 – 18:00
          </span>
        </div>
        <div className="footer-column">
          <h2>
            Ghé thăm
          </h2>
          <span>
            135 Nguyễn Huệ, phường Bến Nghé, Quận 1
          </span>
          <span>
            Thành phố Hồ Chí Minh, Việt Nam
          </span>
        </div>
        <div className="footer-column">
          <h2>
            Khám phá
          </h2>
          <Link href="/" reloadDocument>
            Trang chủ
          </Link>
          <Link href="/shop.html" reloadDocument>
            Cửa hàng
          </Link>
          <Link href="/about" reloadDocument>
            Giới thiệu & Chính sách
          </Link>
          <Link href="/contact" reloadDocument>
            Liên hệ
          </Link>
        </div>
        <div className="footer-column">
          <h2>
            Theo dõi KCJ
          </h2>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
          <a href="https://www.facebook.com/profile.php?id=61578550865354" target="_blank" rel="noreferrer">
            Facebook ↗
          </a>
          <Link href="/tai-khoan/ho-so" reloadDocument>
            Tài khoản của tôi
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © 2026 KCJ. Mọi quyền được bảo lưu.
        </span>
        <span>
          Thiết kế bằng sự trân trọng dành cho bạn.
        </span>
      </div>
    </footer>
    <div className="cart-backdrop" id="cart-backdrop" hidden>
    </div>
    <aside className="cart-panel" id="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" inert>
      <div className="cart-panel-header">
        <div>
          <p className="eyebrow">
            KCJ · YOUR PICKS
          </p>
          <h2 id="cart-title">
            Giỏ hàng{" "}
            <span id="cart-panel-count">
              (0)
            </span>
          </h2>
        </div>
        <button className="cart-close" id="cart-close" type="button" aria-label="Đóng giỏ hàng">
          <span aria-hidden="true">
            ×
          </span>
        </button>
      </div>
      <div className="cart-items" id="cart-items">
        <p className="cart-empty">
          Giỏ hàng đang chờ món đồ bạn yêu.
        </p>
      </div>
      <div className="cart-summary">
        <div className="cart-subtotal">
          <span>
            Tạm tính
          </span>
          <strong id="cart-subtotal">
            0₫
          </strong>
        </div>
        <p>
          Phí giao hàng sẽ được tính ở bước tiếp theo.
        </p>
        <button className="checkout-button" id="checkout-button" type="button" disabled>

          Tiến hành đặt hàng

        </button>
      </div>
    </aside>
    <div className="detail-backdrop" id="detail-backdrop" hidden>
    </div>
    <section className="detail-panel" id="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" aria-hidden="true" inert>
      <button className="detail-close" id="detail-close" type="button" aria-label="Đóng chi tiết sản phẩm">
        <span aria-hidden="true">
          ×
        </span>
      </button>
      <div className="detail-layout">
        <div className="detail-image-wrap">
          <Image className="detail-image" id="detail-image" alt="" src={placeholderImage} width={1200} height={1200} unoptimized />
          <span className="detail-image-caption">
            KCJ · YOUR EVERYDAY
          </span>
        </div>
        <div className="detail-content">
          <p className="eyebrow" id="detail-category">
          </p>
          <h2 id="detail-title">
          </h2>
          <p className="detail-price" id="detail-price">
          </p>
          <p className="detail-description" id="detail-description">
          </p>
          <div className="detail-option">
            <div className="detail-option-heading">
              <span>
                Chọn Size
              </span>
              <a href="#size-guide">
                Hướng dẫn chọn Size
              </a>
            </div>
            <div className="size-options" id="size-options" role="group" aria-label="Chọn Size">
              <button className="size-option" type="button" data-size="S" aria-pressed="false">
                S
              </button>
              <button className="size-option" type="button" data-size="M" aria-pressed="false">
                M
              </button>
              <button className="size-option" type="button" data-size="L" aria-pressed="false">
                L
              </button>
              <button className="size-option" type="button" data-size="XL" aria-pressed="false">
                XL
              </button>
            </div>
          </div>
          <div className="detail-option">
            <span className="detail-label">
              Số lượng
            </span>
            <div className="detail-quantity" aria-label="Chọn số lượng">
              <button id="detail-quantity-decrease" type="button" aria-label="Giảm số lượng">
                −
              </button>
              <span id="detail-quantity">
                1
              </span>
              <button id="detail-quantity-increase" type="button" aria-label="Tăng số lượng">
                +
              </button>
            </div>
          </div>
          <dl className="material-table" id="size-guide">
            <div>
              <dt>
                Chất liệu
              </dt>
              <dd id="detail-material">
              </dd>
            </div>
            <div>
              <dt>
                Kiểu dáng
              </dt>
              <dd id="detail-fit">
              </dd>
            </div>
            <div>
              <dt>
                Hướng dẫn bảo quản
              </dt>
              <dd id="detail-care">
              </dd>
            </div>
          </dl>
          <div className="detail-summary">
            <div>
              <span>
                Sản phẩm
              </span>
              <strong id="summary-product">
                —
              </strong>
            </div>
            <div>
              <span>
                Size
              </span>
              <strong id="summary-size">
                Chưa chọn
              </strong>
            </div>
            <div>
              <span>
                Số lượng
              </span>
              <strong id="summary-quantity">
                1
              </strong>
            </div>
            <div className="detail-summary-total">
              <span>
                Tạm tính
              </span>
              <strong id="summary-total">
                0₫
              </strong>
            </div>
          </div>
          <p className="detail-validation" id="detail-validation" role="status" aria-live="polite">
          </p>
          <div className="detail-actions">
            <button className="detail-add-button" id="detail-add-button" type="button" disabled>
              Thêm vào giỏ
            </button>
            <button className="detail-checkout-button" id="detail-checkout-button" type="button" disabled>
              Thanh toán
            </button>
          </div>
          <p className="detail-demo-note">
            Bản xem trước giao diện. Thanh toán trực tuyến chưa được kết nối.
          </p>
        </div>
      </div>
    </section>
    <div className="checkout-backdrop" id="checkout-backdrop" hidden>
    </div>
    <section className="checkout-panel" id="checkout-panel" role="dialog" aria-modal="true" aria-labelledby="checkout-title" aria-hidden="true" inert>
      <div className="checkout-panel-header">
        <div>
          <p className="eyebrow">
            KCJ · XÁC NHẬN ĐẶT HÀNG
          </p>
          <h2 id="checkout-title">
            Thông tin giao hàng
          </h2>
        </div>
        <button className="checkout-close" id="checkout-close" type="button" aria-label="Đóng thanh toán">
          <span aria-hidden="true">
            ×
          </span>
        </button>
      </div>
      <form className="checkout-form" id="checkout-form" noValidate>
        <section className="checkout-address-section" aria-labelledby="checkout-address-title">
          <h3 id="checkout-address-title">
            Địa chỉ giao hàng
          </h3>
          <div id="saved-address-card" className="saved-address-card" hidden>
            <label className="form-field" htmlFor="saved-address-select">
              <span>
                Chọn địa chỉ đã lưu
              </span>
              <select id="saved-address-select">
              </select>
            </label>
            <p id="saved-address-preview">
            </p>
          </div>
          <p id="no-saved-address-note" className="checkout-address-note" hidden>

            Bạn cần đăng nhập và lưu ít nhất một địa chỉ giao hàng trước khi đặt hàng.

            <Link href="/tai-khoan/dia-chi" reloadDocument>
              Quản lý địa chỉ cá nhân
            </Link>
          </p>
        </section>
        <fieldset className="payment-methods">
          <legend>
            Phương thức thanh toán
          </legend>
          <label className="payment-option">
            <input type="radio" name="paymentMethod" value="cod" required />
            <span className="payment-option-copy">
              <strong>
                Thanh toán khi nhận hàng (COD)
              </strong>
              <small>
                Thanh toán trực tiếp khi nhận đơn.
              </small>
            </span>
          </label>
          <label className="payment-option">
            <input type="radio" name="paymentMethod" value="qr" required />
            <span className="payment-option-copy">
              <strong>
                Chuyển khoản QR
              </strong>
              <small>
                Thông tin minh họa cho bản demo.
              </small>
            </span>
          </label>
          <label className="payment-option">
            <input type="radio" name="paymentMethod" value="installment" required />
            <span className="payment-option-copy">
              <strong>
                Đăng ký trả góp
              </strong>
              <small>
                Yêu cầu trả góp được KCJ/đối tác xác nhận riêng.
              </small>
            </span>
          </label>
        </fieldset>
        <div className="qr-demo-panel" id="qr-demo-panel" hidden>
          <div className="qr-demo-image" aria-label="Mã QR minh họa, không thể dùng để thanh toán">
            <span>
              KCJ
            </span>
          </div>
          <div>
            <strong>
              Thông tin chuyển khoản demo
            </strong>
            <p>
              Ngân hàng: KCJ Demo Bank
            </p>
            <p>
              Nội dung:{" "}
              <span id="qr-transfer-note">
                KCJ
              </span>
            </p>
            <small>
              Mã QR minh họa, không dùng để chuyển tiền thật.
            </small>
          </div>
        </div>
        <div className="installment-panel" id="installment-panel" hidden>
          <label className="form-field">
            Kỳ hạn trả góp

            <select name="installmentMonths">
              <option value="">
                Chọn kỳ hạn
              </option>
              <option value="3">
                3 tháng
              </option>
              <option value="6">
                6 tháng
              </option>
              <option value="9">
                9 tháng
              </option>
              <option value="12">
                12 tháng
              </option>
            </select>
          </label>
          <label className="form-field">
            Ngân hàng / đơn vị trả góp bạn muốn đăng ký

            <input name="installmentProvider" type="text" maxLength={100} placeholder="Tên ngân hàng hoặc đơn vị tài chính" />
          </label>
          <p className="checkout-security-note">
            Không nhập số tài khoản, số CCCD hoặc mã OTP tại KCJ. Việc xác minh danh tính và OTP chỉ được thực hiện trên kênh chính thức của ngân hàng/đối tác sau khi tích hợp.
          </p>
        </div>
        <section className="checkout-coupon-section" aria-labelledby="checkout-coupon-title">
          <h3 id="checkout-coupon-title">
            Mã giảm giá / Voucher săn sale
          </h3>
          <div className="checkout-coupon-controls">
            <input id="checkout-coupon-code" type="text" maxLength={40} placeholder="Nhập mã ưu đãi" autoComplete="off" />
            <button id="checkout-apply-coupon" type="button">
              Áp dụng
            </button>
            <button id="checkout-remove-coupon" type="button" hidden>
              Bỏ mã
            </button>
          </div>
          <p id="checkout-coupon-message" role="status">
          </p>
          <div id="checkout-promotions" className="checkout-promotions">
          </div>
        </section>
        <div className="checkout-order-preview">
          <h3>
            Đơn hàng của bạn
          </h3>
          <div id="checkout-order-items">
          </div>
          <div className="checkout-order-total checkout-discount-row" id="checkout-discount-row" hidden>
            <span>
              Giảm giá
            </span>
            <strong id="checkout-discount-total">
            </strong>
          </div>
          <div className="checkout-order-total">
            <span>
              Tổng thanh toán
            </span>
            <strong id="checkout-order-total">
              0₫
            </strong>
          </div>
        </div>
        <p className="checkout-form-error" id="checkout-form-error" role="alert" aria-live="assertive">
        </p>
        <button className="checkout-confirm-button" id="checkout-confirm-button" type="submit" disabled>

          Xác nhận đặt hàng

        </button>
        <p className="checkout-demo-note">

          QR hiện là bản demo. Yêu cầu trả góp chưa phải xác nhận tín dụng; không gửi OTP/CCCD cho KCJ.

        </p>
      </form>
    </section>
    <div className="order-backdrop" id="order-backdrop" hidden>
    </div>
    <section className="order-panel" id="order-panel" role="dialog" aria-modal="true" aria-labelledby="order-title" aria-hidden="true" inert>
      <button className="order-close" id="order-close" type="button" aria-label="Đóng tóm tắt đơn hàng">
        <span aria-hidden="true">
          ×
        </span>
      </button>
      <div className="order-success-mark" aria-hidden="true">
        ✓
      </div>
      <p className="eyebrow">
        KCJ · CẢM ƠN BẠN
      </p>
      <h2 id="order-title">
        Đặt hàng thành công
      </h2>
      <p className="order-status-note" id="order-status-note">
      </p>
      <div className="order-metadata">
        <div>
          <span>
            Mã đơn hàng
          </span>
          <strong id="order-id">
          </strong>
        </div>
        <div>
          <span>
            Thời gian
          </span>
          <strong id="order-date">
          </strong>
        </div>
        <div>
          <span>
            Người nhận
          </span>
          <strong id="order-customer">
          </strong>
        </div>
        <div>
          <span>
            Số điện thoại
          </span>
          <strong id="order-phone">
          </strong>
        </div>
        <div>
          <span>
            Địa chỉ giao hàng
          </span>
          <strong id="order-address">
          </strong>
        </div>
        <div>
          <span>
            Thanh toán
          </span>
          <strong id="order-payment">
          </strong>
        </div>
      </div>
      <div className="order-items" id="order-items">
      </div>
      <div className="order-total">
        <span>
          Tổng cộng
        </span>
        <strong id="order-total">
        </strong>
      </div>
      <button className="order-continue-button" id="order-continue-button" type="button">

        Tiếp tục mua sắm

      </button>
      <p className="checkout-demo-note">

        Đơn hàng đã được gửi tới KCJ Store để xử lý.

      </p>
    </section>
    <div className="auth-backdrop" id="auth-modal" hidden>
      <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title" aria-describedby="auth-description">
        <button className="auth-close" id="auth-close" type="button" aria-label="Đóng cửa sổ tài khoản">
          <span aria-hidden="true">
            ×
          </span>
        </button>
        <div className="auth-brand-mark" aria-hidden="true">
          KCJ
          <span>
            .
          </span>
        </div>
        <p className="eyebrow">
          CHÀO MỪNG BẠN ĐẾN VỚI KCJ
        </p>
        <h2 className="auth-title" id="auth-title">
          Tài khoản của bạn
        </h2>
        <p className="auth-description" id="auth-description">

          Đăng nhập hoặc tạo tài khoản để tiếp tục hành trình cùng KCJ.

        </p>
        <div className="auth-tabs" role="tablist" aria-label="Đăng nhập hoặc đăng ký">
          <button className="auth-tab is-active" id="login-tab" type="button" role="tab" aria-selected="true" aria-controls="login-view" data-auth-view="login">

            Đăng nhập

          </button>
          <button className="auth-tab" id="register-tab" type="button" role="tab" aria-selected="false" aria-controls="register-view" data-auth-view="register">

            Đăng ký

          </button>
        </div>
        <form className="auth-form" id="login-view" role="tabpanel" aria-labelledby="login-tab" noValidate>
          <label className="auth-field">
            <span>
              Email
            </span>
            <input id="login-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="ten@email.com" required />
          </label>
          <label className="auth-field">
            <span>
              Mật khẩu
            </span>
            <input id="login-password" name="password" type="password" autoComplete="current-password" minLength={8} maxLength={128} placeholder="Nhập mật khẩu" required />
          </label>
          <p className="auth-message" id="login-message" role="status" aria-live="polite">
          </p>
          <button className="auth-submit" type="submit">
            Đăng nhập
          </button>
          <p className="auth-switch-copy">

            Chưa có tài khoản?

            <button className="auth-switch-button" type="button" data-auth-view="register">

              Tạo tài khoản

            </button>
          </p>
        </form>
        <form className="auth-form" id="register-view" role="tabpanel" aria-labelledby="register-tab" noValidate hidden>
          <label className="auth-field">
            <span>
              Họ và tên
            </span>
            <input id="register-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={100} placeholder="Nguyễn Minh Anh" required />
          </label>
          <label className="auth-field">
            <span>
              Email
            </span>
            <input id="register-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="ten@email.com" required />
          </label>
          <label className="auth-field">
            <span>
              Mật khẩu
            </span>
            <input id="register-password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} placeholder="Tối thiểu 8 ký tự" required />
          </label>
          <label className="auth-field">
            <span>
              Nhập lại mật khẩu
            </span>
            <input id="register-password-confirm" name="passwordConfirm" type="password" autoComplete="new-password" minLength={8} maxLength={128} placeholder="Nhập lại mật khẩu" required />
          </label>
          <p className="auth-message" id="register-message" role="status" aria-live="polite">
          </p>
          <button className="auth-submit" type="submit">
            Tạo tài khoản
          </button>
          <p className="auth-switch-copy">

            Đã có tài khoản?

            <button className="auth-switch-button" type="button" data-auth-view="login">

              Đăng nhập

            </button>
          </p>
        </form>
      </section>
    </div>
    <div className="toast" id="toast" role="status" aria-live="polite">
    </div>
    </>
  );
}
