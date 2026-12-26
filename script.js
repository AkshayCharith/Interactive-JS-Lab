// CampusBite - Web Technologies Lab Task 03
// Global-scope variables
const canteenName = "CampusBite";
const gstRate = 0.05;
const foodPrices = {"Veg Fried Rice":80,"Chicken Biryani":150,"Masala Dosa":60,"Sandwich":50,"Fresh Juice":40};
let cart = {}; // let: the cart changes as items are added or removed.

// IIFE: initializes the application immediately.
(function initializeApplication() {
  console.log(`${canteenName} application initialized.`);
  console.log("GST rate:", gstRate * 100 + "%");
})();

document.addEventListener("DOMContentLoaded", function () {
  const byId = id => document.getElementById(id);

  // Mobile navigation
  byId("menuToggle").addEventListener("click", () => byId("mainNav").classList.toggle("open"));
  document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => byId("mainNav").classList.remove("open")));

  // MODULE 1: Variables and scope
  byId("variableBtn").addEventListener("click", demonstrateVariables);
  byId("scopeBtn").addEventListener("click", demonstrateScopes);

  // MODULE 2: Function types
  document.querySelectorAll("[data-function]").forEach(button =>
    button.addEventListener("click", () => runFunctionDemo(button.dataset.function))
  );

  // MODULE 3: Mouse events
  const mouseTarget = byId("mouseTarget");
  mouseTarget.addEventListener("mouseover", () => mouseTarget.classList.add("active"));
  mouseTarget.addEventListener("mouseout", () => mouseTarget.classList.remove("active"));
  mouseTarget.addEventListener("click", () => setText("triggerOutput", "Mouse click event detected."));
  mouseTarget.addEventListener("dblclick", () => setText("triggerOutput", "Double-click event detected!"));

  // Keyboard event
  document.addEventListener("keydown", event => {
    if (event.target.matches("input, textarea")) setText("keyOutput", `Last key: ${event.key}`);
  });

  // Input event
  byId("demoSearch").addEventListener("input", event => {
    const term = event.target.value.trim().toLowerCase();
    const matches = Object.keys(foodPrices).filter(item => item.toLowerCase().includes(term));
    setText("searchOutput", term ? (matches.length ? matches.join(", ") : "No matching food items.") : "Matching items appear here.");
  });

  // Form submit, focus and blur events
  const demoName = byId("demoName");
  demoName.addEventListener("focus", () => demoName.style.borderColor = "var(--accent)");
  demoName.addEventListener("blur", () => demoName.style.borderColor = "");
  byId("demoForm").addEventListener("submit", event => {
    event.preventDefault();
    setText("formOutput", `Submit event received. Hello, ${demoName.value.trim()}!`);
  });

  // MODULE 4: Event handling approaches
  byId("domPropertyBtn").onclick = function () {
    setText("triggerOutput", "DOM event property: onclick handled this button.");
  };
  const listenerButton = byId("listenerBtn");
  let listenerAttached = true;
  byId("removeListenerBtn").addEventListener("click", () => {
    if (listenerAttached) {
      listenerButton.removeEventListener("click", listenerDemo);
      listenerAttached = false;
      byId("removeListenerBtn").textContent = "Restore Listener";
      setText("triggerOutput", "Listener removed. Click Restore Listener to attach it again.");
    } else {
      listenerButton.addEventListener("click", listenerDemo);
      listenerAttached = true;
      byId("removeListenerBtn").textContent = "Remove Listener";
      setText("triggerOutput", "Listener restored. Click addEventListener() to test it.");
    }
  });

  // Programmatically trigger click()
  byId("triggerBtn").addEventListener("click", () => {
    byId("customEventBtn").click();
  });
  byId("autoAddBtn").addEventListener("click", () => {
    document.querySelector('[data-add="Veg Fried Rice"]').click();
    setText("triggerOutput", "Auto Add used click() to activate the Veg Fried Rice Add button.");
  });

  // dispatchEvent() and CustomEvent()
  byId("customEventBtn").addEventListener("click", () => {
    const cartEvent = new CustomEvent("cartUpdatedDemo", {detail:{message:"Custom event received by the cart section."}});
    byId("cart").dispatchEvent(cartEvent);
    document.dispatchEvent(new CustomEvent("orderPlacedDemo", {detail:{status:"Demo order event dispatched"}}));
  });
  byId("cart").addEventListener("cartUpdatedDemo", event => {
    setText("triggerOutput", event.detail.message);
    showToast("Custom cart event received!");
  });
  document.addEventListener("orderPlacedDemo", event => console.log(event.detail.status));

  // MODULE 5: Popup boxes
  byId("alertBtn").addEventListener("click", () => {
    alert("Welcome to CampusBite! Enjoy your meal.");
    setText("popupOutput", "Alert box was displayed.");
  });
  byId("confirmBtn").addEventListener("click", () => {
    const confirmed = confirm("Do you want to confirm a demo order?");
    setText("popupOutput", confirmed ? "You selected OK — demo order confirmed." : "You selected Cancel — order not confirmed.");
  });
  byId("promptBtn").addEventListener("click", () => {
    const name = prompt("Please enter your name:");
    if (name === null) return setText("popupOutput", "Name entry was cancelled.");
    if (!name.trim()) return setText("popupOutput", "Name cannot be empty. Please try again.");
    setText("popupOutput", `Welcome, ${name.trim()}! Your name is displayed on the page.`);
  });

  // Menu and cart
  byId("foodGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });
  byId("cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const name = button.dataset.name;
    if (button.dataset.cartAction === "increase") addToCart(name);
    if (button.dataset.cartAction === "decrease") changeQuantity(name, -1);
    if (button.dataset.cartAction === "remove") { delete cart[name]; updateCart(); }
  });
  byId("foodSearch").addEventListener("input", filterMenu);
  byId("placeOrderBtn").addEventListener("click", placeOrder);
  byId("welcomeBtn").addEventListener("click", () => alert(`Welcome to ${canteenName}!`));

  updateCart();
});

