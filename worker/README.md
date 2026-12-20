# GitHub sign-in

"Sign in with GitHub" saves each player's progress to a private gist in their own GitHub account. To finish a sign-in, GitHub needs a client secret, and a static site can't keep one. So this tiny Cloudflare Worker (`index.js`) does that single step: it swaps the sign-in code for a token and stores nothing. It runs on Cloudflare's free plan.

## Set it up (no command line)

1. **GitHub OAuth app.** Go to GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL and Authorization callback URL: `https://jjzsilva9.github.io/field-day/`
   - Register it, then click **Generate a new client secret** and keep that tab open.
2. **Cloudflare Worker.** Sign up free at dash.cloudflare.com, open **Workers & Pages**, then select **Create application**. Choose **Start with Hello World!** (in some layouts it's **Create Worker**). Name it `field-day-auth` and select **Deploy**. On the worker's page, select **Edit code**, replace everything with the contents of `index.js`, and select **Deploy**.
3. **Secrets.** On the worker's page, go to **Settings → Variables and Secrets → Add**. Choose type **Secret** and add `GITHUB_CLIENT_ID` (the OAuth app's Client ID). Select **Add variable** and add `GITHUB_CLIENT_SECRET` (the client secret) the same way, then select **Deploy**.
4. Copy the worker's URL (it looks like `https://field-day-auth.<you>.workers.dev`), then put it and the Client ID in `site/config.js`.

The worker only answers requests from `https://jjzsilva9.github.io`. To allow other sites, add a variable `ALLOWED_ORIGINS` with a comma-separated list.
