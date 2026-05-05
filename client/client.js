const io = require("socket.io-client");
const readline = require("readline");
const { get } = require("http");

const SERVER_URL = "http://localhost:5000";

const socket = io(SERVER_URL, {
  transports: ["websocket", "polling"],
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const getUsername = () => {
  return new Promise((resolve) => {
    rl.question("Enter your username: ", (answ) => {
      resolve(answ.trim());
    });
  });
};

const sendMessage = (message) => {
  if (message === "/exit") {
    console.log("Exiting chat...");
    socket.disconnect();
    rl.close();
    process.exit(0);
  }

  socket.emit("chat_message", {
    username,
    message,
    timestamp: new Date().toLocaleDateString(),
  });
};

const displayMessage = (data, isOwn) => {
  const { username: sender, message, timestamp } = data;
  const prefix = isOwn ? "You" : sender;
  console.log(`[${timestamp}] ${prefix}: ${message}`);
};

let username = "";

socket.on("connect", () => {
  console.log("Connected to the server.");

  getUsername().then((name) => {
    username = name;
    socket.emit("set_username", { username });
    console.log(`Welcome, ${username}! You can start chatting now.`);
    rl.setPrompt(">> ");
    rl.prompt();
  });
});

socket.on("user_joined", (data) => {
  const { username } = data;
  console.log(`${username} has joined the chat.`);
});

socket.on("user_left", (data) => {
  const { username } = data;
  console.log(`${username} has left the chat.`);
});

socket.on("users_list", (data) => {
  const { users } = data;
  console.log("Users in the chat:");
  users.forEach((user) => {
    console.log(`- ${user}`);
  });
});

socket.on("chat_message", (data) => {
  const isOwn = data.username === username;
  displayMessage(data, isOwn);
});

socket.on("disconnect", () => {
  console.log("Disconnected from the server.");
  rl.close();
  process.exit(0);
});

rl.on("line", (input) => {
  const message = input.trim();
  if (message) {
    sendMessage(message);
  }
  rl.prompt();
}).on("close", () => {
  console.log("Exiting chat...");
  socket.disconnect();
  process.exit(0);
});
