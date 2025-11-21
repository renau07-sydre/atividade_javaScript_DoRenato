function atividade(){
    var metros = prompt('Metros: ')
    var resultado = metros*100
    alert(metros+ ' metros é equivalente a ' +resultado+ 'cm')
}
function atividade2(){
let base = prompt('Base do quadrado: ')
let altura = prompt('Altura do quadrado: ')
alert('A área do quadrado é: ' + (base*altura))
}
function atividade3(){
    let horatrabalhadas = prompt('Horas trabalhadas: ')
    let valorhora = prompt('Valor por hora: ')*30
    alert('O salário é: ' + (horatrabalhadas*valorhora))
}
function atividade4(){
    let faenheit = prompt('Graus Faenheit: ')
    let celsius = (faenheit - 32) * 5/9
    alert(faenheit+ '°F é equivalente a ' +celsius+ '°C')
}  
function atividade5(){
    let numero1= prompt('Número 1: ')
    let numero2= prompt('Número 2: ')
    let numero3= prompt('Número 3: ')
    let letraA=(numero1*2)*(numero2/2)
    let letraB=(numero1*3)+numero3
    let letraC=numero3*numero3*numero3
    alert('Letra A: ' +letraA+ '\nLetra B: ' +letraB+ '\nLetra C: ' +letraC)

   
}  
function atividade6(){
    let altura = prompt('Altura da pessoa')
    let pesoideal = (72.7*altura)-58
    alert('O peso ideal é: ' +pesoideal+ 'kg')
}
function atividade7(){
    let grausCelsius = prompt('Graus Celsius: ')
    let faenheit = (grausCelsius * 9/5) + 32
    alert(grausCelsius+ '°C é equivalente a ' +faenheit+ '°F')
}
function atividade8(){
    let raiodocirculo = prompt('Raio do círculo: ')
    let areadocirculo = 3.14*(raiodocirculo*raiodocirculo)
    alert('A área do círculo é: ' +areadocirculo)
}  
function atividade9(){
    let nota1 = prompt('Nota 1: ')
    let nota2 = prompt('Nota 2: ')
    let nota3 = prompt('Nota 3: ')
    let media = (parseFloat(nota1) + parseFloat(nota2) + parseFloat(nota3)) / 3
    alert('A média é: ' +media)
}
function atividade10(){
    let numero1 = prompt('Número 1: ')
    let numero2 = prompt('Número 2: ')
    let soma = parseFloat(numero1) + parseFloat(numero2)
    alert('A soma é: ' +soma)}

