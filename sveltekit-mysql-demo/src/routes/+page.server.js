import * as lib from '$lib'; 
// import all from index.js in the lib folder, this is Svelte standard structure, the * means ALL

// load is the required name for the function that loads data for a route.


// async load function is passed the built in Svelte cookies object
export async function load({ cookies }) {
    // get logged in user from cookie (all load functions)
    const user = await lib.getLoggedInUser(cookies);
    console.log('user frm load',user)
        
    // get cookie consent (all load functions)
    let cookieConsent = cookies.get('cookieConsent') || ''; 
    let showBasket = Number(cookies.get('adult'))>0 || Number(cookies.get('student'))>0 ? true : false;
  
  // returning key pair title with 'Homepage' and the user object set from the cookie (also a key pair)
  return {
    title: 'Homepage',
    user, showBasket, cookieConsent
  };
}

// these are the actions which will be performed by forms (login component), not on load
// we see ation=login on the form, and here it is tied to the function imported from lib
// this function was in auth.js

export const actions = {
  login: lib.loginAction,
  logout: lib.logoutAction
};