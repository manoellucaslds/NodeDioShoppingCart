import { shopItens } from "./item.js";
import { calcTotal } from "./cart.js";

async function startMenu() {
  console.log(
    "What would you like to do?" +
      "\n1 - add item " +
      "\n2 - remove item" +
      "\n3 - Delete item" +
      "\n4 - List cart\n"
  );
}

async function addItemMenu() {
  console.log(
    "Which product would you like to add to your cart?\n" +
      shopItens
        .map(
          (value, key) => `${key + 1} - ${value.nome} -- R$ ${value.preco}\n`
        )
        .join("") +
      `0 - Voltar par o menu anterior`
  );
}

async function listCart(useCart) {
  console.log("My cart🛒: ");
  if (useCart.length > 0) {
    useCart.map((value, key) => {
      console.log(
        `${key + 1} - ${value.name} quant: ${value.quantity} price: ${
          value.price
        } subtotal: ${value.subTotal()}\n`
      );
    });
    console.log(`Total: R$ ${await calcTotal(useCart)}`);
  } else {
    console.log("the cart is empty ⚠️\n");
  }
}

export { startMenu, addItemMenu, listCart };
