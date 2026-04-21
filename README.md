# SUI MUI Project

## Overview
SUI MUI is a web application that replicates the front-end design of IncyWincy.in. This project is structured to facilitate both front-end and back-end development using React, Redux, and TypeScript.

## Project Structure
```
SUI-MUI
├── client
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   │   └── index.ts
│   │   ├── features
│   │   │   └── index.ts
│   │   ├── pages
│   │   │   └── Home.tsx
│   │   ├── redux
│   │   │   ├── store.ts
│   │   │   └── rootReducer.ts
│   │   ├── theme
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── server
│   ├── src
│   │   ├── controllers
│   │   │   └── index.ts
│   │   ├── models
│   │   │   └── index.ts
│   │   ├── routes
│   │   │   └── index.ts
│   │   ├── app.ts
│   │   └── types
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (latest LTS version)
- npm (comes with Node.js)
- TypeScript

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd SUI-MUI
   ```

2. Navigate to the client directory and install dependencies:
   ```
   cd client
   npm install
   ```

3. Navigate to the server directory and install dependencies:
   ```
   cd ../server
   npm install
   ```

### Running the Application

#### Client
To start the client application, navigate to the client directory and run:
```
cd client
npm start
```

#### Server
To start the server application, navigate to the server directory and run:
```
cd server
npm start
```

### Folder Structure Explanation
- **client**: Contains all the front-end code, including React components, Redux state management, and assets.
- **server**: Contains the back-end code, including API routes, controllers, and models.

### Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

### License
This project is licensed under the MIT License. See the LICENSE file for more details.