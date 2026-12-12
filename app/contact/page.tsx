import type { Metadata } from "next";
import StorefrontAssets from "../storefront/StorefrontAssets";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Liên hệ KCJ",
  description: "Liên hệ KCJ qua email, hotline, Facebook hoặc ghé Flagship Store tại TP.HCM.",
};

export default function ContactPage() {
  return (
    <>
      <StorefrontAssets scripts={[]} />
      <div id="site-announcement" />
      <header id="site-header" />
      <main className="page-main contact-main" data-page="contact">
        <section className="page-hero contact-hero">
          <p className="eyebrow">KCJ LUÔN SẴN SÀNG LẮNG NGHE</p>
          <h1>Kết nối<br />cùng <em>KCJ.</em></h1>
          <p>Cần tư vấn về sản phẩm, đơn hàng hay chỉ muốn gửi lời chào? Hãy để lại tin nhắn cho chúng tôi.</p>
        </section>
        <section className="contact-layout">
          <div className="contact-information">
            <p className="eyebrow">THÔNG TIN LIÊN HỆ</p>
            <h2>Ghé thăm hoặc nhắn cho chúng tôi.</h2>
            <div className="contact-detail"><span>Email</span><a href="mailto:000hiroghost@gmail.com">000hiroghost@gmail.com</a></div>
            <div className="contact-detail"><span>Hotline</span><a href="tel:+84929332399">0929 332 399</a></div>
            <div className="contact-detail"><span>Facebook</span><a href="https://www.facebook.com/profile.php?id=61578550865354" target="_blank" rel="noreferrer">Trang KCJ trên Facebook ↗</a></div>
            <div className="contact-detail"><span>Flagship Store · Địa chỉ gợi ý</span><p>135 Nguyễn Huệ, phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh</p></div>
            <p className="contact-note">Địa chỉ Flagship Store trên là gợi ý trưng bày, vui lòng xác nhận trước khi đến.</p>
          </div>
          <form className="contact-form" id="contact-form" action="https://formspree.io/f/xqppakzv" method="POST">
            <input type="hidden" name="_subject" value="Thắc mắc từ website KCJ" />
            <p className="eyebrow">GỬI LỜI NHẮN</p>
            <h2>Chúng tôi có thể giúp gì cho bạn?</h2>
            <label className="form-field"><span>Họ và tên</span><input name="name" type="text" autoComplete="name" minLength={2} maxLength={100} required /></label>
            <label className="form-field"><span>Email</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <label className="form-field"><span>Số điện thoại</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="(?:0|\+?84)[0-9]{9,10}" title="Nhập số điện thoại bắt đầu bằng 0 hoặc +84." required /></label>
            <label className="form-field"><span>Nội dung</span><textarea name="message" rows={5} minLength={10} maxLength={1500} required /></label>
            <button className="checkout-confirm-button" type="submit">Gửi thắc mắc</button>
            <p className="contact-form-status" id="contact-form-status" role="status" aria-live="polite" />
          </form>
        </section>
        <section className="map-section">
          <div className="section-heading">
            <div><p className="eyebrow">GHÉ THĂM KCJ</p><h2>Flagship Store · Quận 1</h2></div>
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=135+Nguyen+Hue%2C+Ben+Nghe%2C+District+1%2C+Ho+Chi+Minh+City" target="_blank" rel="noreferrer">Mở Google Maps ↗</a>
          </div>
          <iframe title="Bản đồ Google Maps vị trí gợi ý Flagship Store KCJ tại 135 Nguyễn Huệ, Quận 1, TP.HCM" src="https://www.google.com/maps?q=135%20Nguyen%20Hue%2C%20Ben%20Nghe%2C%20District%201%2C%20Ho%20Chi%20Minh%20City&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </main>
      <div id="site-footer" />
      <Script src="/page-common.js" strategy="afterInteractive" />
      <Script src="/navigation.js" strategy="afterInteractive" />
    </>
  );
}
