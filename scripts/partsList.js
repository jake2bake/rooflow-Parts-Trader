import { database } from './data.js';

export const partsList = () => {
    let partsHTML = " "
    for (const part of database.parts) {
        partsHTML += `<article class="parts">\n
                
                
               
                   <h2 class="part_name">Name: ${part.name}</h2>
                   <p class="part_price">Price: ${part.price}</p>
                   <p class="part_available">Available: ${part.available} </p>
               
           </article>`
       
   }

   return partsHTML
};