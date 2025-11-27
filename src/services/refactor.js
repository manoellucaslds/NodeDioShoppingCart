import { createItem, shopItens } from "./services/item.js";
import promptSync from "prompt-sync";
import * as messageLog from "./services/messageLog.js";
import * as cartOptions from "./services/cart.js";

// --- Configuration and State ---
const prompt = promptSync();
const cart = [];
const OPTIONS = [
  "START_MENU",
  "ADD_ITEM",
  "REMOVE_ITEM",
  "DELETE_ITEM",
  "LIST_CART",
];
let status = "START_MENU";

console.log("Welcome to the your virtual shop 🛒");

// --- Input Handling Utility ---

/**
 * Prompts the user for input and validates it against a set of rules.
 * @param {string} promptMessage The message to display to the user.
 * @param {function(string): boolean} validator A function that returns true if the input is valid.
 * @param {string} errorMessage The message to display on invalid input.
 * @returns {Promise<string>} The valid input as a string.
 */
async function getValidInput(promptMessage, validator, errorMessage = "Invalid option ❌") {
  let input;
  do {
    input = await prompt(promptMessage);
    if (validator(input)) {
      return input;
    }
    console.log(errorMessage);
  } while (true);
}

// --- Menu Handlers ---

/**
 * Handles the START_MENU state.
 * @returns {string} The next state/status.
 */
async function handleStartMenu() {
  const optionStartMenuStr = await getValidInput(
    messageLog.startMenu(),
    (input) => {
      const option = parseInt(input);
      return !isNaN(option) && option >= 0 && option < OPTIONS.length;
    }
  );
  const optionIndex = parseInt(optionStartMenuStr);
  return OPTIONS[optionIndex];
}

/**
 * Handles the ADD_ITEM state.
 * @returns {string} The next state/status (always START_MENU on exit).
 */
async function handleAddItem() {
  const optionAddItemStr = await getValidInput(
    messageLog.addItemMenu(),
    (input) => {
      const option = parseInt(input);
      // Valid options are 0 (return to menu) or 1 to shopItens.length (valid product index)
      return !isNaN(option) && option >= 0 && option <= shopItens.length;
    }
  );

  const optionAddItem = parseInt(optionAddItemStr);

  // Option 0: return to main menu
  if (optionAddItem === 0) {
    return "START_MENU";
  }

  // Get and validate quantity
  const quantityStr = await getValidInput(
    "what is the quantity? ",
    (input) => {
      const qty = parseFloat(input);
      return !isNaN(qty) && qty > 0;
    },
    "Quantity must be a positive number ❌"
  );
  const quantity = parseFloat(quantityStr);

  const selectedItem = shopItens[optionAddItem - 1];
  const item = await createItem(
    selectedItem.nome,
    quantity,
    parseFloat(selectedItem.preco)
  ); // Keep original float for calculation, apply fixed only on display if needed

  cartOptions.addItem(cart, item);
  console.log(`Product "${selectedItem.nome}" added to cart! ✅`);
  return "START_MENU";
}

/**
 * Handles REMOVE_ITEM logic (decrement quantity or delete if quantity is 1).
 * @returns {string} The next state/status (always START_MENU).
 */
async function handleRemoveItem() {
  if (cart.length === 0) {
    console.log("The cart is empty ⚠️\n");
    return "START_MENU";
  }

  await messageLog.listCart(cart);

  const optionRemoveItemStr = await getValidInput(
    "From which item do you want to remove an unit? (0 to cancel) ",
    (input) => {
      const option = parseInt(input);
      return !isNaN(option) && option >= 0 && option <= cart.length;
    }
  );
  const optionRemoveItem = parseInt(optionRemoveItemStr);

  if (optionRemoveItem === 0) {
    return "START_MENU"; // Cancel/Go back
  }

  const itemIndex = optionRemoveItem - 1;
  const item = cart[itemIndex];

  if (item.quantity === 1) {
    // Remove the item completely
    cart.splice(itemIndex, 1);
    console.log(`Last unit of "${item.nome}" removed. Item deleted from cart. ✅`);
  } else {
    // Decrement the quantity
    item.quantity--;
    console.log(`One unit of "${item.nome}" removed. New quantity: ${item.quantity} ✅`);
  }

  await messageLog.listCart(cart);
  return "START_MENU";
}

/**
 * Handles DELETE_ITEM logic (remove item completely).
 * @returns {string} The next state/status (always START_MENU).
 */
async function handleDeleteItem() {
  if (cart.length === 0) {
    console.log("The cart is empty ⚠️\n");
    return "START_MENU";
  }

  await messageLog.listCart(cart);

  const optionDeleteItemStr = await getValidInput(
    "Which item do you wish to cancel completely? (0 to cancel) ",
    (input) => {
      const option = parseInt(input);
      return !isNaN(option) && option >= 0 && option <= cart.length;
    }
  );
  const optionDeleteItem = parseInt(optionDeleteItemStr);

  if (optionDeleteItem === 0) {
    return "START_MENU"; // Cancel/Go back
  }

  const itemIndex = optionDeleteItem - 1;
  const itemName = cart[itemIndex].nome; // Get name before splicing
  
  // Remove the item from the cart
  cart.splice(itemIndex, 1);
  
  console.log(`Item "${itemName}" removed completely from cart. ✅`);
  await messageLog.listCart(cart);

  return "START_MENU";
}

/**
 * Handles LIST_CART state.
 * @returns {string} The next state/status (always START_MENU).
 */
async function handleListCart() {
  if (cart.length === 0) {
    console.log("The cart is empty ⚠️\n");
  } else {
    await messageLog.listCart(cart);
  }
  return "START_MENU";
}

// Map status strings to handler functions
const menuHandlers = {
  START_MENU: handleStartMenu,
  ADD_ITEM: handleAddItem,
  REMOVE_ITEM: handleRemoveItem,
  DELETE_ITEM: handleDeleteItem,
  LIST_CART: handleListCart,
};

// --- Main Loop (Refactored) ---

while (true) {
  // Check if the current status has a registered handler
  if (menuHandlers[status]) {
    // Call the appropriate handler function and update the status
    status = await menuHandlers[status]();
  } else {
    console.error(`ERROR: Unhandled status state: ${status}`);
    status = "START_MENU"; // Fallback to safe state
  }
}