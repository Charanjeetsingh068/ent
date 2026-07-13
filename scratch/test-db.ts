import "dotenv/config";
import * as net from "net";

const url = new URL(process.env.DATABASE_URL!);
const host = url.hostname;
const port = parseInt(url.port) || 3306;

console.log(`Checking connection to ${host}:${port}...`);

const socket = new net.Socket();

socket.setTimeout(5000); // 5 second timeout

socket.on("connect", () => {
  console.log("✅ SUCCESS: The database port is open and reachable!");
  socket.destroy();
});

socket.on("timeout", () => {
  console.log("❌ FAILED: Connection timed out. The server is not responding on port 3306.");
  socket.destroy();
});

socket.on("error", (err) => {
  console.log(`❌ FAILED: ${err.message}`);
  socket.destroy();
});

socket.connect(port, host);
