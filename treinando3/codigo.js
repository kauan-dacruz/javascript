/*var contador = 0

function ma() {
    var msg = document.getElementById('msg')
    var ma = document.getElementById('+1')

    contador += 1
    msg.innerHTML = `Quantidade = ${contador} pizzas`

}

function me() {
    var msg = document.getElementById('msg')
    var me = document.getElementById('-1')

    contador -= 1
    msg.innerHTML = `Quantidade = ${contador} pizzas`
}

function final() {
    if (contador <=0) {
        document.getElementById('res').innerHTML = `Vc não selecionou a quantidade de pizzas!`
    } else {
        document.getElementById('res').innerHTML = `Vc pediu ${contador} pizza com sucesso!`
    }

}

function cor1() {
    document.getElementById('div1').style.backgroundColor = 'green'
}

function cor2() {
    document.getElementById('div1').style.backgroundColor = 'blue'
}

function cor3() {
    document.getElementById('div1').style.backgroundColor = 'red'
}*/

function texte() {
    var contador = 1

    while (contador <= 10) {
        console.log(`Texte ${contador} !`)
        contador++
    }
}



function treino() {
    var contador = 1
    do { 
        console.log(`Texte ${contador} !`)
        contador++
    } while (contador <= 10)
}

texte()
console.log('######')
treino()