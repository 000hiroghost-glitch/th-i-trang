import type { Metadata } from "next";
import Link from "../storefront/DocumentLink";
import Script from "next/script";
import StorefrontAssets from "../storefront/StorefrontAssets";

export const metadata: Metadata = {
  title: "Giới thiệu & Chính sách — KCJ Store",
  description: "Câu chuyện KCJ, hướng dẫn chọn size, đổi trả, giao hàng và chính sách bảo mật.",
};

export default function AboutPage() {
  return (
    <>
      <StorefrontAssets scripts={[]} />
      <div id="site-announcement" />
      <header id="site-header" />
      <main className="page-main" data-page="about">
        <section className="page-hero about-hero">
          <p className="eyebrow">GIỚI THIỆU &amp; CHÍNH SÁCH KCJ</p>
          <h1>Mặc điều<br />bạn <em>yêu.</em></h1>
          <p>Tìm hiểu câu chuyện KCJ, chọn size phù hợp và xem các thông tin giao hàng, đổi trả, bảo mật trước khi mua sắm.</p>
        </section>
        <section className="story-section">
          <div className="story-image" role="img" aria-label="Phong cách Streetwear tự do và hiện đại" />
          <div className="story-copy">
            <p className="eyebrow">ĐƯỢC TẠO RA ĐỂ LÀ CHÍNH BẠN</p>
            <h2>Phong cách bắt đầu từ cảm giác thoải mái.</h2>
            <p>KCJ tin rằng trang phục đẹp nhất là trang phục khiến bạn tự tin sống đúng với mình. Từ nhịp phố buổi sớm đến những cuộc hẹn bất chợt, mỗi thiết kế được tạo ra để đồng hành tự nhiên trong ngày của bạn.</p>
            <p>Chúng tôi theo đuổi tinh thần Minimalist Streetwear: đường nét gọn gàng, phom dáng dễ ứng dụng và những chi tiết vừa đủ để tạo dấu ấn riêng.</p>
          </div>
        </section>
        <section className="values-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ĐIỀU KCJ TRÂN TRỌNG</p>
              <h2>Ít hơn, đúng với bạn hơn.</h2>
            </div>
          </div>
          <div className="value-grid">
            <article><span>01</span><h3>Tự do thể hiện</h3><p>Không có một công thức phong cách duy nhất. KCJ dành không gian để bạn phối, thử và tự định nghĩa chất riêng.</p></article>
            <article><span>02</span><h3>Thiết kế có chủ đích</h3><p>Phom dáng linh hoạt, màu sắc dễ kết hợp và chi tiết tối giản để mỗi món đồ luôn có chỗ trong tủ quần áo.</p></article>
            <article><span>03</span><h3>Chất liệu được chọn lọc</h3><p>Ưu tiên cảm giác dễ chịu, độ bền và sự phù hợp với nhịp sống hiện đại trong từng lựa chọn chất liệu.</p></article>
          </div>
        </section>
        <section className="policy-section" id="size-guide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">HƯỚNG DẪN CHỌN SIZE</p>
              <h2>Size Chart tham khảo</h2>
            </div>
          </div>
          <p className="policy-intro">Số đo được tính bằng centimet và mang tính tham khảo. Phom dáng có thể khác nhau giữa các thiết kế; nếu phân vân, hãy liên hệ KCJ để được tư vấn.</p>
          <div className="table-scroll">
            <table className="size-chart">
              <caption>Thông số áo Streetwear KCJ (cm)</caption>
              <thead><tr><th scope="col">Size</th><th scope="col">Vai</th><th scope="col">Ngực</th><th scope="col">Dài áo</th><th scope="col">Tay áo</th></tr></thead>
              <tbody>
                <tr><th scope="row">S</th><td>44</td><td>102</td><td>66</td><td>21</td></tr>
                <tr><th scope="row">M</th><td>46</td><td>108</td><td>69</td><td>22</td></tr>
                <tr><th scope="row">L</th><td>48</td><td>114</td><td>72</td><td>23</td></tr>
                <tr><th scope="row">XL</th><td>50</td><td>120</td><td>75</td><td>24</td></tr>
              </tbody>
            </table>
          </div>
          <div className="table-scroll">
            <table className="size-chart">
              <caption>Thông số quần Streetwear KCJ (cm)</caption>
              <thead><tr><th scope="col">Size</th><th scope="col">Vòng eo</th><th scope="col">Vòng mông</th><th scope="col">Dài quần</th><th scope="col">Rộng ống</th></tr></thead>
              <tbody>
                <tr><th scope="row">S</th><td>70</td><td>98</td><td>98</td><td>22</td></tr>
                <tr><th scope="row">M</th><td>74</td><td>102</td><td>100</td><td>23</td></tr>
                <tr><th scope="row">L</th><td>78</td><td>106</td><td>102</td><td>24</td></tr>
                <tr><th scope="row">XL</th><td>82</td><td>110</td><td>104</td><td>25</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="policy-section policy-cards">
          <article id="returns"><p className="eyebrow">01 · ĐỔI TRẢ</p><h2>Đổi trả trong 7 ngày</h2><p>KCJ áp dụng yêu cầu đổi hoặc trả trong vòng 7 ngày kể từ khi nhận hàng. Sản phẩm cần còn nguyên tem nhãn, chưa qua sử dụng hoặc giặt ủi và có thông tin đơn hàng.</p><p>Vui lòng liên hệ KCJ trước khi gửi sản phẩm. Hàng lỗi do nhà sản xuất được hỗ trợ kiểm tra và xử lý phù hợp. Điều kiện thực tế cần được xác nhận với KCJ trước khi áp dụng.</p></article>
          <article id="shipping"><p className="eyebrow">02 · GIAO HÀNG</p><h2>Giao hàng toàn quốc</h2><p>KCJ hỗ trợ giao hàng tới các tỉnh, thành trên toàn quốc thông qua đơn vị vận chuyển. Thời gian và phí giao hàng phụ thuộc địa chỉ nhận, phương thức vận chuyển và sẽ được xác nhận khi đặt hàng.</p><p>Đơn hàng demo trên website hiện chưa kết nối đơn vị vận chuyển và chưa tạo yêu cầu giao hàng thật.</p></article>
          <article id="privacy"><p className="eyebrow">03 · BẢO MẬT</p><h2>Tôn trọng thông tin của bạn</h2><p>Thông tin tài khoản và đơn hàng được lưu trong cơ sở dữ liệu để cung cấp dịch vụ. Mật khẩu được băm trước khi lưu; phiên đăng nhập được quản lý bằng cookie bảo mật.</p><p>Giỏ hàng trên trình duyệt được lưu trong localStorage. Không sử dụng mật khẩu đang dùng ở dịch vụ khác.</p></article>
        </section>
        <p className="policy-disclaimer">Các điều khoản trên là nội dung minh họa cho website demo. KCJ cần xác nhận và công bố chính sách chính thức trước khi áp dụng kinh doanh.</p>
        <section className="about-cta">
          <p className="eyebrow">KCJ · YOUR EVERYDAY</p>
          <h2>Mặc điều bạn yêu.<br /><em>Sống theo cách của bạn.</em></h2>
          <Link className="button button-dark" href="/shop.html" reloadDocument>Khám phá cửa hàng</Link>
        </section>
      </main>
      <div id="site-footer" />
      <Script src="/page-common.js" strategy="afterInteractive" />
      <Script src="/navigation.js" strategy="afterInteractive" />
    </>
  );
}
