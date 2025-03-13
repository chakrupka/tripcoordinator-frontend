![Team Photo](https://github.com/user-attachments/assets/1bc7dd95-9a44-4531-a615-6a86f4e7dac8)

# TripTies

[Deployed URL](https://project-trip-coordinator.onrender.com/trips)

The TripTies app is designed to help you get your trip off the ground. Our app easily allows you to input your destination and trip window and see when your trip companions are available. From there, you can enter flight information and track when and from where people will arrive to your shared destination. TripTies is the app to help you turn your vacation ideas into a reality.

## Architecture

Frontend: React, Sass CSS, FontAwesome, Vite

Backend: Express.js, Firebase, MongoDB, Mongoose

## Setup

### Installation and Local Deployment

1. Run `npm install`
2. Create a .env file

- To connect to the deployed backend, include a vite variable `VITE_BACKEND_URL=https://project-api-trip-coordinator.onrender.com`
- To connect to the local backend, instead set vite variable `VITE_BACKEND_URL = 'http://localhost:9090'`
- To enable flight lookup, add vite variable `VITE_API_KEY=60b11aba6b3873c7e024af5dc5fa4716`
  - Sometimes the api key breaks. Use backup `79d9fb0050978f5826c8b1c52a4ec2c0`if not working.

5. Run `npm run dev`

### Image Upload

Two options:

- Use the provided script by running the command `cd scripts && bash image_uploader.sh && cd ..` from the root directory
- Upload from [the dedicated site](https://tripcoordinator-upload.onrender.com/)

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

## Authors

Andrew Ellis, Cha Krupka, Jake Olson, Josh Wolfson

## Acknowledgments

We would like to thank Tim Tregubov for a great term of Web Dev and for his guidance in how to manage a successful project.
