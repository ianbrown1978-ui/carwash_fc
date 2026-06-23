// DO THIS FIRST:
// remove the functions which you want to share to relevant files e.g. lib\server\bookingDb.js
// remove the database connection (from to db.js becasue you will want to use this independandlt on all pages which need the database
// create index.js as shown to export all of your required server functions

import * as lib from '$lib'; // impot all from index.js in the lib folder
// see product details route in full codebase for more help only if needed

/*


Inside of a try/catch block:

Create a new query using Select * WHERE (gets all the fields) and ORDERBY and LIMIT to select 4 product for your homepage
https://www.w3schools.com/mysql/mysql_where.asp
https://www.w3schools.com/mysql/mysql_orderby.asp
https://www.w3schools.com/mysql/mysql_limit.asp


*/


export async function load({ url }) {
  const productID = url.searchParams.get('productID') ?? '';
  try {

    const productDetails = await lib.getProductDetails(productID)

  } catch (error) {
  }
}

export const actions = {

  book: async ({ request }) => {

    const formData = await request.formData();

    const values = {
      productID: formData.get('productID'),
    };

    const errors = {};
    let formErrors = false;

    if (!values.bookingDate) {
      errors.dateError = 'You must select a date';
    }

    if (!values.timeslot) {
      errors.timeError = 'You must select a time';
    }

    try {

    } catch (error) {

      return { bookingerror:'these was a booking error' };
      
    }

    return { success: true };

  }

};