// server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// pin check
const ADMIN_PIN = "9@#56785"; 

app.post("/check-pin", (req, res) => {
  const { pin } = req.body;
  if(pin === ADMIN_PIN){
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.listen(3000, () => console.log("Pin API running on port 3000"));