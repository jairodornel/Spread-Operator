/*

let n1 = [10,20,30];
let n2 = [45,33,22,89,90];
let n3 = [...n1 ] // copia o array 


console.log("n1 :" + n1);
console.log("n2 :" + n2);
console.log("n3 :" + n3); */ 


/*

let jogador1 = {Nome:"Jairo", Energia : 100 , Vidas: 3};
let jogador2 = {Nome:"Pedro", Energia : 100 , Vidas: 4}; 
let jodador3 = {...jogador1 , ...jogador2} 


console.log( jodador3) ;  */ 


/*

const  soma = (v1,v2,v3) => {
     return v1+v2+v3 
}

let valores = [20, 30 , 50] 

console.log (soma( ...valores ))  

*/ 


const objtt=document.getElementsByTagName("div")
const objtt1=[...document.getElementsByTagName("div")]

objtt1.forEach(element =>{
    element.innerHTML= "Cursos"
}); 

console.log(objtt) 
console.log(objtt1)  