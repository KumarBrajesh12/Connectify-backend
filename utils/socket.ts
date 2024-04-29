// socket.ts

import { Server as SocketIOServer } from 'socket.io';
import { Server } from 'http';

let io: SocketIOServer;

export const startWebSocketServer = (server: Server) => {
  io = new SocketIOServer(server);

  // Listen for connection events
  io.on('connection', (socket) => {
    console.log('A user connected');

    // Handle disconnection events
    socket.on('disconnect', () => {
      console.log('User disconnected');
    });
  });
};

export const getSocketIOInstance = () => {
  if (!io) {
    throw new Error('Socket.IO instance is not initialized');
  }
  return io;
};
