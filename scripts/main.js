import { partsList } from './partsList.js'
//import { tipList } from './tipList.js'
//import { tipList } from './tipList.js'
//import { locationList } from './locationList.js'
//import {mostHolyFish, soldierFish, regularFish} from "./functions.js"

// Generate the fish lists
const partsHTML = partsList() 
const parts = document.getElementById("partsList")
parts.innerHTML = partsHTML

// Generate the care tips
//const tipHTML = tipList()
//const tips = document.getElementById("tipList")
//tips.innerHTML = tipHTML

// Generate the location list
//const locationHTML = locationList()
//const locations = document.getElementById("locationList")
//locations.innerHTML = locationHTML

//const holyFish = mostHolyFish()
//const holies = document.getElementById("fishList")
//holies.innerHTML = holyFish

//const solidFish = soldierFish()
//const warriors = document.getElementById("fishList")
//warriors.innerHTML = solidFish
// // // Render each HTML string to the correct DOM element

//const mediocreFish = regularFish()
//const normies = document.getElementById("fishList")
//normies.innerHTML = mediocreFish

//const holiesAndWarriorsAndMediocre = document.getElementById("fishList")
//holiesAndWarriorsAndMediocre.innerHTML = `${holyFish}${solidFish}${mediocreFish}`


// module.exports = {fishHTML}