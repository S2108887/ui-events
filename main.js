/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

const frontendLink = document.querySelector('a[href="#frontend"]')

const scaleAnimationHandler = makeSimpleToggleFunction("scaleAnimation")
frontendLink.addEventListener("click", scaleAnimationHandler)
frontendLink.addEventListener("animationend", scaleAnimationHandler)

const andLink = document.querySelector('a[href="#and"]')
const translateAnimationHandler = makeSimpleToggleFunction("translateAnimation")
andLink.addEventListener("click", translateAnimationHandler)
andLink.addEventListener("animationend", translateAnimationHandler)

const developmentLink = document.querySelector('a[href="#development"]')
const shakeAnimationHandler = makeSimpleToggleFunction("shakeAnimation")
developmentLink.addEventListener("dblclick", shakeAnimationHandler)
developmentLink.addEventListener("animationend", shakeAnimationHandler)

const sprint5Link = document.querySelector('a[href="#sprint-5"]')
const colorAnimationHandler = makeSimpleToggleFunction("rainbowAnimation")
sprint5Link.addEventListener("focus", colorAnimationHandler)
sprint5Link.addEventListener("blur", colorAnimationHandler)


function makeSimpleToggleFunction(className) {
  return function(event) {
    event.target.classList.toggle(className)
  }
}