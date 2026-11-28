# Chatty

## Deploy to GitHub Pages

1. Push this project to the `Bluerob369/Chatty` GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select the `gh-pages` branch and the `/(root)` folder, then save.
4. From the project root, run:

   ```sh
   npm install
   npm run deploy
   ```

`npm run deploy` builds the site and publishes the generated `dist` directory to the `gh-pages` branch. After GitHub Pages finishes publishing, the site is available at <https://bluerob369.github.io/Chatty/>.

The build uses `/Chatty/` as Vite's base path, prefixes public avatar URLs with that base, and includes a `404.html` fallback so client-side routes continue to load on refresh.
