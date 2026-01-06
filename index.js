require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db.config");
const authRouter = require("./router/auth.routes");
const BrandRouter = require("./router/brand.routes");
const CarRouter = require("./router/car.routes");
const errorMiddleware = require("./middleware/error.middleware");
const logger = require("./utils/logger");
const adminRouter = require("./router/admin.routes");

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

connectDB();

app.use(authRouter);
app.use(BrandRouter);
app.use(CarRouter);
app.use(adminRouter)


app.use(errorMiddleware);


app.use("/images", express.static("upload/images"));

const PORT = +process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server ishlayabdi", PORT);
});
