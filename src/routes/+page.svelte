<script>
    let { data } = $props();
    console.log("home page",data);
</script>

<div>
    <h1>Sveltekit + Supabase Auth SSR Example</h1>
    {#if data.user}
    <h2>You are logged in: {data.user.user_metadata.email}</h2>
    <p>{data.user.id}</p>
    {:else}
    <h2>No one logged in</h2>
    {/if}
</div>
