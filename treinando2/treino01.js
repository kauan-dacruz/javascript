function passandomouse(){
    var n1 = document.getElementById('corpo')
    n1.style.background = 'yellow'
}

function clicar(){
    var n1 = document.getElementById('corpo')
    n1.style.background = 'green'
}

function sair(){
    var n1 = document.getElementById('corpo')
    n1.style.background = 'red'
}

function teclapre(){
    var n1 = document.getElementById('corpo')
    n1.style.backgroundColor = 'blue'
}

function formulario() {
    var idade = document.getElementById('idade')
    var botao = document.getElementById('butao')
    var res = document.getElementById('res')

    var valor = Number(idade.value)
    if (valor >= 18 && valor <= 100) {
        res.innerHTML = `Vc tem ${valor} anos, Maior de idade`
    } else if (valor >= 1 && valor <= 17) {
        res.innerHTML = `Vc tem ${valor} anos, Menor de idade.`
    } else {
        window.alert('Erro! Informe sua idade exata.')
    }

}