// MODULE 1 demonstrations
function demonstrateVariables() {
  var oldStyleVariable = "var can be reassigned and redeclared";
  let quantity = 2;
  const fixedPrice = 100;
  quantity = 3;
  console.log(oldStyleVariable, quantity, fixedPrice);
  setText("variableOutput", `var: "${oldStyleVariable}" | let quantity: ${quantity} | const fixedPrice: ₹${fixedPrice}. See Console for details.`);
}

function demonstrateScopes() {
  const globalMessage = "Global scope: available to functions in this script.";
  function functionScopeExample() {
    var functionValue = 500;
    console.log("Function scope value:", functionValue);
  }
  if (true) {
    let blockValue = 50;
    const blockTax = 5;
    console.log("Block scope:", blockValue, blockTax);
  }
  function lexicalOuter() {
    const cartTotal = 250;
    function lexicalInner() { console.log("Lexical scope can access outer cartTotal:", cartTotal); }
    lexicalInner();
  }
  console.log(globalMessage);
  functionScopeExample();
  lexicalOuter();
  setText("variableOutput", "Global, function, block and lexical scope examples executed. Open Console to inspect their values.");
}

// MODULE 2 demonstrations
function calculateTotal(price, quantity) { return price * quantity; } // Function declaration
const calculateGST = function (amount) { return amount * gstRate; }; // Function expression
const calculateDiscount = amount => amount * 0.10; // Arrow function

function runFunctionDemo(type) {
  let message = "";
  if (type === "declaration") {
    message = `Function declaration: ₹100 × 2 = ₹${calculateTotal(100, 2)}.`;
  } else if (type === "expression") {
    message = `Function expression: GST on ₹500 = ₹${calculateGST(500).toFixed(2)}.`;
  } else if (type === "arrow") {
    message = `Arrow function: 10% discount on ₹500 = ₹${calculateDiscount(500).toFixed(2)}.`;
  } else if (type === "anonymous") {
    // Anonymous function used as an event callback.
    document.getElementById("functionOutput").textContent = "Anonymous callback function executed after this button click.";
    console.log("Anonymous function used as an event callback.");
    return;
  } else if (type === "iife") {
    (function () { message = "IIFE: this function executes immediately when it is defined."; })();
  } else if (type === "parameters") {
    function sampleBill(price, quantity) { return price * quantity; }
    message = `Function with parameters and return value: sample bill = ₹${sampleBill(80, 3)}.`;
  }
  setText("functionOutput", message);
  console.log(message);
}

