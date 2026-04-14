<script>
    let { data, children } = $props();
    console.log("layout.svelte", data);
</script>

<div>
    <header>
        <nav>
            <a href="/" >Home</a>
            {#if data.session}
            <form method="POST" action="/logout">
                <button type="submit">Logout</button>
            </form>
            {:else}
            <a href="/login">Login</a>
            {/if}
        </nav>
    </header>

  <main>
    {@render children()}
  </main>
</div>
