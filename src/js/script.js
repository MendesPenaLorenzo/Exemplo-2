// DECLARAÇÕES DE VARIAVEIS
//VAR, LET E CONST

var nome="Fiap";
console.log(nome);
var nome="Dev";
console.log(nome);

if(true){
    var avatar="Fiapinho";
}

console.log(avatar);

//let
let exemplo1 = "Olá, Dev-Let";
console.log(exemplo1)

//const
const exemplo2 = "Olá, Dev-Const";
console.log(exemplo2);

//int e typeof
let exemplo3 = 20;
console.log(typeof exemplo3);

//booleano e typeof
let exemplo4 = true;
console.log(typeof exemplo4);

//objeto
let exemplo5 = {nome:"fiap"};
console.log(exemplo5);

//array
let exemplo6 = ["PHP", "JAVA", "HTML", 20];
console.log(exemplo6);

//valor indefinido
let exemplo7;
console.log(exemplo7);

//valor null
let exemplo8 = null;
console.log(exemplo8);

//OPERADORES ARITIMÉTICOS
const valor1 = 20;
const valor2 = 10;
console.log(valor1 + valor2);
console.log(valor1 - valor2);
console.log(valor1 * valor2);
console.log(valor1 / valor2);

//OPERADORES LÓGICOS
const valor3 = 40;
const valor4 = 20;

console.log(valor3 > valor4);
console.log(valor3 < valor4);
console.log(valor3 > valor4 && valor4 < 0);
console.log(valor3 == valor4 || valor4 > 10);

// OPERADORES DE COMPARAÇÃO

//COMPARA OS VALORES
console.log(valor3 == valor4);

//COMPARA OS VALORES E CONFERE O TIPO
console.log(valor3 === valor4);

/*

		Utilizando as variáveis p (preço do produto) e  v(valor do desconto), crie uma nova variável 
chamada precoFinal que subtraia o desconto do preço e exiba o resultado.		
*/

const p = 40;
const v = 0.8;
const precoFinal = p - (p*v);
console.log(precoFinal);

//ESTRUTURAS CONDICIONAIS

// if
if(true){
    console.log("verdadeiro");
}

let nome2 = "Fiap";

//if/else
if(nome2 == "Fiap"){
    console.log("nome correto!");
}
else{
    console.log("nome errado!");
}

//if,if else, else encadeado/aninhado

let idade = 13;

if(idade <=13){
    console.log("É uma criança!");
}
else if(idade > 13 && idade < 18){
    console.log("É um adolescente!");
}
else{
    console.log("É um adulto!");
}

//SWITCH CASE = match case

let times = "corinthians";

switch(times){
    case "corinthians":
        console.log("Um time de tradição");
        break;
    case "sao paulo":
        console.log("sem tradição");
        break;
    case "palmeiras":
        console.log("sem mundial");
        break;
    //default = case _
    default:
        console.log("nenhuma das opções(santos)");
}

//condicional ternaria

let numero = 100;
let resultado = numero == 100? "Certo":"Errado"; // : = if e else resumido
console.log(resultado);

let usuario = "Fiap";
let usuariologado = usuario == "Fiap"? "logado com sucesso":"usuario invalido";
console.log(usuariologado);