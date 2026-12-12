# Forma — Static Ecommerce Website

A simple ecommerce storefront made with **HTML, CSS and vanilla JavaScript**. No Node.js, React, build tools or package installation required.

## Run on your computer
1. Extract this ZIP.
2. Open the `forma-static-store` folder.
3. Double-click `index.html` to open it in your browser.

You can also open the folder in VS Code and use the Live Server extension if you have it installed.

## Push to GitHub using GitHub Desktop
1. Extract the ZIP.
2. Open GitHub Desktop.
3. Choose **File → Add Local Repository**.
4. Select the extracted `forma-static-store` folder.
5. If GitHub Desktop says it is not a Git repository, choose **Create a Repository** and use this folder.
6. Enter a commit summary such as `Add static ecommerce website` and click **Commit to main**.
7. Click **Publish repository** (or **Publish branch**) and follow the prompts.

## Deploy to Vercel
1. Sign in at https://vercel.com.
2. Click **Add New → Project** and import the GitHub repository.
3. Vercel should detect a static site. No framework preset is needed.
4. Leave the build command and output directory empty (or use the repository root as the project root).
5. Click **Deploy**.

If Vercel asks for an output directory, use `.` (the project root).

## Features
- Product cards and category filters
- Search
- Shopping bag with add/remove and quantity controls
- Cart saved in browser localStorage
- Newsletter demo interaction
- Responsive layout for mobile and desktop

## Demo limitations
This is a frontend demo. Checkout shows a demo message; it does not take payments, create orders or manage inventory. Connect a secure backend and payment provider before using it for real sales.

Product photography is loaded from Unsplash, so an internet connection is needed to display those images.
