
require("dotenv").config();
const express = require("express");
const app = express();
const instagramRouter = require("./instagramRouterFile"); // change file name accordingly

app.use(express.json());

// Mount the router
app.use("/", instagramRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
