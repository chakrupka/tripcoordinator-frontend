![Team Photo](https://github.com/user-attachments/assets/1bc7dd95-9a44-4531-a615-6a86f4e7dac8)

# TripTies

[Deployed URL](https://project-trip-coordinator.onrender.com/)

The TripTies app is designed to help you get your trip off the ground. Our app easily allows you to input your destination and trip window and see when your trip companions are available. From there, you can enter flight information and track when and from where people will arrive to your shared destination. TripTies is the app to help you turn your vacation ideas into a reality.

[More information and demos can be found here!](https://www.notion.so/brunchlabs/ea26acd6e0e7496dace6cf48a0ed63aa?v=7b295dc7436d4af0b2e86e48facf7145&p=1b38bd7f678780ac8240f32fcaf6e497&pm=c)

[Some flights for demoing / testing](https://oil-broker-a80.notion.site/TripTies-Example-Flights-1af3ca485cec80968cf9ce13d0d5984e)

## Architecture

The frontend was built using Vite using React + JavaScript. The following external libraries / modules were used:

- Zustand with Immer for simple and immutable state-management
- Firebase for account creation and authentication
- Axois for request handling
- FontAwesome for icons
- Sass for CSS flexability
- react-calender for the Dates screen
- react-datepicker for the Trip Creation screen
- react-form-stepper for the progress bar
- Leaflet for the Map
- AWS S3 for image storage

## Setup

### Installation and Local Deployment

1. Run `npm install`
2. Create a .env file

- To connect to the deployed backend, include a vite variable `VITE_BACKEND_URL=https://project-api-trip-coordinator.onrender.com`
- To connect to the local backend, instead set vite variable `VITE_BACKEND_URL = 'http://localhost:9090'`
- To enable flight lookup, add vite variable `VITE_API_KEY=60b11aba6b3873c7e024af5dc5fa4716`
  - Sometimes the api key breaks. Use backup `79d9fb0050978f5826c8b1c52a4ec2c0`if not working.

5. Run `npm run dev`

### Formatting

For consistent styling across team members, it is recommended to install the Prettier Code Formatter ([extension in VSCode](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode))  
It is also recommended to the following rules to your VSCode settings.json file if they aren't already. You can access your settings.json file with the following shortcut:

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

### Static Image Upload

Two options:

- Use the provided script by running the command `cd scripts && bash image_uploader.sh && cd ..` from the root directory
- Upload from [the dedicated site](https://tripcoordinator-upload.onrender.com/)

## Deployment

The frontend is deployed as a static site through Render

## Authors

Andrew Ellis, Cha Krupka, Jake Olson, Josh Wolfson

## Acknowledgments

This project was created for COSC52 at Dartmouth College taught by Professor Tim Tregubov, Feb-Mar 2025

We would like to thank Professor Tregubov for a great term of Web Dev and for his guidance in how to manage a successful project.
