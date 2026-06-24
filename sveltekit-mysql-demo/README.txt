*************************

restore this project and its dependancies (visual studio)

Install visual studio and Node first!
https://code.visualstudio.com/download
https://nodejs.org/en/download/current

once both of those are installed,

Search PowerShell
Right-click → Run as Administrator

Run instructions:
PowerShell
set-executionpolicy remotesigned

note: create a new folder for your project and create a new svelte project in visual studio first (check hollow world page works)


In the project folder (use terminal in visual studio: 'cd' to navigate to yuor new folder), run:

npm install

*************************

Navigate to your Projects Folder

Open your terminal or file explorer and go to the main folder where you keep your web projects (e.g., websites, dev, etc.).

If you're in the terminal, use cd to move into that folder:

cd ~/websites

Run the Svelte Project Setup

In the terminal, run:

npx sv create "YourProjectName"


Respond to Prompts
If prompted to install sv, type y and press Enter
Then choose the following options:
Template: svelte-minimal
TypeScript: No
Prettier: Yes
ESLint: Yes
Tailwind CSS: Yes

You can skip selecting either of the optional Tailwind packages (just press Enter).

Package Manager: NPM (or choose another if you prefer)

Navigate to directory : cd "Your directory"

run: npm install

*** backend

Install dependencies:

npm install sqlite sqlite3

Download SQLite from:

https://sqlite.org/download.html

Database setup

The database setup for this project will initially use a copy of the SQLite database structure from the 'Full Codebase' project.

Copy sqllitedb.db from the 'Full Codebase' project into the root folder of your project.

The login details will also match those used in the codebase until your first full project where you learn / create your own.

*************************

Build project (optional, but to check everything)

npm run build (compiles and checks for errors)

Run the dev server

npm run dev

No need to create a new Svelte project — your package.json already defines everything.


*************************

After npx sv create (SvelteKit setup), the typical auto-created project structure should look like this:

RZA/
│  package.json
│  package-lock.json
│  svelte.config.js
│  vite.config.js
│  jsconfig.json
│  README.md
│  .npmrc (sometimes)
│  .gitignore
│
├── node_modules/
├── src/
│   ├── app.html
│   ├── app.d.ts
│   ├── lib/
│   │   ├── index.js
│   │   ├── assets/
│   │   ├── components/   (if you selected extras or add later)
│   │   └── server/       (not default, usually added later by you)
│   │
│   └── routes/
│       └── +page.svelte
│
├── static/
│   ├── favicon.png (or svg depending on template)
│
└── .svelte-kit/ (auto-generated after first run)
Important notes
node_modules/ → created by npm install
.svelte-kit/ → created after first npm run dev
src/lib/components and src/lib/server → NOT default, usually added later (your project structure)
static/ may start empty depending on template choice
