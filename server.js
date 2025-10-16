const { createServer } = require("node:net");

const server = createServer((socket) => {
  console.log(`A TCP connection is open...`);
  socket.on("data", (data) => {
    console.log("Received data:", data.toString());
  });

  socket.on("end", () => {
    console.log("Client disconnected");
  });

  socket.on("error", (err) => {
    console.error("Socket error:", err);
  });
});

server.listen(9001, () => {
  console.log("Server listening on port 9001");
});
