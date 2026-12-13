
const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

const menu = {
  "1": { name: "Veg Burger", price: 99 },
  "2": { name: "Paneer Pizza", price: 199 },
  "3": { name: "Masala Dosa", price: 120 },
  "4": { name: "Veg Biryani", price: 160 },
  "5": { name: "Cold Coffee", price: 80 }
};

let selectedItem = null;
let quantity = 1;
let currentOrder = null;

function addMessage(message, sender) {
  const div = document.createElement("div");
  div.className = "message " + sender;
  div.textContent = message;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function showMenu() {
  addMessage(
    "🍽️ SPICEHUB MENU\n\n" +
    "1. Veg Burger - ₹99\n" +
    "2. Paneer Pizza - ₹199\n" +
    "3. Masala Dosa - ₹120\n" +
    "4. Veg Biryani - ₹160\n" +
    "5. Cold Coffee - ₹80\n\n" +
    "Type the item number to select.",
    "bot"
  );
}

function botReply(message) {
  const text = message.toLowerCase().trim();

  if (text === "hi" || text === "hello" || text === "hey") {
    addMessage(
      "Welcome to SpiceHub! 😍\n\n" +
      "1. View Menu 🍕\n" +
      "2. Place Order 🛒\n" +
      "3. Track Order 📦\n" +
      "4. Help",
      "bot"
    );
    return;
  }

  if (text === "1" || text === "menu") {
    showMenu();
    return;
  }

  if (text === "2" || text === "order") {
    showMenu();
    return;
  }

  if (menu[text]) {
    selectedItem = menu[text];

    addMessage(
      "You selected " + selectedItem.name +
      " (₹" + selectedItem.price + ").\n\n" +
      "How many would you like?",
      "bot"
    );
    return;
  }

  if (selectedItem) {
    const qty = Number(text);

    if (Number.isInteger(qty) && qty >= 1 && qty <= 20) {
      quantity = qty;
      const total = selectedItem.price * quantity;

      currentOrder = {
        id: "SH" + Date.now().toString().slice(-6),
        item: selectedItem.name,
        quantity: quantity,
        total: total,
        status: "Pending confirmation"
      };

      addMessage(
        "🛒 ORDER SUMMARY\n\n" +
        "Item: " + currentOrder.item + "\n" +
        "Quantity: " + quantity + "\n" +
        "Total: ₹" + total + "\n\n" +
        "Type CONFIRM to place your order.",
        "bot"
      );
      return;
    }

    addMessage("Please enter a quantity between 1 and 20.", "bot");
    return;
  }

  if (text === "confirm") {
    if (!currentOrder) {
      addMessage("Please select an item first. Type MENU.", "bot");
      return;
    }

    currentOrder.status = "Confirmed";

    addMessage(
      "🎉 Your demo order is confirmed!\n\n" +
      "Order ID: " + currentOrder.id + "\n" +
      "Item: " + currentOrder.item + "\n" +
      "Quantity: " + currentOrder.quantity + "\n" +
      "Total: ₹" + currentOrder.total + "\n\n" +
      "Thank you for choosing SpiceHub! ❤️\n\n" +
      "Type TRACK to check your order.",
      "bot"
    );

    return;
  }

  if (text === "3" || text === "track" || text === "track order") {
    if (!currentOrder) {
      addMessage("No demo order found. Type MENU to start ordering.", "bot");
    } else {
      addMessage(
        "📦 ORDER STATUS\n\n" +
        "Order ID: " + currentOrder.id + "\n" +
        "Status: " + currentOrder.status,
        "bot"
      );
    }
    return;
  }

  if (text === "4" || text === "help") {
    addMessage(
      "I can help you with:\n\n" +
      "MENU - View food menu\n" +
      "ORDER - Place an order\n" +
      "TRACK - Track your order\n" +
      "HELP - Get assistance",
      "bot"
    );
    return;
  }

  addMessage(
    "Sorry, I didn't understand that. 😅\n\n" +
    "Try typing MENU, ORDER, TRACK or HELP.",
    "bot"
  );
}

function sendMessage() {
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  botReply(message);
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendMessage();
});
