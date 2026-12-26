const fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node", (writeErr) => {
    if (writeErr) {
        console.error("Error writing welcome.txt:", writeErr);
        return;
    }

    fs.readFile("hello.txt", "utf8", (readErr, data) => {
        if (readErr) {
            console.error("Error reading hello.txt:", readErr);
            return;
        }
    console.log(data);
    });
});