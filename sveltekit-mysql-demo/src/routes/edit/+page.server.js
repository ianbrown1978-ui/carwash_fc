import * as lib from '$lib';
import * as validators from '$lib/validators.js';

import crypto from 'crypto'; // SHA255 encryption module

// this page is for server side only queries 
// svelte object cookies is called
export async function load({ url, cookies }) {

    // get logged in user from cookie (all load functions)
      const user = await lib.getLoggedInUser(cookies);

      const userName = url.searchParams.get('userName') ?? ''; // gets pruduct ID passed by the url (only way to access this page)

      
      const userDetails = await lib.getUserDetails(userName);
      console.log('userDetails',userDetails);

      //console.log('user frm load',user)

    // get cookie consent (all load functions)
    let cookieConsent = cookies.get('cookieConsent') || ''; 
    let showBasket = Number(cookies.get('adult'))>0 || Number(cookies.get('student'))>0 ? true : false;

    let title = 'Register';

  try {
    const users = await lib.getAllUsers(); // call the function!
    //console.log('Fetched users:', users); // Keep this log for now
    return { users, user, userDetails, showBasket, cookieConsent,title }; // return it in the data object
  } catch (error) {
    console.error('Error fetching users:', error);
    return { users: [], user, userDetails, showBasket, cookieConsent,title }; // Return an empty array on error
  }
}


export const actions = {
  // these actions will be returned inside the form object not the data object!

  edit: async ({request}) => {

    const form = await request.formData(); // built in formData object again using the request object

    const values = {
      userName: form.get('userName').trim(),
      firstName: form.get('firstName').trim(),
      lastName: form.get('lastName').trim(),
      userID: form.get('userID')
    };

    console.log('values: ',values);

    const errors = {}; // set up object hold all the errors
    let formErrors = false;

    const firstError = validators.validateFirstName(values.firstName);
    if (firstError) {
      errors.firstName = firstError;
      formErrors = true;
    }

    const lastError = validators.validateLastName(values.lastName);
    if (lastError) {
      errors.lastName = lastError;
      formErrors = true;
    }

    if (formErrors) {
      return { errors, values }; //
    }

    try {
      await lib.updateUser(values.userID, values.firstName, values.lastName);
      return {values, ammended: true};
    } catch (error) {
      return { values, errors: { db: 'Failed to update user' } };
    }

  }
  
  ,

  // and for the Login component
  login: lib.loginAction,
  logout: lib.logoutAction
};
