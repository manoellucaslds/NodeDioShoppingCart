import { createItem, shopItens } from "./services/item.js";
import promptSync from "prompt-sync";
import * as messageLog from "./services/messageLog.js";
import * as cartOptions from "./services/cart.js";

const prompt = promptSync();
const cart = [];
const options = [
  "START_MENU",
  "ADD_ITEM",
  "REMOVE_ITEM",
  "DELETE_ITEM",
  "LIST_CART",
];
let status = "START_MENU";

console.log("Welcome to the your virtual shop 🛒");

//Menu de opcoes
while (true) {
  switch (status) {
    case "START_MENU":
      let optionStartMenu = await prompt(messageLog.startMenu());
      if (optionStartMenu < 0 || optionStartMenu > 4) {
        console.log("Invalid option ❌");
      } else {
        status = options[optionStartMenu];
      }
      break;

    case "ADD_ITEM":
      let optionAddItem = await prompt(messageLog.addItemMenu());
      if (optionAddItem > shopItens.length) {
        console.log("Invalid option ❌");
      } else if (optionAddItem > 0 && optionAddItem <= shopItens.length) {
        let quantity = await prompt("what is the quantity?");

        if (quantity > 0) {
          const item = await createItem(
            shopItens[optionAddItem - 1].nome,
            parseFloat(quantity),
            parseFloat(shopItens[optionAddItem - 1].preco).toFixed(2)
          );
          cartOptions.addItem(cart, item);
          console.log("product added to cart!");
        } else {
          console.log("Invalid option ❌");
        }
      } else if (optionAddItem == 0) {
        status = options[optionAddItem];
      }
      break;

    case "REMOVE_ITEM":
      if (cart.length > 0) {
        await messageLog.listCart(cart);
        let optionRemoveItem = await prompt(
          "From which item do you want to remove the item?"
        );
        if (optionRemoveItem < 1 && optionRemoveItem > cart.length) {
          console.log("Invalid option ❌");
        } else if (optionRemoveItem == 0) {
          status = options[optionRemoveItem];
        } else {
          if (cart[optionRemoveItem - 1].quantity == 1) {
            //remove o item do carrinho
            cart.splice(optionRemoveItem - 1, 1);
          } else {
            cart[optionRemoveItem - 1].quantity--;
            console.log("item removed ✅");
            await messageLog.listCart(cart);
          }
        }
      } else {
        console.log("the cart is empty ⚠️\n");
        status = options[0];
      }
      break;
    case "DELETE_ITEM":
      if (cart.length > 0) {
        await messageLog.listCart(cart);
        let optionDeleteItem = await prompt(
          "Which item do you wish to cancel?"
        );
        if (optionDeleteItem < 1 && optionDeleteItem > cart.length) {
          console.log("Invalid option ❌");
        } else if (optionDeleteItem == 0) {
          status = options[0];
        } else {
          //remove o item do carrinho
          cart.splice(optionDeleteItem - 1, 1);
          await messageLog.listCart(cart);
        }
        
      }else{
        console.log("the cart is empty ⚠️\n");
        status = options[0];
      }
      break;
    case "LIST_CART":
      await messageLog.listCart(cart);
      status = options[0];
      break;
  }
}

//console.log(`Our products:\n${shopItens.map((value, key)=> `${key + 1} -- ${value.nome}\n`).join("")}`);
