const express = require('express');
const { exec } = require('child_process');

const app = express();

// This is the ONLY tool you need to read Thunder Client's JSON messages
app.use(express.json()); 

let messages = []; // Our server's memory box

// 1. LOGIN
app.post('/login', (req, res) => {
    if (req.body.password === 'whatigive') {
        res.send("Login Success!");
    } else {
        res.send("Wrong Password!");
    }
});

// 2. SCAN THE NETWORK
app.get('/scaney', (req, res) => {
    exec('arp -a', (error, stdout) => {
        if (error) return res.send("Scan failed.");
        res.send(stdout);
    });
});

// 3. SEND A MESSAGE
app.post("/sendmsg", (req, res) => {
    let myIp = req.ip.replace('::ffff:', '');

    let newMsg = {
        from: myIp,
        to: req.body.toIp, 
        text: req.body.text
    };

    messages.push(newMsg);
    res.send("Message Sent!");
});

// 4. READ THE CHAT
app.post("/getmsgs", (req, res) => {
    let myIp = req.ip.replace('::ffff:', '');
    let targetIp = req.body.targetIp;

    // Grab only the messages between me and the target IP
    let ourChat = messages.filter(m => 
        (m.from === myIp && m.to === targetIp) || 
        (m.from === targetIp && m.to === myIp)
    );

    res.json(ourChat);
});

app.listen(3000, '0.0.0.0', () => {
    console.log("Server running! Ready for Thunder Client.");
});