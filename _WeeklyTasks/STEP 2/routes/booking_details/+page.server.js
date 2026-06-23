import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Opens (or creates) the SQLite database file at the given path using sqlite3 driver, assigns to the db object
const db = await open({
  filename: 'C:/SvelteTest/sveltekit-mysql-demo/sqllitedb.db',
  driver: sqlite3.Database
});


// STEP 1 get product details SQL & load function

export async function getProductDetails(productID) {

  // try catch block: returns the catch part if try part fails
  try {
    const query = `SELECT * FROM products WHERE productID = ?`; // query object set to a query in SQL
    const rows = await db.all(query, [productID]); // this helps prevent sql injection by making it impos to replace washtype choice
    //console.log('Query was:', query);
    return rows[0]; // only one product is expected, it will be the first which is 0
  } catch (error) {
    console.error('Error fetching products:', error);
    return []; //returns an empty array object
  }
}


// Load function ALWAYS NEEDED for every route: returns data to the page
// this function is passed the built in object URL which should contain the product ID in your links url
export async function load({ url }) {
  const productID = url.searchParams.get('productID') ?? ''; // gets pruduct ID passed by the url (only way to access this page), ?? sets details to blank

  try {
    const productDetails = await getProductDetails(productID)
    // ADD productDetails object set to the value getProductDetails query
    // console.log as needed
    // return the object productDetails

  } catch (error) {
    // console.log as needed
    // ADD the return for an empty array on error. product images could be added here.
  }
}

// STEP 2 Make a booking

// actions defines server functions that handle form submissions and so on
// Each key (e.g. book: ) matches a form action="?/book"
export const actions = {

  // book action is async as it contains await functions
  // 'request' is the HTTP request sent by the browser when the user submits the form.
  book: async ({ request }) => {

    // console.log as needed
    // request is a built in object to act on a forms POST
    // formData() is an async method that receives the POST body as FormData (built in object form data is always passed in)
    const formData = await request.formData();
    const values = {
      productID: formData.get('productID'),
      // ADD values POSTED by the form: userName, bookingDate and timeslot
    };

    const errors = {}; // set up object hold all the errors
    let formErrors = false;

    //Validation
    // !values means doesnt exist, the exclamation mark is meaningful
    // ADD additional validation (challenge)
    // https://www.freecodecamp.org/news/how-to-validate-a-date-in-javascript/

    if (!values.bookingDate) {
      errors.dateError = 'You must select a date';
      // ADD set formErrors
    }

    if (!values.timeslot) {
      errors.timeError = 'You must select a time';
      // ADD set formErrors
    }
    
    // ADD if from errors return errors and values objects

    try {

       // create your add booking query inside a try catch block
       // use the getProductDetails function above to see the structure and adapt this
       // OR look on the full codebase in \src\lib\server\bookingdb.js

    } catch (error) {

      // console log as needed
      // this will be returned inside of the form object (as will success below)
      return { bookingerror:'these was a booking error'  };
      
    }

    return { success: true };

  }


};