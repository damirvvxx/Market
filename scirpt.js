function buyurtma() {
    alert("Rahmat! Buyurtmangiz qabul qilindi ✅");
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const products = document.querySelectorAll(".product");
    products.forEach((prod, index) => {
      setTimeout(() => {
        prod.style.opacity = "1";
        prod.style.transform = "translateY(0)";
      }, index * 200);
    });
  });