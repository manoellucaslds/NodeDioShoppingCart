/*
    Adicionar item
    Deletar item
    Remover item
    Calcular total
*/
// -> Adicionar item
async function addItem(useCart, item){
    // -> verifica se tem o item no carrinho
    const index = useCart.findIndex(value => value.name === item.name); 
    
    // -> se não tiver, adiciona o item
    if(index === -1){
        useCart.push(item);
        
    }else{
        // -> se tiver incrementa quantidade e seu subtotal
        useCart[index].quantity += parseInt(item.quantity);
        useCart[index].subTotal = () => useCart[index].quantity * useCart[index].price
    }
    
}

// -> subtrair um item
async function deleteItem(useCart, nameItem) {
    
}

// -> remover o item do carrinho
async function removeItem(useCart, index) {
    
}

// -> calcula o total do carrinho
async function calcTotal(useCart) {
    const result =  useCart.reduce((value, item) => value + item.subTotal(),0);
    return result;
}

export {addItem, removeItem, deleteItem, calcTotal}