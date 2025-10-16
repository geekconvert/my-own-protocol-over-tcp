const { createConnection } = require("node:net");

// const client = createConnection({ host: "localhost", port: 9001 });

// const message = "hi anish";
// client.write(Buffer.from(message));
// client.end();

class MyProtocol {
  constructor() {
    this.client = createConnection({ host: "localhost", port: 9001 });

    this.ready = false;
    console.log("connection established...");
    this.ready = true;

    this.client.on("end", () => {
      this.ready = false;
      console.log("Retry connection 3-4 times");
    });
  }

  send(data) {
    const payload = `[SOF]\n${data}\n[EOF]`;
    this.client.write(Buffer.from(payload));
  }
}

const c = new MyProtocol();
c.send("hello anish");
