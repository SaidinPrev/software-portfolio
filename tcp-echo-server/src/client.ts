import { createConnection } from "node:net";

const client = createConnection({host: "127.0.0.1", port: 3000});
let chunksSent: number = 0;
let bytesReceived: number = 0;
const chunkToSend = Buffer.alloc(8 * 1024, bytesReceived);

client.on("connect", () => {
    client.pause();
    setTimeout(() => {
        client.resume();
    },2000);
    sendMore();
});

client.on("data", (chunk)=> {
    bytesReceived += chunk.length;
    if (bytesReceived === 2048 * chunkToSend.length) {
        console.log(`Received ${bytesReceived} bytes`);
        client.end();
    }
});

const sendMore = ():void => {
    while(chunksSent < 2048) {
        const canContinueWriting = client.write(chunkToSend);
        chunksSent += 1;
        if(!canContinueWriting) return;
    }
}

client.on("drain", sendMore);