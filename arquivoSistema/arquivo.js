
var valorProduto = Number.parseFloat(prompt("Digite o valor do produto: "));
var valorRecebido = Number.parseFloat(prompt("Digite o valor recebido: "));
var troco = valorRecebido - valorProduto;


document.write(`Valor do produto: ${valorProduto.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})} <br>`);
document.write(`Valor recebido: ${valorRecebido.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL' })} <br><br>`)
document.write(`Troco: ${troco.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'})}`);