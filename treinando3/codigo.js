function p() {
    var pedido = document.getElementById('nome').value
    var butao = document.getElementById('pe')
    butao.innerHTML = `Pedido de ${pedido} feito com sucesso!`
}
