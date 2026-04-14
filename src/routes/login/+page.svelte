<script>
    let {data, form} = $props(); //to listen to return values from form. Automatic from sveltekit

    let mode = $state("login"); // "login", "signup", "reset"
    let desc = $state("Log into your super amazing site");
    let loading = $state(false);
    let email = $state("");
    let password = $state("");

    function capitalize(word) {
        if(word === "signup") return "Sign Up";
        return word[0].toUpperCase() + word.slice(1);
    }

    function changeMode( newMode ){
        mode = newMode;
        if( newMode === 'login') desc = "Log into your super amazing site";
        else if( newMode === 'signup') desc = "Sign up to join this super amazing site";
        else if( newMode === 'reset') desc = "No worries, we'll reset your password for this glorious site";
    }
</script>

<div>
    <header>
        <h1>{capitalize(mode)}</h1>
        <p>{desc}</p>
    </header>

    <form method="POST" action={"?/" + mode}>
        {#if mode == 'signup'}
        <div>
            <label for="first_name">First Name:</label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              placeholder="Barry"
              required />
        </div>
        <div>
            <label for="last_name">Last Name:</label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              placeholder="Allen"
              required />
        </div>
        {/if}
        <div>
            <label for="email">Email:</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="charles.xavier@xmen.com"
              bind:value={email}
              required />
        </div>
        {#if mode !== 'reset'}
        <div>
            <label for="password">Password:</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="**********"
              bind:value={password}
              required />
        </div>
        {/if}
        <button
          type="submit"
          aria-live="polite"
          disabled={loading}
        >
            <span>{loading ? "Loading..." : capitalize(mode)}</span>
        </button>
        <div>
            {#if mode !== 'login'}
            <a href="#top" onclick={() => changeMode('login')}>Login</a>
            {/if}
            {#if mode !== 'signup'}
            <a href="#top" onclick={() => changeMode('signup')}>Sign up</a>
            {/if}
            {#if mode !== 'reset'}
            <!-- TODO https://supabase.com/docs/guides/auth/passwords
            <a href="#top" onclick={() => changeMode('reset')}>Forgot password?</a> -->
            {/if}
        </div>
    </form>

    {#if form?.error}
    <p>{form.error}</p>
    {/if}

    {#if form?.success}
    <p>{capitalize(mode)} Success!</p>
    {/if}
</div>
