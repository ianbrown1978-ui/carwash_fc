// add database connection details so the homepage returns live products not 'hard coded'

/*
Create a new query using Select * WHERE (gets all the fields) and ORDERBY and LIMIT to select 4 product for your homepage product offers
https://www.w3schools.com/mysql/mysql_where.asp
https://www.w3schools.com/mysql/mysql_orderby.asp
https://www.w3schools.com/mysql/mysql_limit.asp

console.log(); add a 'message' + rows object separated by comma to check whats being returned
https://www.w3schools.com/jsref/met_console_log.asp


Extended: add another field to the database to search by, if there was to be a management page in the future where 4 front page items were ticked

Set this query to a const object (similar to productDetails in the products route)

return this object if a success, or [] empty if fail


********** page.svelte  Front end: **************

define the new variable to match the object name returned, how far can you get from memory? 

use this in your loop showing the 4 products

create a link around part of the object to go to new page: 
<a href={`/booking_details/${product.productID}`}>
  Text or image object
</a>

YOU CAN NOW RUN THE site

Load the page with invalid MySql sysntax to check the try / catch works


*/

export async function load({  }) {
  
    console.log('user frm load',user)
        
  // returning key pair title with 'Homepage' and the user object set from the cookie (also a key pair)
  return {
    title: 'Homepage'
  };
}

