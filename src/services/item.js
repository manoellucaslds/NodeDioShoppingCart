//itens da loja
const shopItens = [
  { nome: "Smartphone X", preco: 1500.00 },
  { nome: "Notebook Gamer", preco: 4800.00 },
  { nome: "Fone de Ouvido Bluetooth", preco: 350.50 },
  { nome: "Smartwatch Modelo Z", preco: 950.00 },
  { nome: "Câmera DSLR Profissional", preco: 6200.75 },
  { nome: "Mouse Óptico Ergonômico", preco: 75.99 },
  { nome: "Teclado Mecânico RGB", preco: 450.00 },
  { nome: "Monitor Ultra Wide 34''", preco: 2100.90 },
  { nome: "Caixa de Som Portátil", preco: 189.99 },
  { nome: "Tablet 10 Polegadas", preco: 1250.00 },
  { nome: "Console de Última Geração", preco: 3999.00 },
  { nome: "Carregador Portátil 20000mAh", preco: 120.00 },
  { nome: "Headset Gamer com Microfone", preco: 280.50 },
  { nome: "Webcam Full HD", preco: 99.90 },
  { nome: "Roteador Dual Band Wi-Fi 6", preco: 320.00 },
  { nome: "Cartão de Memória 128GB", preco: 85.00 },
  { nome: "Mochila para Notebook", preco: 155.50 },
  { nome: "Cabo HDMI 4K", preco: 45.00 },
  { nome: "Ring Light para Vídeos", preco: 110.00 },
  { nome: "Pendrive 64GB USB 3.0", preco: 55.99 }
];

// -> cria o item no carrinho
async function createItem(name, quantity, price) {
    return {
        name,
        quantity,
        price,
        subTotal: () => quantity * price
    }
}


export {createItem,shopItens };