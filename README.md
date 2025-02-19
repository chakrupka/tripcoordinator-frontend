# Project Name

![Team Photo](Insert a Team Photo URL here)
[*how?*](https://help.github.com/articles/about-readmes/#relative-links-and-image-paths-in-readme-files)

TODO: short project description, some sample screenshots or mockups

## Architecture

TODO:  descriptions of code organization and tools and libraries used

## Setup
### Frontend
1. `cd frontend && npm install`
2. `npm run dev`

### Backend
1. `cd backened && npm install`
2. `npm run start`

**Note:** If you are using VSCode you may get an eslint error in backend/server.js relating to a babel config file. If you do, do the following:
1. Open your VSCode User Settings JSON file
    - Shortcut: CMD+Shift+P to open command palette, search "user settings", select "Preferences: Open User Settings (JSON)"
2. Add the following rule: `"eslint.workingDirectories": [{ "mode": "auto" }]`
3. Save the file

### Formatting
For consistent styling across team members, I recommend everyone install the Prettier Code Formatter ([extension in VSCode](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode))  
I also recommend adding the following rules to your VSCode settings.json file (same steps as above) if they aren't already:
```json
"[javascript]": {
  "editor.defaultFormatter": "esbenp.prettier-vscode"
},
"[html]": {
  "editor.defaultFormatter": "esbenp.prettier-vscode"
},
"[css]": {
  "editor.defaultFormatter": "esbenp.prettier-vscode"
},
"[json]": {
  "editor.defaultFormatter": "esbenp.prettier-vscode"
},
"[scss]": {
  "editor.defaultFormatter": "esbenp.prettier-vscode"
},
"editor.formatOnSave": true,
"editor.rulers": [80],
"javascript.updateImportsOnFileMove.enabled": "always",
"prettier.trailingComma": "all",
"prettier.singleQuote": true,
```
## Deployment

TODO: how to deploy the project

## Authors

TODO: list of authors

## Acknowledgments
