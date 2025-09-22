// لما الصفحة تفتح
document.addEventListener("DOMContentLoaded", function () {
  // نجيب السلة من التخزين المحلي أو نخليها مصفوفة فاضية
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // دالة إضافة منتج للسلة
  window.addToCart = function (productName, price) {
    cart.push({ name: productName, price: price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(productName + " تمت إضافته للسلة 🛒");
  };

  // لو احنا في صفحة cart.html نعرض المنتجات
  if (document.getElementById("cart-items")) {
    const list = document.getElementById("cart-items");
    const emptyMsg = document.getElementById("empty-msg");

    if (cart.length > 0) {
      emptyMsg.style.display = "none"; // نخفي رسالة "السلة فارغة"
      cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.price}$`;
        list.appendChild(li);
      });
    }
  }
});
