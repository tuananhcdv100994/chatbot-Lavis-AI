// vite.config.js

// This configuration file tells the Vite development server how to behave.
export default {
  server: {
    // This setting ensures the server is accessible from your local network.
    // It's equivalent to the '--host 0.0.0.0' flag you are already using.
    host: '0.0.0.0',

    // This is the crucial part to fix the ngrok '403 Forbidden' error.
    // It creates a whitelist of hosts that are allowed to connect.
    // We are allowing any host that ends with '.ngrok-free.app'.
    allowedHosts: ['.ngrok-free.app'],
  },
};
