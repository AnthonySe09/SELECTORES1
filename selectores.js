//DEFINIR VARIABLES CON LOS OBJETOS A MANIPULAR
const btnClick = document.getElementById("btnclic")
const btndobleclic = document.getElementById("btndobleclic")
const pasarMouse = document.getElementById("pasarmouse")
const clickDerecho = document.getElementById("clickderecho")
//METODO ADD.EVENTLISTENER  , lista bde evenbtos de mouse y teclado

btnClick.addEventListener("click", () => {
    alert("Oprimiste el boton click 🧠")
})

btndobleclic.addEventListener("dblclick", () =>{
    alert("realizaste dos veces click")
})

pasarMouse.addEventListener("mouseover", () => {
    alert("pasaste el mouse")
})

clickDerecho.addEventListener("contextmenu", () => {
    alert("Oprimiste click derecho 🌷")
})

//CAMBIAR ID
const eventosId = document.getElementById("eventos_id")
const btnCambiarId = document.getElementById("evento_btnId")

btnCambiarId.addEventListener("click", ()=>{
    
    eventosId.textContent="actividades de la semana"
} )

const eventoClass = document.getElementsByClassName("evento_class")
const eventoBtnClass= document.getElementById("evento_btnclass")

eventoBtnClass.addEventListener("click", () => {
    for (let i = 0; i<eventoClass.length;i++)

        eventoClass[i].textContent = "Actividad " + i + " Finalizada"
})

//QUERYSELECTOR NAS BUEVO QUE EL

const titulo = document.querySelector("#titulo")
const btnQuery = document.getElementById("evento_querySelector")

btnQuery.addEventListener("click", () => {
    titulo.textContent = "Mis actividades de la semana"
})

//CAMBIAR TODOS LOS LABE CON QUERY SELECTOR ALL

const evento_class = document.querySelectorAll(".evento_class")
const eventoQueryAll = document.getElementById("evento_queryAll")

eventoQueryAll.addEventListener("click", () => {
     for (let i = 0; i<eventoClass.length;i++)

        eventoClass[i].textContent = "Actividad " + i + " Cambiada 😍   "
})