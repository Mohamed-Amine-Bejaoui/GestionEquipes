const express = require("express");
const mongoose = require("mongoose");
const config = require("config");
const cors = require("cors");
const userRoutes = require("./routes/userRoute");
const productRoutes = require("./routes/productRoutes");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); 
app.use(cors());         

const mongo_uRI = config.get("mongo_uRI");

mongoose.set("strictQuery", true);
mongoose
  .connect(mongo_uRI)
  .then(() => console.log("MongoDB connected..."))
  .catch((err) => console.error(err));

const port = process.env.PORT || 3001;

app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.listen(port, () =>
  console.log(`Server running on port ${port}`)
);
