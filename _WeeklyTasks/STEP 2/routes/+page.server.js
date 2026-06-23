// async load function is passed the built in Svelte cookies object
export async function load({  }) {
  
    console.log('user frm load',user)
        
  // returning key pair title with 'Homepage' and the user object set from the cookie (also a key pair)
  return {
    title: 'Homepage',
    
  };
}

