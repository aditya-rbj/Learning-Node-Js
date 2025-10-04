const express = require("express");
const useRouter = require("./routes/userRoute");
const getlogs = require("./middleware/logger");

const PORT = 8000;

const app = express();

app.use(express.json());

// logs middleware
app.use(getlogs);

app.use("/user", useRouter);

app.listen(PORT, () => {
  console.log("Server has started");
});
