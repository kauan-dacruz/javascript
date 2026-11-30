function treino1() {
    var n1 = 6

    if (n1 < 18) {
        console.log('Menor de idade')
    } else if (n1 > 18 && n1 <60) {
        console.log('Adulto')
    } else {
        console.log('Idoso')
    }
}

function treino2() {
    var sorteio = 7

    if (sorteio < 7) {
        console.log('Reprovado')
    } else {
        console.log('Aprovado')
    }

}

function treino3() {
    var agora = new Date()

    var texte = agora.getDay()
    
    switch (texte) {
        case 0:
            console.log('Domingo')
            break
        case 1:
            console.log('Segunda')
            break
        case 2:
            console.log('Terça')
            break
        case 3:
            console.log('Quarta')
            break
        case 4:
            console.log('Quinta')
            break
        case 5:
            console.log('Sexta')
            break
        case 6:
            console.log('Sabado')
            break
        default:
            console.log('Erro!')
        
    }
}

function treino4(){
    var n1 = 10

    switch (n1) {
        
    }
}