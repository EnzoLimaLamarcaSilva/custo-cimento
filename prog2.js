let resposta = document.getElementById('resposta')

function calcularCusto(volTotal){
    let preco = 4
    return volTotal*preco
    
}

function calcularRet(comprimento,altura,largura){
    return comprimento*largura*altura
}

function calcularSilo(volCil,volCone){
    return volCil + volCone
}

function calcularVolumeCone(raio,altura){
    const pi = 3.1415927
    return (1/3)*pi*(raio*raio)*altura
}

function calcularVolumeCil(raio,altura){
    const pi = 3.1415927
    return pi*(raio*raio)*altura
}

function principal(){
    let tipo = document.getElementById('tipo').value
    let comprimento = Number(document.getElementById('comprimento').value)
    let largura = Number(document.getElementById('largura').value)
    let alturaRet = Number(document.getElementById('alturaRet').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)
    let alturaCone = Number(document.getElementById('alturaCone').value)
    let raio = Number(document.getElementById('raio').value)

    resposta.innerHTML = ``
    
    if(tipo === 'retangular'){
        let volRet = calcularRet(comprimento,alturaRet,largura)
        let custo = calcularCusto(volRet)
        console.log(`O custo total do cimento para um volume ${volRet.toFixed(2)} m³ é de R$ ${custo.toFixed(2)}`)
        resposta.innerHTML += `O custo total do cimento para um volume ${volRet.toFixed(2)} m³ é de R$ ${custo.toFixed(2)} <br>`
    }else if(tipo === 'silo'){
        
        let volCil = calcularVolumeCil(raio,alturaCil)
        let volCone = calcularVolumeCone(raio,alturaCone)
        let volSilo = calcularSilo(volCil,volCone)
        let custo = calcularCusto(volSilo)
        console.log(`O custo total do cimento para um volume ${volSilo.toFixed(2)} m³ é de R$ ${custo.toFixed(2)}`)
        resposta.innerHTML += `O custo total do cimento para um volume ${volSilo.toFixed(2)} m³ é de R$ ${custo.toFixed(2)} <br>`
    }else{
        console.log(`O tipo do volume selecionado não existe! Faça de novo`)
        resposta.innerHTML += `O tipo do volume selecionado não existe! Faça de novo`
    }

}


