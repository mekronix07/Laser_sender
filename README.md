# Laser Scanner - Sender Dashboard

The Sender Dashboard component of the Laser Scanner application. This standalone app lets you send messages that will appear instantly on the Receiver dashboard.

## Features

- Send real-time messages to the Receiver dashboard
- View message history
- Modern dark theme UI
- Connects to Firebase Realtime Database

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This will install all required dependencies:
- React
- React Router Dom
- Firebase

### 2. Run the Application

```bash
npm start
```

This will start the development server and open the Sender dashboard in your browser at [http://localhost:3000](http://localhost:3000).

### 3. Accessing from Different Devices on the Same Network

To access the Sender dashboard from different devices on the same network:

1. Find your local IP address:
   - On Windows: Run `ipconfig` in Command Prompt and look for IPv4 Address
   - On macOS/Linux: Run `ifconfig` or `ip addr` in Terminal and look for inet address

2. Access using your IP address:
   - Sender Dashboard: `http://<your-ip-address>:3000`

3. Make sure your firewall allows connections on port 3000.

## Building for Production

To build the application for production:

```bash
npm run build
```

This creates a `build` directory with optimized production files that can be deployed to any static hosting service.
