import { db } from '$lib/server/db.js';

// STEP 1 retrieve a products details


export async function getProductDetails(productID) 
{
  try {
    // ADD select query WHERE product ID passed paramater productID (test it works in PhpMyAdmin)
    // replace productID with ?
    const [rows] = await db.query(query, [productID]);
    // ADD return for firts row

  } catch (error) {
    // console.error as required
    // ADD return empty
  }
}



// STEP 2 Add a booking

// ADD params you pass into this function
export async function addBooking() {
  
  let userID = 1; // This needs to be simulated for now, later on can be passed in or read from a cookie

  // make the booking
  try {
    // ADD an INSERT INTO the query = below followed by VALUES (?, ?, ?, ?) ? for each field , userID will be needed!
    const query = '';
    // ADD the await db.query using feilds (somma seperated) in square brackets
  } catch (error) {
    // console.error as required
    // ADD return empty
  }
}
