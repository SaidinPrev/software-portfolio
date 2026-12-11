# TCP Echo Server
In this project, I built a TCP server that clients can connect to and send data to. The server echoes the received bytes back to the client that sent them.

I built this project to learn how to build a Node.js server that handles TCP connections. I also wanted to learn how to use event listeners to manage client connections and handle errors.

## Running locally

Tested with Node.js 26.14.0. From the project folder, run these commands.

```bash
npm ci
npx tsc
node dist/server.js
```

The server should print `Server is listening to port 3000`.

## Manual tests

### Basic echo
Leave the server running in the first terminal. Open a second terminal and connect with Netcat.

```bash
nc 127.0.0.1 3000
```
In the client terminal, type hello and press Enter. You should see hello echoed on the next line. The server logs the connection, the active connection count, the local and remote addresses and ports, and the number of bytes received.

### Backpressure
Leave the server running and run `node dist/client.js` in another terminal. The test client sends 16 MiB and pauses reading echoes for two seconds. As outgoing bytes build up, the server pauses reading from that client. It resumes reading when the socket emits drain.

Look for Backpressure detected and Backpressure relieved. Resuming socket. in the server terminal. The client should print Received 16777216 bytes and exit.

### Graceful shutdown
1. Leave a Netcat client connected and press `Ctrl+C` in the server terminal. The server prints `Shutting down....`
2. Send another line through the original client. It should still receive an echo. In a third terminal, `nc -vz 127.0.0.1 3000` should report Connection refused.
3. Disconnect the original client. The server exits after the last connection closes.