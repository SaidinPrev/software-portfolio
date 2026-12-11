import { createServer, type Socket } from "node:net";

const server = createServer();
const activeSockets = new Set<Socket>();

server.on("listening", () => {
    console.log("Server is listening to port 3000");
});

server.on("connection",(socket) => {
    activeSockets.add(socket);
    console.log("A client has connected. Active connections: ", activeSockets.size);

    console.log("Remote adress:", socket.remoteAddress);
    console.log("Remote port:", socket.remotePort);

    console.log("Local adress:", socket.localAddress);
    console.log("Local port:", socket.localPort);

    socket.on("data",(chunk) => {
        console.log(`Received ${chunk.length} bytes`);
        const canContinueWriting = socket.write(chunk);

        if(!canContinueWriting){
            console.log("Backpressure detected")
            socket.pause();
        }
    })

    socket.on("end",() => {
        console.log("The client finished sending data");
    })

    socket.on("error", (error) => {
        console.error(error.message);
    });

    socket.on("close", () => {
        activeSockets.delete(socket);
        console.log("Client disconnected. Active connections: ", activeSockets.size)
    })

    socket.on("drain", () => {
        console.log("Backpressure relieved. Resuming socket.");
        socket.resume();
    })

})

server.on("error", (error) => {
    console.error(error.message);
    process.exitCode = 1;
});

process.once("SIGINT", () => {
    console.log("Shutting down...");
    server.close();
})

server.listen(3000);