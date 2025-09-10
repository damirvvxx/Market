// Qilichov Damirjon - Interactive JavaScript

// Shopping Cart
let cart = [];
let cartTotal = 0;
let appliedDiscounts = [];
let isFirstOrder = true;

// Product data
const products = [
  // Texnika mahsulotlari
  {
    id: 1,
    name: "MacBook Pro 14\" M3",
    price: 12500000,
    emoji: "💻",
    description: "Eng kuchli protsessor va 18 soatlik batareya",
    category: "tech"
  },
  {
    id: 2,
    name: "iPhone 15 Pro Max",
    price: 11000000,
    emoji: "📱",
    description: "48MP kamera va Titanium korpus",
    category: "tech"
  },
  {
    id: 3,
    name: "iPad Pro 12.9\" M2",
    price: 9500000,
    emoji: "📱",
    description: "Liquid Retina XDR displey",
    category: "tech"
  },
  {
    id: 4,
    name: "Apple Watch Ultra 2",
    price: 7500000,
    emoji: "⌚",
    description: "60 soatlik batareya va GPS",
    category: "tech"
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    price: 2800000,
    emoji: "🎧",
    description: "Active Noise Cancellation",
    category: "tech"
  },
  {
    id: 6,
    name: "PlayStation 5",
    price: 6200000,
    emoji: "🎮",
    description: "4K gaming va 3D Audio",
    category: "tech"
  },
  // Ichimliklar
  {
    id: 7,
    name: "Coca-Cola 0.5L",
    price: 8000,
    emoji: "🥤",
    description: "Sovuq va yangi Coca-Cola",
    category: "drinks"
  },
  {
    id: 8,
    name: "Pepsi 0.5L",
    price: 7500,
    emoji: "🥤",
    description: "Klassik Pepsi ta'mi",
    category: "drinks"
  },
  {
    id: 9,
    name: "Fanta 0.5L",
    price: 8000,
    emoji: "🧃",
    description: "Apelsin ta'mi",
    category: "drinks"
  },
  {
    id: 10,
    name: "Sprite 0.5L",
    price: 8000,
    emoji: "🧃",
    description: "Limon ta'mi",
    category: "drinks"
  },
  {
    id: 11,
    name: "Nescafe 3in1",
    price: 2500,
    emoji: "☕",
    description: "Qaynoq kofe",
    category: "drinks"
  },
  {
    id: 12,
    name: "Suv 0.5L",
    price: 3000,
    emoji: "🧊",
    description: "Tabiiy mineral suv",
    category: "drinks"
  },
  // Turli mahsulotlar
  {
    id: 13,
    name: "Non",
    price: 5000,
    emoji: "🍞",
    description: "Yangi pishirilgan non",
    category: "various"
  },
  {
    id: 14,
    name: "Sut 1L",
    price: 12000,
    emoji: "🥛",
    description: "Tabiiy sut",
    category: "various"
  },
  {
    id: 15,
    name: "Tuxum 10 dona",
    price: 15000,
    emoji: "🥚",
    description: "Fermer tuxumlari",
    category: "various"
  },
  {
    id: 16,
    name: "Olma 1kg",
    price: 8000,
    emoji: "🍎",
    description: "Qizil olma",
    category: "various"
  },
  {
    id: 17,
    name: "Banan 1kg",
    price: 12000,
    emoji: "🍌",
    description: "Import banan",
    category: "various"
  },
  {
    id: 18,
    name: "Shampun",
    price: 25000,
    emoji: "🧴",
    description: "Professional shampun",
    category: "various"
  }
];

// Add to cart function
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }
    
    updateCartDisplay();
    showNotification(`${product.name} savatga qo'shildi!`);
  }
}

// Remove from cart function
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartDisplay();
  showNotification("Mahsulot savatdan olib tashlandi!");
}

