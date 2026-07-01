const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    
    // Join user personal room
   
    socket.on("join-user", (userId) => {
      socket.join(`user-${userId}`);
      console.log(`User joined room: user-${userId}`);
    });

  
    // Join post room (for live likes/comments)
  
    socket.on("join-post", (postId) => {
      socket.join(`post-${postId}`);
    });

   
    // Like post (REAL-TIME)
  
    socket.on("like-post", ({ postId, postOwnerId, username }) => {
      // Send update to all users viewing post
      io.to(`post-${postId}`).emit("post-liked", {
        postId,
      });

      // Send notification to owner
      io.to(`user-${postOwnerId}`).emit("notification", {
        type: "like",
        message: `${username} liked your post`,
        postId,
      });
    });

    
    // New post broadcast
    
    socket.on("new-post", (post) => {
      socket.broadcast.emit("post-created", post);
    });

   
    // Disconnect
   
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

const getIO = () => io;

module.exports = { initSocket, getIO };