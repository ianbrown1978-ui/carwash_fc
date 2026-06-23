<script>
	// Site available on https://playcode.io/2491361

	
	export let data; //is the default way to receive all props returned from the server load function for that route. It’s automatically populated by SvelteKit.
	
	export let form = {}; //form in your Svelte page how you make form data available on the page
	// If the page is reached normally (no form submitted yet), SvelteKit doesn’t send any form prop → so your ={} default kicks in, preventing errors. 
	// see Login component where this is used, this object is needed by layout.svelte which inclides the login component 
	// the form is actually in this component Login, and this is called in the layout page, but needed here to hold the latest login data

	import Header from "$lib/components/Header.svelte"; // this is the Header component (see lib / components)
	import Footer from '$lib/components/Footer.svelte';
	import Login from '$lib/components/Login.svelte';

	export let loggedInUser = data.user;
	console.log('loggedInUser', loggedInUser);

	let header = {
		title: data.title // other props can be added here!
	};

	// below is an array of objects, [ opens the array, { opens the object  
	// see presentation, this means we can loop over this array with #each (see html below) and still use the .description meaningful naming
	// complete this setup, selecting the products by checking whats in the database

	// note: images are in STATIC folder as this path will need to remain static (not change) - swap these out as needed
	// note productID=1 may not exist this is being manually hard coded
	// EXTENSION TASK: add a 'front_page' field to the database and put a function into load to find these offers inside the load function then return the product ID in an array to use below

	
	const routes = [
		{
			path: "/booking_details?productID=1",
			title: "Book product 1",
			image: "placeholder1.jpg",
			description: "Description for Route 1",
		},
		{
			path: "",
			title: "",
			image: "",
			description: "",
		},
		{
			path: "",
			title: "",
			image: "",
			description: "",
		},
		{
			path: "",
			title: "",
			image: "",
			description: "",
		},
	];
</script>

<div class="layout">

<Header {...header} /><!-- this is a component being passed the prop data.title -->

<!-- below code is html with svelte tags inside of {}, routes is the array of objects defined at the top of the page -->
<main>
	<div class="grid-container">
		{#each routes as route}<!-- looping syntax -->
			<div class="grid-item">
				<a href={route.path}>
					<img src={route.image} alt={route.title} />
					<div>
						<h2>{route.title}</h2>
						<p>{route.description}</p>
					</div>
				</a>
			</div>
		{/each}
	</div>
</main>

	<main-right>
	
	</main-right>

	<Footer />
	
</div>