const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

let myFriends = []; 

// --- NEW: Simple Login Check ---
app.post('/login', (req, res) => {
    // Check if they typed the secret password
    if (req.body.password === "1234") {
        res.send("Success"); // Password is correct
    } else {
        res.status(401).send("Wrong password!"); // Password is wrong
    }
});

// Receive a friend request 
app.post('/add-friend', (req, res) => {
    let newFriend = req.body; 

    // --- NEW: Grab their IP address (like Caller ID) ---
    // Note: Node sometimes adds '::ffff:' to the front of local IPs. 
    // The .replace() command just cleans that up so it's easier to read.
    newFriend.ip = req.ip.replace('::ffff:', ''); 

    myFriends.push(newFriend);
    console.log(`🎉 New friend: ${newFriend.name} connected from IP: ${newFriend.ip}`);
    
    res.send("Success");
});

// Send our list of friends to our own webpage
app.get('/friends', (req, res) => {
    res.json(myFriends);
});

// Start the server
app.listen(3000, '0.0.0.0', () => {
    console.log("Server is running! The secret password is '1234'");
});