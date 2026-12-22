# How to Publish Your Portfolio

Three services work together:

- **Git** saves versions of your project on your computer. It's already installed and set up in this folder.
- **GitHub** stores those versions online.
- **Vercel** reads your project from GitHub and turns it into a live website with its own link. It updates by itself every time GitHub gets a new version.

Both GitHub and Vercel are free for a personal portfolio.

---

## Part 1: GitHub (You, About 5 Minutes)

1. Go to **https://github.com/signup** and create an account. Skip this if you already have one.
   - Your username appears in links, so pick something professional, such as `dumebiawogu` or `veefx`.
2. When you're signed in, go to **https://github.com/new** to create a new repository (a project folder on GitHub):
   - **Repository name:** `vee-fx-portfolio`
   - **Public** or **Private:** either works with Vercel. Choose **Private** if you don't want people browsing your source files.
   - **Leave everything else empty.** Don't tick "Add a README", and leave .gitignore and license set to "None". This folder already has those files.
   - Click **Create repository**.
3. GitHub then shows a page with a web address like `https://github.com/YOUR-USERNAME/vee-fx-portfolio.git`.
   **Copy that address and send it to Claude.**

## Part 2: Upload to GitHub (Claude Does This, You Sign In Once)

Claude connects this folder to your new repository and uploads it.
A **"Sign in to GitHub"** window will pop up. Sign in there yourself and click **Authorize**. Windows remembers it, so this happens only once.

Afterwards, refresh your GitHub repository page. You should see the folders `src`, `public` and so on.

## Part 3: Vercel (You, About 5 Minutes)

1. Go to **https://vercel.com/signup**, choose **Hobby** (the free plan), then **Continue with GitHub**. Approve the access it asks for.
2. You'll land on **"Import Git Repository"** (if not, go to **https://vercel.com/new**).
   Find `vee-fx-portfolio` and click **Import**.
   - If it isn't listed, click **"Adjust GitHub App Permissions"** and give Vercel access to that repository.
3. Vercel fills in the settings for you. Check they say:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** and wait about a minute. You'll see a preview of your site and a link like
   **`https://vee-fx-portfolio.vercel.app`**. That's your live portfolio.

### Optional: A Nicer Link

- In Vercel, open your project, then **Settings → Domains**. You can change the free name, for example to `veefx.vercel.app`, if it's available.
- If you buy a domain later (such as `veefx.com`), add it on the same page and follow Vercel's instructions.

---

## Updating the Site Later

Ask Claude to make the change, then ask Claude to **"push it to GitHub"**.
Vercel notices the new version and updates the live site within a minute or two. You don't need to do anything in Vercel.

## Before Sharing the Link With Employers

These parts still show placeholder or draft text. Change them in `src/content/site.js`, or send the real text to Claude:

- Contact email (currently `hello@example.com`) and your LinkedIn link
- Descriptions marked `[DRAFT]` on the Konga page
- ESCC Education and Freelance details on the Experience cards
