const express = require("express");
const app = express();

// مهم (VERY IMPORTANT)
app.use(express.static("public"));

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});