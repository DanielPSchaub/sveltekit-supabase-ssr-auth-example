import { redirect } from '@sveltejs/kit';

export async function load({parent, url}){
    console.log("login.server: load(): loading page");
    //No invite link present, check if logged in then redirect if so
    const { user } = await parent();
    if( user ) throw redirect(302, "/");
}

export const actions = {
    login: async ({ locals, request }) =>  {
        console.log("login.server: login(): login request received");

        const formData = await request.formData();
        console.log("login.server: login(): Received login form:", formData);
        const data = Object.fromEntries(formData.entries());
        console.log("login.server: login(): Converting all strings", data);

        const { email, password } = data;
        if (!email || !password) {
            console.log('login.server: login(): email or password missing');
            return {
                success: false,
                error: "Email and password required"
            };
        }

        console.log("login.server: login(): signing into supabase with password");
        const response = await locals.supabase.auth.signInWithPassword({
            email,
            password
        });
        console.log(response);
        const { error } = response;
        const authData = response.data;
        if (error) {
            console.log("login.server: login(): Login error:", error);
            return {
                success: false,
                error: error.message
            };
        }

        console.log("login.server: login(): Login success:", authData);
        throw redirect(302, '/');
    },

    signup: async ({locals, request, url }) => {
        console.log("login.server: Signup(): Signup request received");

        const formData = await request.formData();
        console.log("login.server: Signup(): Received form data:", formData);
        const data = Object.fromEntries(formData.entries());
        console.log("login.server: Signup(): Converted to all strings", data);

        const { email, password } = data;
        if (!email || !password) {
            console.log('login.server: Signup(): email or password missing');
            return {
                success: false,
                error: "Email and password required"
            };
        }

        //Double check before signing up to see if there's already a valid account, and log them in if so:
        console.log("login.server: signup(): checking login first, signing into supabase with password");
        const loginResponse = await locals.supabase.auth.signInWithPassword({
            email,
            password
        });
        console.log(loginResponse);
        if( !loginResponse.error ){
            console.log("login.server: signup(): Found the account was already open, and given the right password. Logging in and redirecting.");
            throw redirect(303, "/");
        }

        console.log("login.server: Signup(): email and password present. Sending signup to Supabase.");
        const response = await locals.supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${url.origin}/auth/callback`,
                data: {
                    first_name: data.first_name,
                    last_name: data.last_name
                }
            }
        });
        console.log("login.server: Signup(): response from signup action:", response);
        const { error } = response;
        const authData = response.data;

        if (error) {
            console.log("login.server: Signup(): Signup error:", error);
            return {
                success: false,
                error: error.message
            };
        }
        console.log("login.server: Signup(): Signup w/ supabase success:", authData);

        throw redirect(303, "/login/confirm");
    }

    //TODO - reset password
};
