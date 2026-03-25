if (window.Swiper && document.querySelector(".mySwiper")) {
  new Swiper(".mySwiper", {
    loop: true,
    navigation: {
      nextEl: ".review-next",
      prevEl: ".review-prev",
    },
  });
}

document.querySelectorAll(".review-prev, .review-next").forEach(function (arrow) {
  arrow.addEventListener("click", function (event) {
    event.preventDefault();
  });
});



const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartValue = document.querySelector(".cart-value");
const hamburger = document.querySelector(".hambuger, .hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const hamburgerIcon = hamburger ? hamburger.querySelector("i") : null;
const mobileMenuClose = document.querySelector(".mobile-menu-close");

if (cartIcon && cartTab) {
  cartIcon.addEventListener('click', (event) => {
    event.preventDefault();
    cartTab.classList.add('cart-tab-active');
  });
}

if (closeBtn && cartTab) {
  closeBtn.addEventListener('click', (event) => {
    event.preventDefault();
    cartTab.classList.remove('cart-tab-active');
  });
}

const setMobileMenuState = (isOpen) => {
  if (!mobileMenu) return;
  mobileMenu.classList.toggle('mobile-menu-active', isOpen);

  if (hamburgerIcon) {
    hamburgerIcon.classList.toggle('fa-bars', !isOpen);
    hamburgerIcon.classList.toggle('fa-xmark', isOpen);
  }
};

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', (event) => {
    event.preventDefault();
    const isOpen = !mobileMenu.classList.contains('mobile-menu-active');
    setMobileMenuState(isOpen);
  });
}

if (mobileMenuClose) {
  mobileMenuClose.addEventListener('click', (event) => {
    event.preventDefault();
    setMobileMenuState(false);
  });
}

document.querySelectorAll('.navlist a[href^="#"], .mobile-menu a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    setMobileMenuState(false);
  });
});





let productList = [];
let cartproduct = [];

const updateTotals = () => {
  // Implementation for updating cart totals icons //
  if (!cartTotal || !cartValue) return;

  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll('.cart-list .item:not(.slide-out)').forEach(item => {
    
    const quantity = parseInt(item.querySelector('.quantity-value').textContent, 10);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));

    totalPrice += price;
    totalQuantity += quantity;

});

cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
cartValue.textContent = totalQuantity;

}

const showCards = () => {
   // Implementation for showing product cards //
    if (!cardList) return;

    productList.forEach(product => {
      // Code to display each product card separately //
      const orderCard = document.createElement('div');
      orderCard.classList.add('order-card');

      orderCard.innerHTML = `                
                      <div class="card-image">
                     <img src="${product.image}" alt="${product.name}">
                    </div>
                    <h4>${product.name}</h4>
                    <h4 class="price">$${product.price}</h4>
                    <a href="#" class="btn card-btn">Add to Cart</a>`;

      cardList.appendChild(orderCard);

      const cardBtn = orderCard.querySelector('.card-btn');

      cardBtn.addEventListener('click', (event) => {
        event.preventDefault();
        // Implementation for adding product to cart //
          addToCart(product);

      });


    });

};

const addToCart = (product) => {
  if (!cartList) return;

  const existingProduct = cartproduct.find(item => item.id === product.id);
  if(existingProduct){
    alert ('Product is already in the cart')
    return;
  }
  cartproduct.push(product);

  let quantity = 1;
  const price = parseFloat(product.price.replace('$', ''));

  const createItem =  document.createElement('div');
  createItem.classList.add('item');

  createItem.innerHTML =` <div class="item-image">
                           <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="detail">
                           <h4>${product.name}</h4>
                           <h4 class="item-total">$${(price * quantity).toFixed(2)}</h4>
                        </div>
                        <div class="flex">
                           <a href="#" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
                           <h4 class="quantity-value">${quantity}</h4>
                           <a href="#" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
                        </div>`;
  cartList.appendChild(createItem);

  updateTotals();

  const plusBtn = createItem.querySelector('.plus');
  const quantityValue = createItem.querySelector('.quantity-value');
  const itemTotal = createItem.querySelector('.item-total');
  const minusBtn = createItem.querySelector('.minus');

  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
    });

    minusBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (quantity > 1) {
        quantity--;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
        updateTotals();
      }
      else{
        createItem.classList.add('slide-out');
        updateTotals();

        let removed = false;
        const removeItem = () => {
          if (removed) return;
          removed = true;
          createItem.remove();
          cartproduct = cartproduct.filter(item => item.id !== product.id);
          updateTotals();
        };

        createItem.addEventListener('transitionend', removeItem, { once: true });
        setTimeout(removeItem, 550);
      }
    });


};


const initApp = () => {
  // Initialize the product list
  fetch('product.json')
    .then(response => response.json())
    .then(data => {
      productList = data;
      showCards();
    })
    .catch(error => {
      console.error('Failed to load product list:', error);
    });
};
initApp();
