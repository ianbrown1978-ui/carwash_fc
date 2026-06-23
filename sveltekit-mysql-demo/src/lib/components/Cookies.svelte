<script>export let cookieConsent
</script>
{#if cookieConsent === ''}
			<div class="popup cookies">
				We use cookies to improve site performance and analyse traffic. You can accept all cookies, reject non-essential cookies, or manage your preferences. Read our Cookie Policy for more information.
				<form method="POST" action="?/consent">
					<button name="cookieConsent" value="yes">Accept All</button>
					<button name="cookieConsent" value="no">Reject Non Essential</button>
				</form>
			</div>
{/if}