function listenerDemo() {
  setText("triggerOutput", "addEventListener(): the registered click callback has executed.");
}

// Required for inline event-handling demonstration in HTML.
function inlineEventDemo() {
  setText("triggerOutput", "Inline event handling: this button calls inlineEventDemo() through its onclick attribute.");
}

// Cart calculations
function addToCart(item) {
  if (!foodPrices[item]) return;
  cart[item] = (cart[item] || 0) + 1;
  document.getElementById("orderMessage").textContent = "";
  updateCart();
  showToast(`${item} added to cart`);
}

function changeQuantity(item, change) {
  if (!cart[item]) return;
  cart[item] += change;
  if (cart[item] <= 0) delete cart[item];
  document.getElementById("orderMessage").textContent = "";
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const entries = Object.entries(cart);
  const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce((sum, [name, quantity]) => sum + foodPrices[name] * quantity, 0);
  const gst = subtotal * gstRate;
  const discount = calculateDiscount(subtotal);
  const total = subtotal + gst - discount;

  document.getElementById("cartCount").textContent = `(${itemCount})`;
  if (!entries.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty. Add something delicious!</p>';
  } else {
    cartItems.innerHTML = entries.map(([name, quantity]) => `
      <div class="cart-row">
        <div><strong>${name}</strong><small>₹${foodPrices[name]} each · Subtotal ₹${(foodPrices[name] * quantity).toFixed(2)}</small></div>
        <div class="qty-controls">
          <button data-cart-action="decrease" data-name="${name}" aria-label="Decrease ${name}">−</button>
          <span>${quantity}</span>
          <button data-cart-action="increase" data-name="${name}" aria-label="Increase ${name}">+</button>
          <button class="remove" data-cart-action="remove" data-name="${name}" aria-label="Remove ${name}">×</button>
        </div>
      </div>`).join("");
  }
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("gst").textContent = money(gst);
  document.getElementById("discount").textContent = "−" + money(discount);
  document.getElementById("grandTotal").textContent = money(total);
  const visibleCards = [...document.querySelectorAll(".food-card")].filter(card => !card.classList.contains("hidden")).length;
  document.getElementById("menuCount").textContent = `${visibleCards} of ${Object.keys(foodPrices).length} items`;
}

function money(value) { return "₹" + value.toFixed(2); }

function filterMenu(event) {
  const term = event.target.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".food-card").forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(term);
    card.classList.toggle("hidden", !matches);
    if (matches) visible++;
  });
  document.getElementById("noFood").classList.toggle("hidden", visible !== 0);
  document.getElementById("menuCount").textContent = `${visible} of ${Object.keys(foodPrices).length} items`;
}

function placeOrder() {
  const entries = Object.entries(cart);
  if (!entries.length) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }
  const customerName = prompt("Please enter your name for the order:");
  if (customerName === null) return;
  if (!customerName.trim()) {
    alert("Name cannot be empty. Please try again.");
    return;
  }
  const confirmed = confirm(`Hello ${customerName.trim()}! Your total is ${document.getElementById("grandTotal").textContent}. Place this order?`);
  if (!confirmed) {
    document.getElementById("orderMessage").textContent = "Order cancelled. Your cart is unchanged.";
    return;
  }
  const orderId = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("orderMessage").textContent = `Thank you, ${customerName.trim()}! Order #${orderId} placed successfully.`;
  alert(`Order placed successfully, ${customerName.trim()}! Your order ID is #${orderId}.`);
  document.dispatchEvent(new CustomEvent("orderPlaced", {detail:{orderId, customerName:customerName.trim(), status:"Success"}}));
  console.log("Order placed:", {orderId, customerName:customerName.trim(), items:entries});
  cart = {};
  updateCart();
}

function setText(id, message) { document.getElementById(id).textContent = message; }

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
