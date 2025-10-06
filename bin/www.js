#!/usr/bin/env node

/**
/* Bootstrap the server/app
*/

import http from 'http';
import mongoose from 'mongoose';
import app from '../src/app.js';
import User from '../src/models/user.model.js';

mongoose.Promise = global.Promise;

logDebug('mongo: ' + process.env.MONGODB_URI + ' autoIndex: ' + (process.env.MONGODB_AUTOINDEX === 'true'));

// Connect to MongoDB with proper error handling for Mongoose 8.x
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    logDebug('Connected to MongoDB successfully');
    seedDatabase();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// Handle connection events
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

const port = normalizePort(process.env.PORT || 3000);
app.set('port', port);

const server = http.createServer(app);

// Listen on provided port, on all network interfaces
server.listen(port);

server.on('error', onError);
server.on('listening', onListening);

/**
 * Normalize a port into a number, string, or false.
 */
function normalizePort(val) {
  var port = parseInt(val, 10);

  if (isNaN(port)) {
    // named pipe
    return val;
  }

  if (port >= 0) {
    // port number
    return port;
  }

  return false;
}

/**
 * Event listener for HTTP server "error" event.
 */
function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  var bind = typeof port === 'string'
    ? 'Pipe ' + port
    : 'Port ' + port;

  // handle specific listen errors with friendly messages
  switch (error.code) {
    case 'EACCES':
      console.error(bind + ' requires elevated privileges');
      process.exit(1);
    case 'EADDRINUSE':
      console.error(bind + ' is already in use');
      process.exit(1);
    default:
      throw error;
  }
}

/**
 * Event listener for HTTP server "listening" event.
 */
function onListening() {
  var addr = server.address();
  var bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  logDebug('Listening on ' + bind);
}

function logDebug(message) {
  if (process.env.NODE_ENV === 'development') {
    console.log(message);
  }
}

async function seedDatabase() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      logDebug('No users found. Creating a default user.');
      const defaultUser = new User({
        username: 'user',
        email: 'user@test.com'
      });
      await defaultUser.save();
      logDebug('Default user created.');
    } else {
      logDebug(`${userCount} user(s) found in the database.`);
    }
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
}