// ======================================
// NAVIDAD PARA HANNAH ❤️
// ======================================

// Elementos principales

const scene = document.getElementById("scene");

const treeStar = document.getElementById("treeStar");

const startButton = document.getElementById("startButton");

const intro = document.getElementById("intro");

const instruction = document.getElementById("instruction");

const ornaments = document.querySelectorAll(".ornament");

const counter = document.getElementById("counter");

const messageModal = document.getElementById("messageModal");

const messageText = document.getElementById("messageText");

const closeMessage = document.getElementById("closeMessage");

const gift = document.getElementById("gift");

const giftInstruction = document.getElementById("giftInstruction");

const letter = document.getElementById("letter");

const letterInstruction = document.getElementById("letterInstruction");

const letterModal = document.getElementById("letterModal");

const finishLetter = document.getElementById("finishLetter");

const finalScene = document.getElementById("finalScene");


// ======================================
// MENSAJES DE LAS CINCO ESFERAS
// ======================================

const messages = [

    "Me gustan tus ojos tan brillantes y tus lindos labios.",

    "Me gusta tu cálida sonrisa y la forma en que te sonrojas cada que intento abrazarte.",

    "Me gusta la persona que eres y la persona que quieres ser. Me gusta la Hannah tan brillante de hoy y me gustará la mejor intérprete del mundo mañana.",

    "Me gusta que tu corazón está lleno y aun así tienes espacio para pensar en los demás, ser empática y tan compasiva.",

    "Me gusta la forma en la que se ilumina tu carita cuando pones las flores tan cerca de ti."

];


// ======================================
// VARIABLES DE PROGRESO
// ======================================

let discovered = 0;

let currentOrnament = null;

let giftOpened = false;

let letterOpened = false;

let endingStarted = false;


// ======================================
// ACTUALIZAR CONTADOR
// ======================================

function updateCounter() {

    counter.textContent =
        `${discovered} de 5 descubiertas`;

}


// ======================================
// ESCENA INICIAL
// ======================================

startButton.addEventListener("click", () => {

    intro.style.display = "none";

    scene.classList.add("zoomed");

    instruction.classList.add("visible");

});


// ======================================
// SELECCIONAR ESFERAS
// ======================================

ornaments.forEach((ornament) => {

    ornament.addEventListener("click", () => {

        // Evitar seleccionar una esfera repetida

        if (ornament.classList.contains("selected")) {
            return;
        }

        // Evitar abrir varias ventanas al mismo tiempo

        if (messageModal.classList.contains("visible")) {
            return;
        }

        currentOrnament = ornament;

        const messageIndex =
            Number(ornament.dataset.message);

        messageText.textContent =
            messages[messageIndex];

        messageModal.classList.add("visible");

    });

});


// ======================================
// CERRAR MENSAJE
// ======================================

closeMessage.addEventListener("click", () => {

    if (!currentOrnament) {
        return;
    }

    // Marcar esfera como descubierta

    if (!currentOrnament.classList.contains("selected")) {

        currentOrnament.classList.add("selected");

        currentOrnament.setAttribute("disabled", "true");

        discovered++;

        updateCounter();

    }

    messageModal.classList.remove("visible");

    currentOrnament = null;


    // ==================================
    // CUANDO SE DESCUBREN LAS CINCO
    // ==================================

    if (discovered === 5) {

        setTimeout(() => {

            // Ocultar instrucciones

            instruction.classList.remove("visible");

            // Alejar cámara

            scene.classList.remove("zoomed");


            // Esperar a que termine el movimiento

            setTimeout(() => {

                gift.classList.add("visible");

                giftInstruction.classList.add("visible");

            }, 1900);

        }, 600);

    }

});


// ======================================
// ABRIR REGALO
// ======================================

gift.addEventListener("click", () => {

    if (giftOpened) {
        return;
    }

    giftOpened = true;

    // Ocultar regalo

    gift.style.opacity = "0";

    gift.style.pointerEvents = "none";

    giftInstruction.classList.remove("visible");


    // Mostrar carta física

    setTimeout(() => {

        gift.style.display = "none";

        letter.classList.add("visible");

        letterInstruction.classList.add("visible");

    }, 900);

});


// ======================================
// SELECCIONAR CARTA
// ======================================

letter.addEventListener("click", () => {

    if (letterOpened) {
        return;
    }

    letterOpened = true;

    // Ocultar instrucción

    letterInstruction.classList.remove("visible");


    // Abrir carta

    setTimeout(() => {

        letterModal.classList.add("visible");

    }, 400);

});


// ======================================
// TERMINAR CARTA
// ======================================

finishLetter.addEventListener("click", () => {

    if (endingStarted) {
        return;
    }

    endingStarted = true;

    // Cerrar carta

    letterModal.classList.remove("visible");

    letter.classList.remove("visible");

    // Ocultar instrucciones

    letterInstruction.classList.remove("visible");

    giftInstruction.classList.remove("visible");

    instruction.classList.remove("visible");


    // Esperar a que se cierre la carta

    setTimeout(() => {

        letter.style.display = "none";


        // Oscurecer la cabaña

        scene.classList.add("ending");


        // Mostrar mensaje final

        finalScene.classList.add("visible");


        // ==================================
        // APARICIÓN DE LA ESTRELLA
        // ==================================

        // Pequeña pausa para crear expectativa

        setTimeout(() => {

            treeStar.classList.add("bright");

        }, 700);

    }, 1000);

});


// ======================================
// INICIO LIMPIO
// ======================================

updateCounter();