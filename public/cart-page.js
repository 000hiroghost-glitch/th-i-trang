"use strict";

(() => {
  const CART_KEY = "kcj-cart-v1";
  const currency = new Intl.NumberFormat("vi-VN");
  const itemList = document.querySelector("#cart-page-items");
  const quantityElement = document.querySelector("#cart-page-quantity");
  const countElement = document.querySelector("#cart-page-count");
  const subtotalElement = document.querySelector("#cart-page-subtotal");
  const checkoutLink = document.querySelector("#cart-page-checkout");
  let items = [];

  const formatPrice = value => `${currency.format(value)}₫`;
  const readCart = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(saved)) throw new Error("Dữ liệu giỏ hàng không đúng định dạng.");
      return saved.filter(item =>
        item &&
        typeof item.productId === "string" &&
        typeof item.name === "string" &&
        Number.isFinite(item.price) &&
        ["S", "M", "L", "XL"].includes(item.size) &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 999
      );
    } catch (error) {
      console.error("Không thể đọc giỏ hàng:", error);
      itemList.innerHTML = '<p class="cart-page-error">Không thể đọc giỏ hàng đã lưu. Vui lòng tải lại trang hoặc kiểm tra bộ nhớ trình duyệt.</p>';
      return null;
    }
  };
  const saveCart = () => {
    try {
      if (items.length) localStorage.setItem(CART_KEY, JSON.stringify(items));
      else localStorage.removeItem(CART_KEY);
      window.KCJSite.setCart(items);
      return true;
    } catch (error) {
      console.error("Không thể lưu giỏ hàng:", error);
      itemList.insertAdjacentHTML("afterbegin", '<p class="cart-page-error" role="alert">Không thể lưu thay đổi giỏ hàng trên thiết bị này.</p>');
      return false;
    }
  };
  const changeQuantity = (index, amount) => {
    const item = items[index];
    if (!item) return;
    const nextQuantity = item.quantity + amount;
    if (nextQuantity < 1) items.splice(index, 1);
    else item.quantity = Math.min(999, nextQuantity);
    render();
  };
  checkoutLink.addEventListener("click", event => {
    if (!items.length) event.preventDefault();
  });
  const render = () => {
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    countElement.textContent = `(${totalQuantity})`;
    quantityElement.textContent = String(totalQuantity);
    subtotalElement.textContent = formatPrice(subtotal);
    checkoutLink.classList.toggle("is-disabled", totalQuantity === 0);
    checkoutLink.setAttribute("aria-disabled", String(totalQuantity === 0));

    if (!items.length) {
      itemList.innerHTML = '<div class="cart-page-empty"><h2>Giỏ hàng đang chờ món đồ bạn yêu.</h2><p>Khám phá bộ sưu tập KCJ và chọn món đồ phù hợp với bạn.</p><a class="checkout-button" href="shop.html">Khám phá cửa hàng</a></div>';
      saveCart();
      return;
    }

    itemList.replaceChildren(...items.map((item, index) => {
      const row = document.createElement("article");
      row.className = "cart-page-item";
      const image = document.createElement("img");
      image.className = "cart-page-item-image";
      image.src = item.image || "";
      image.alt = item.name;
      image.loading = "lazy";
      const details = document.createElement("div");
      details.className = "cart-page-item-details";
      const name = document.createElement("h2");
      name.textContent = item.name;
      const description = document.createElement("p");
      description.textContent = [item.size && `Size ${item.size}`, item.color].filter(Boolean).join(" · ");
      const price = document.createElement("strong");
      price.textContent = formatPrice(item.price);
      const controls = document.createElement("div");
      controls.className = "cart-item-quantity";
      const decrease = document.createElement("button");
      decrease.type = "button";
      decrease.textContent = "−";
      decrease.setAttribute("aria-label", `Giảm số lượng ${item.name}`);
      decrease.addEventListener("click", () => changeQuantity(index, -1));
      const quantity = document.createElement("span");
      quantity.textContent = String(item.quantity);
      const increase = document.createElement("button");
      increase.type = "button";
      increase.textContent = "+";
      increase.setAttribute("aria-label", `Tăng số lượng ${item.name}`);
      increase.addEventListener("click", () => changeQuantity(index, 1));
      controls.append(decrease, quantity, increase);
      details.append(name, description, price, controls);
      const end = document.createElement("div");
      end.className = "cart-page-item-end";
      const lineTotal = document.createElement("strong");
      lineTotal.textContent = formatPrice(item.price * item.quantity);
      const remove = document.createElement("button");
      remove.className = "remove-item";
      remove.type = "button";
      remove.textContent = "Xóa";
      remove.setAttribute("aria-label", `Xóa ${item.name} khỏi giỏ hàng`);
      remove.addEventListener("click", () => {
        items.splice(index, 1);
        render();
      });
      end.append(lineTotal, remove);
      row.append(image, details, end);
      return row;
    }));
    saveCart();
  };

  const storedCart = readCart();
  if (storedCart) {
    items = storedCart;
    render();
  }
  window.addEventListener("storage", event => {
    if (event.key !== CART_KEY) return;
    const updatedCart = readCart();
    if (!updatedCart) return;
    items = updatedCart;
    render();
  });
})();
