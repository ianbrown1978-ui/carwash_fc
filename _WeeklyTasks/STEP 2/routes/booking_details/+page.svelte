<script>
	// could be if not product ID found redirect here

	import Header from "$lib/components/Header.svelte";
	import Footer from "$lib/components/Footer.svelte";

	export let data;
	export let form = {}; // initialise empty object for form submission
	// SvelteKit automatically passes data back into form when using <form method="post"> POST data
	// this will contain success and booking error

	// these are set up to return empty if they dont exist:
	let productDetails = data.productDetails ?? {}; // full object array, contails all properties / fields from MySql
</script>

<div class="layout">
	<!-- ADD Header component -->

	<main style="display: flex; gap: 1rem; padding: 1rem;">
		<!-- Descriptions -->
		<!-- flex: 1 makes it expand to fill all available space inside its flex container. -->
		<div style="flex: 1; background-color: #e6f2ff; padding: 1rem;">
			<h2><!-- ADD Description --></h2>
			<p><!-- ADD Full Description --></p>
		</div>

		<!-- Right: Product Images could go here -->
		<div
			style="flex: 1; background-color: #ccf2ff; padding: 1rem; text-align: center;"
		></div>

		<!--  MAKE A BOOKING STEP 2  -->
		<!--  form action posts the book action AND productID=, IMPORTANT!  -->
		<form
			class="register"
			method="POST"
			action="?/book&productID={productDetails.productID}"
			novalidate
		>
			<input
				type="hidden"
				name="productID"
				value={productDetails.productID}
			/>

			<!--  username or ID could be added here later  -->
			<!--  dates see: https://www.w3schools.com/js/js_dates.asp  -->
			<!--  min = validates no date less than today  -->
			<label
				>Date:
				<input
					type="date"
					name="bookingDate"
					min={new Date().toISOString().split("T")[0]}
				/></label
			>

			<!--  timeslots set up here this is primative but avoids complicated timestamps  -->
			<label
				>Timeslot:
				<select name="timeslot" required>
					<option value="9">9:00</option>
					<option value="930">9:30</option>
					<option value="10">10:00</option>
					<option value="1030">10:30</option>
					<option value="11">11:00</option>
					<option value="1130">11:30</option>
					<option value="12">12:00</option>
					<option value="1230">12:30</option>
					<option value="1">13:00</option>
					<option value="130">13:30</option>
					<option value="2">14:00</option>
					<option value="230">14:30</option>
					<option value="3">15:00</option>
					<option value="330">15:30</option>
					<option value="4">16:00</option>
					<option value="430">16:30</option>
				</select></label
			>

			<button type="submit">Book</button>

			<!-- the question mark in the code block below is called optional chaining, if this object doesnt exist the compiler will ignore it, this is important!  -->
			{#if form?.bookingerror}
				<p style="color: red"></p>{form.bookingerror}</p>
			{/if}

			{#if form?.success}
				<p style="color: green"></p>Booking successful</p>
			{/if}

			<p style="color: red">
				<!-- ADD errors here these are now in form.errors / form.values this is where svelte passes all form based objects¬ -->
			</p>
		</form>
	</main>

	<main-right>
		<!-- empty area for now -->
	</main-right>

	<!-- ADD Header component -->
</div>
