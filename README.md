# CampusBite — Interactive JavaScript Lab Task 03

CampusBite is a responsive campus-canteen demo website made with **HTML, CSS and vanilla JavaScript**. It is designed to demonstrate the JavaScript lab concepts through working examples rather than static screenshots.

## Files

- `index.html` — all page sections, forms, buttons and menu items.
- `style.css` — colours, layout, responsive design and interactive states.
- `script.js` — event handling, demonstrations, cart calculations and demo checkout.

## How to run

1. Extract `Interactive-JS-Lab.zip`.
2. Open the extracted `Interactive-JS-Lab` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension and click **Go Live**.
4. Keep all three files (`index.html`, `style.css`, `script.js`) in the same folder. Do not rename them unless you also update the file links in `index.html`.

No npm installation, framework, database or server is required. The cart and checkout are browser-side demonstrations; no real payment or order is sent to a canteen.

## What works

### 1. Variables and scope
- **Explore Variables** runs `var`, `let` and `const` examples.
- **Explore Scope** demonstrates global, function, block and lexical scope.
- Open browser Developer Tools → **Console** to see the logged values.

### 2. Functions
Each function card runs a demonstration and displays its result:
- Function declaration — item total.
- Function expression — GST calculation.
- Arrow function — discount calculation.
- Anonymous function — click callback.
- IIFE — immediate initialization.
- Parameters and return — sample bill.

### 3. Events
- Mouse target: hover, leave, click and double-click.
- Keyboard field: displays the last key pressed.
- Live search field: filters the sample food names.
- Name form: demonstrates focus, blur and submit events.

### 4. Event handling and triggers
- DOM property and `addEventListener()` examples.
- Remove Listener / Restore Listener lets you test both states.
- Trigger Event programmatically clicks the custom-event button.
- Auto Add to Cart programmatically activates the Veg Fried Rice Add button.
- Generate Custom Event dispatches a custom event and shows a notification.
- Inline Event Demo demonstrates an inline event handler.

### 5. Popup boxes
Buttons demonstrate JavaScript `alert()`, `confirm()` and `prompt()`.

### 6. Menu, cart and checkout
- Search menu items.
- Add items; increase, decrease or remove quantities.
- Cart count, subtotal, 5% GST, 10% sample discount and total update automatically.
- Place Order asks for a customer name and confirmation, displays a demo order number, then clears the cart.
- Checkout is only a front-end simulation; it does not accept payment or transmit orders.

## Notes

- The food menu uses sample items and prices.
- Food imagery/fonts may need an internet connection if loaded from external services; core page functionality does not depend on them.
- If a button appears not to work, check that `script.js` is in the same folder as `index.html`, then refresh the page and check the browser Console for errors.
