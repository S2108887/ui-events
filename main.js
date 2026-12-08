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
designLink.addEventListener('animationend', makeAnimationStopHandler("jump", jumpHandler))




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

//Interactie bij kopje "Frontend"
const frontendLink = document.querySelector('a[href="#frontend"]')
const scaleAnimationHandler = makeSimpleToggleFunction("scaleAnimation")
frontendLink.addEventListener("click", scaleAnimationHandler)
frontendLink.addEventListener("animationend", makeAnimationStopHandler("scale", scaleAnimationHandler))

//Interactie bij kopje "&"
const andLink = document.querySelector('a[href="#and"]')
const translateAnimationHandler = makeSimpleToggleFunction("translateAnimation")
andLink.addEventListener("click", translateAnimationHandler)
andLink.addEventListener("animationend", makeAnimationStopHandler("translate", translateAnimationHandler))

//Interactie bij kopje "Development"
const developmentLink = document.querySelector('a[href="#development"]')
const shakeAnimationHandler = makeSimpleToggleFunction("shakeAnimation")
developmentLink.addEventListener("dblclick", shakeAnimationHandler)
developmentLink.addEventListener("animationend", makeAnimationStopHandler("shake", shakeAnimationHandler))

//Interactie bij kopje "Sprint 5"
const sprint5Link = document.querySelector('a[href="#sprint-5"]')
const colorAnimationHandler = makeSimpleToggleFunction("rainbowAnimation")
sprint5Link.addEventListener("focus", colorAnimationHandler)
sprint5Link.addEventListener("blur", colorAnimationHandler)

//Interactie bij kopje "User flow"
const userFlowLink = document.querySelector('[href="#user-flow"]')
const otherLinks = document.querySelectorAll('a:not([href="#user-flow"])')

userFlowLink.addEventListener("mousemove", stompStartAction)
userFlowLink.addEventListener("animationend", makeAnimationStopHandler("stomp", stompEndAction))

const fallEndHandler = makeSimpleToggleFunction("fallAnimation")
for (const el of otherLinks) {
  el.addEventListener("animationend", makeAnimationStopHandler("fall", fallEndHandler))
}

//Interactie bij kopje "fixLink"
const fixLink = document.querySelector('a[href="#fix"]')
fixLink.addEventListener("mouseover", changeFixLinkTekstHandler)

//Interactie bij kopje "The"
const theLink = document.querySelector('a[href="#the"]')
const rotateHandler = makeSimpleToggleFunction("rotateAnimation")
theLink.addEventListener("mouseout", rotateHandler)
theLink.addEventListener("animationend", makeAnimationStopHandler("rotate", rotateHandler))

//Interactie bij kopje "Flow"
const flowLink = document.querySelector('a[href="#flow"]')
const flipHandler = makeSimpleToggleFunction("flipped")
flowLink.addEventListener("mousedown", flipHandler)
flowLink.addEventListener("mouseup", flipHandler)

//Interactie bij kopje "User"
const CODE_POINT_A = 97
const CODE_POINT_Z = 122

const userLink = document.querySelector('a[href="#user"]')
userLink.addEventListener("keyup", changeBackgroundViaKeyboardHandler)

//Interactie bij kopje "Interface"
const interfaceLink = document.querySelector('a[href="#interface"]')
interfaceLink.addEventListener("keydown", function (event) {
  interfaceLink.classList.add("grow")
})

interfaceLink.addEventListener("keyup", function (event) {
  interfaceLink.classList.remove("grow")
})

//Interactie bij kopje "Events"
const PHI = (1 + Math.sqrt(5))/2; //gulden snede
const eventsLink = document.querySelector('a[href="#events"]')
eventsLink.addEventListener("wheel", changeFontSizeViaScrollHandler)
let ignoreScrollEvents = false;
let scrollNumber = 0;

//Interactie bij kopje "Interaction"
const interactionLink = document.querySelector('a[href="#interaction"]')
interactionLink.addEventListener("mousemove", controlCirclePositionViaMouseHandler)

//Functies

function stompStartAction() {
  userFlowLink.classList.add("stompAnimation")
}

function stompEndAction() {
  userFlowLink.classList.remove("stompAnimation")
  for (const link of otherLinks) {
    link.classList.add("fallAnimation")
  }

}

function changeFixLinkTekstHandler() {
  const text = fixLink.textContent;
  if (text === "fix") {
    fixLink.textContent = "hoi"
  }
  else {
    fixLink.textContent = "fix"
  }
}

function changeBackgroundViaKeyboardHandler(event) {

  const key = event.key;
  if (key.length > 1) {
    //Het is waarschijnlijk geen lettertoets of cijfertoets, maar iets als bijvoorbeeld de shifttoets.
    return
  }

  const codePoint = event.key.toLowerCase().codePointAt(0)

  if (codePoint > CODE_POINT_Z || codePoint < CODE_POINT_A) {
    //Het was geen lettertoets.
    return
  }

  const hue = computeHue(codePoint)
  userLink.style.setProperty("--_hue", `${hue}deg`)

}

function computeHue(codePoint) {
  return 360 / (CODE_POINT_Z - CODE_POINT_A + 1) * (codePoint - CODE_POINT_A)
}

function controlCirclePositionViaMouseHandler(event) {
  const x = event.offsetX;
  const y = event.offsetY;

  interactionLink.style.setProperty("--_circle-position", `${x}px ${y}px`)

}

function changeFontSizeViaScrollHandler(event) {
  //Dit voorkomt dat de pagina scrollt wanneer je scrollt op het kopje events.
  event.preventDefault()

  if (ignoreScrollEvents) {
    return
  }

  changeFontSizeViaScroll(event)
  ignoreScrollEvents = true;

  setTimeout(() => {
    ignoreScrollEvents = false;

  }, 200)

}

function changeFontSizeViaScroll(event) {
  const increment = Math.sign(event.deltaY)
  scrollNumber = scrollNumber + increment;
  const fontSizeScale = Math.pow(PHI, scrollNumber)
  eventsLink.style.setProperty("--_font-size-scale", "" + fontSizeScale);
}


function makeSimpleToggleFunction(className) {
  return function (event) {
    event.target.classList.toggle(className)
  }
}

function makeAnimationStopHandler(animationName, secondHandler) {
  //Als de animatie-naam gelijk is aan animationName, voer dan secondHandler uit.
  return function (event) {
    if (event.animationName === animationName) {
      secondHandler(event)
    }
  }

}