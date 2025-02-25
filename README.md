Trip Coordinator

[Deployed URL](https://project-trip-coordinator.onrender.com/trips)

![Team Photo](https://github.com/user-attachments/assets/1bc7dd95-9a44-4531-a615-6a86f4e7dac8)

TODO: short project description, some sample screenshots or mockups
The Trip Coordiator app is designed to help you get your trip off the ground. Our app easily allows you to input your trip window and see when your trip companions are available. From there, it immediately provides you with a base cost of travel, allowing you to judge the feasability of the trip and sell it to your friends.

## Architecture

TODO: descriptions of code organization and tools and libraries used

## Setup

### Installation

1. `npm install`
2. `npm run dev`

### Image Upload
Two options:
* Use the provided script by running the command `cd scripts && bash image_uploader.sh && cd ..` from the root directory
* Upload from [the dedicated site](https://tripcoordinator-upload.onrender.com/)

### Formatting

For consistent styling across team members, I recommend everyone install the Prettier Code Formatter ([extension in VSCode](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode))  
I also recommend adding the following rules to your VSCode settings.json file if they aren't already. You can access your settings.json file with the following shortcut:
1. CMD+Shift+P to open command palette
2. Search "user settings"
3. Select "Preferences: Open User Settings (JSON)"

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

Andrew Ellis, Cha Krupka, Jake Olson, Josh Wolfson

## Acknowledgments
