import { io } from "socket.io-client";

let socket = null;


// Connect Socket

export const connectSocket = (userId) => {
  if (socket && socket.connected) {
    return socket;
  }

  socket = io(import.meta.env.VITE_SOCKET_URL, {
    withCredentials: true,
    autoConnect: false,
  });

  socket.connect();

  socket.on("connect", () => {
    console.log("Socket Connected:", socket.id);

    socket.emit("join-user", userId);
  });

  socket.on("disconnect", () => {
    console.log("Socket Disconnected");
  });

  socket.on("connect_error", (err) => {
    console.error("Socket Error:", err.message);
  });

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};