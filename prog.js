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
    let tipo = 'silo'
    let comprimento = 2
    let largura = 2
    let alturaRet = 2
    let alturaCil = 3
    let alturaCone = 4
    let raio = 3
    
    if(tipo === 'retangular'){
        let volRet = calcularRet(comprimento,alturaRet,largura)
        let custo = calcularCusto(volRet)
        console.log(`O custo total do cimento para um volume ${volRet.toFixed(2)} m³ é de R$ ${custo.toFixed(2)}`)
    }else if(tipo === 'silo'){
        
        let volCil = calcularVolumeCil(raio,alturaCil)
        let volCone = calcularVolumeCone(raio,alturaCone)
        let volSilo = calcularSilo(volCil,volCone)
        let custo = calcularCusto(volSilo)
        console.log(`O custo total do cimento para um volume ${volSilo.toFixed(2)} m³ é de R$ ${custo.toFixed(2)}`)
    }else{
        console.log(`O tipo do volume selecionado não existe! Faça de novo`)
    }

}

principal()