// Update cart display
function updateCartDisplay() {
  const cartElement = document.getElementById('cart');
  
  if (cart.length === 0) {
    cartElement.innerHTML = '<p>Savat bo\'sh</p>';
    return;
  }
  
  let cartHTML = '<h3>🛒 Savatdagi mahsulotlar:</h3>';
  cartTotal = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    cartTotal += itemTotal;
    
    cartHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.emoji} ${item.name}</strong><br>
          <small>${item.quantity} ta × ${formatPrice(item.price)}</small>
        </div>
        <div>
          <strong>${formatPrice(itemTotal)}</strong>
          <button class="remove-item" onclick="removeFromCart(${item.id})">❌</button>
        </div>
      </div>
    `;
  });
  
  // Add discounts display
  if (appliedDiscounts.length > 0) {
    cartHTML += `
      <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #eee;">
        <h4>🎁 Qo'llanilgan chegirmalar:</h4>
    `;
    
    appliedDiscounts.forEach(discount => {
      cartHTML += `
        <div style="display: flex; justify-content: space-between; margin: 0.5rem 0;">
          <span>${discount.message}</span>
          <span style="color: #ff6b6b; font-weight: bold;">-${formatPrice(discount.amount)}</span>
        </div>
      `;
    });
    
    cartHTML += `</div>`;
  }
  
  const totalDiscount = appliedDiscounts.reduce((sum, discount) => sum + discount.amount, 0);
  const finalTotal = cartTotal - totalDiscount;
  
  cartHTML += `
    <div style="margin-top: 1rem; padding-top: 1rem; border-top: 2px solid #667eea;">
      <div style="display: flex; justify-content: space-between; margin: 0.5rem 0;">
        <span>💰 Jami:</span>
        <span>${formatPrice(cartTotal)}</span>
      </div>
      ${totalDiscount > 0 ? `
        <div style="display: flex; justify-content: space-between; margin: 0.5rem 0; color: #ff6b6b;">
          <span>🎁 Chegirma:</span>
          <span>-${formatPrice(totalDiscount)}</span>
        </div>
      ` : ''}
      <div style="display: flex; justify-content: space-between; margin: 0.5rem 0; font-size: 1.2rem; font-weight: bold; color: #667eea;">
        <span>💳 To'lanadigan:</span>
        <span>${formatPrice(finalTotal)}</span>
      </div>
    </div>
  `;
  
  cartElement.innerHTML = cartHTML;
}

// Format price function
function formatPrice(price) {
  return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
}

// Show notification
function showNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    padding: 1rem 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    font-weight: bold;
    animation: slideIn 0.3s ease-out;
  `;
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Discount functions
function applyDiscount(discountType) {
  let discountAmount = 0;
  let discountMessage = '';
  
  switch(discountType) {
    case 'first-order':
      if (isFirstOrder) {
        discountAmount = cartTotal * 0.20; // 20% chegirma
        discountMessage = 'Birinchi buyurtma uchun 20% chegirma qo\'shildi!';
        isFirstOrder = false;
      } else {
        showNotification('Bu chegirma faqat birinchi buyurtma uchun!');
        return;
      }
      break;
      
    case 'drinks':
      const drinksItems = cart.filter(item => item.category === 'drinks');
      if (drinksItems.length > 0) {
        const drinksTotal = drinksItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        discountAmount = drinksTotal * 0.15; // 15% chegirma
        discountMessage = 'Ichimliklar uchun 15% chegirma qo\'shildi!';
      } else {
        showNotification('Savatda ichimlik yo\'q!');
        return;
      }
      break;
      
    case 'tech':
      const techItems = cart.filter(item => item.category === 'tech');
      if (techItems.length > 0) {
        const techTotal = techItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        discountAmount = techTotal * 0.10; // 10% chegirma
        discountMessage = 'Texnika mahsulotlari uchun 10% chegirma qo\'shildi!';
      } else {
        showNotification('Savatda texnika mahsuloti yo\'q!');
        return;
      }
      break;
      
    case 'big-order':
      if (cartTotal >= 1000000) {
        discountAmount = cartTotal * 0.25; // 25% chegirma
        discountMessage = 'Katta buyurtma uchun 25% chegirma qo\'shildi!';
      } else {
        showNotification('Katta buyurtma uchun kamida 1,000,000 so\'m bo\'lishi kerak!');
        return;
      }
      break;
  }
  
  if (discountAmount > 0) {
    appliedDiscounts.push({
      type: discountType,
      amount: discountAmount,
      message: discountMessage
    });
    updateCartDisplay();
    showNotification(discountMessage);
  }
}

// Order function
function buyurtma() {
  if (cart.length === 0) {
    showNotification('Savat bo\'sh! Avval mahsulot qo\'shing.');
    return;
  }
  
  const totalDiscount = appliedDiscounts.reduce((sum, discount) => sum + discount.amount, 0);
  const finalTotal = cartTotal - totalDiscount;
  
  const orderMessage = `
    🎉 Buyurtma muvaffaqiyatli qabul qilindi!
    
    📋 Buyurtma tafsilotlari:
    ${cart.map(item => `${item.emoji} ${item.name} - ${item.quantity} ta`).join('\n')}
    
    💰 Jami summa: ${formatPrice(cartTotal)}
    ${totalDiscount > 0 ? `🎁 Chegirma: -${formatPrice(totalDiscount)}` : ''}
    💳 To\'lanadigan summa: ${formatPrice(finalTotal)}
    
    📞 Tez orada siz bilan bog'lanamiz!
  `;
  
  alert(orderMessage);
  
  // Clear cart after successful order
  cart = [];
  appliedDiscounts = [];
  updateCartDisplay();
  
  showNotification('Buyurtma qabul qilindi! Tez orada bog\'lanamiz.');
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  // Add click event listeners to navigation links
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Add click event listeners to add to cart buttons
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  
  addToCartButtons.forEach((button, index) => {
    button.addEventListener('click', function() {
      addToCart(index + 1); // Product IDs start from 1
    });
  });
  
  // Initialize cart display
  updateCartDisplay();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-bottom: 1px solid #eee;
    background: white;
    margin: 0.5rem 0;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  
  .cart-item:last-child {
    border-bottom: none;
  }
  
  .remove-item {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 15px;
    cursor: pointer;
    font-size: 0.9rem;
    margin-left: 1rem;
    transition: all 0.3s ease;
  }
  
  .remove-item:hover {
    background: #ee5a24;
    transform: scale(1.05);
  }
`;
document.head.appendChild(style);
