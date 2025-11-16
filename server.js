const express = require("express");
const path = require("path");
const morgan = require("morgan");

const app = express();
app.use(morgan());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// routers
const pageRouter = require("./routes/pages");
const { router: bookingsRouter, userInfor } = require("./routes/bookings");
const productRouter = require("./routes/products");
const orderRouter = require("./routes/orders");

// Use routers
app.use(pageRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.set("view engine", "ejs");

// Render EJS view
app.get("/bookings", (req, res) => {
  res.render("bookings", { users: userInfor });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
