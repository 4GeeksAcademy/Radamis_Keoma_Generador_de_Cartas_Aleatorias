import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  const carta = document.querySelector('.card');
  carta.addEventListener('click', clicar)
  function clicar(){
  var mouse = setInterval (function(){
      
  const simboloUp = document.querySelector('#ElUp');
  const simboloCentre = document.querySelector('#ElCentre');
  const simboloDown = document.querySelector('#ElDown');
  const nipes = ["♦", "♥", "♠", "♣"];
  const numeros = ["A", "2","3", "4","5", "6","7", "8","9", "10","J", "Q","K"];
  const randomNipe = nipes[Math.floor(Math.random() * nipes.length)];
  const randomNumero = numeros[Math.floor(Math.random() * numeros.length)];
  simboloUp.innerHTML = randomNipe;
  simboloDown.innerHTML = randomNipe;
  simboloCentre.innerHTML = randomNumero;

  if (randomNipe === "♦" || randomNipe === "♥") {
    simboloUp.style.color = "#E03A1B";
    simboloDown.style.color = "#E03A1B";
    simboloCentre.style.color = "#E03A1B";
  }
  else if (randomNipe === "♠" || randomNipe === "♣") {

    simboloUp.style.color = "#000000ff";
    simboloDown.style.color = "#000000ff";
    simboloCentre.style.color = "#020202ff";
  };
  
  }, 1000);
  carta.addEventListener('dblclick', clicar)
  function clicar(){
    setInterval (function(){
      clearInterval(mouse);
    },);
  };
  }

  

};
