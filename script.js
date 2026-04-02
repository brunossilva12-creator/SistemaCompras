function comprarProdutos(){
    let quantidade;
    let nomeProduto;
    let precoProduto;

    let pedido = document.querySelector("input[name='produto']:checked");

    if(!pedido){
        alert('Selecione um produto!');
        return;
}
quantidade = parseInt(prompt("Digite a quantidade"));
    if(!quantidade || quantidade <= 0){
        alert('Quantidade inválida digite um número maior que 0');
        return;
    }
     switch(pedido.value){
            case "0":
            nomeProduto = 'Desentupidor';
            precoProduto = 12.00;
            break;
            case "1":
            nomeProduto = 'Saco de arroz 500g';
            precoProduto = 18.50;
            break;
            case "2":
            nomeProduto = 'Miojo galinha caipira';
            precoProduto = 3.50;
            break;
            case "3":
            nomeProduto = 'Racção de cachorro';
            precoProduto = 11.00;
            break
            case "4":
            nomeProduto = 'Papel higiênico pague 10 leve 12';
            precoProduto = 29.50;
            break;
            default:
                alert('Invalido!');
            break;
    }
    let totalCompra = precoProduto * quantidade;
    
    alert(` Produto: ${nomeProduto}\n Quantidade: ${quantidade}\n Preço unitário: ${precoProduto.toFixed(2)}\n Total: ${totalCompra.toFixed(2)}`);
}