const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Import routers correctly
const pageRouter = require("./routes/pages");
const { router: bookingsRouter, userInfor } = require("./routes/bookings");

// Use routers
app.use(pageRouter);
app.use(bookingsRouter);

app.set("view engine", "ejs");

// Render EJS view
app.get("/bookings", (req, res) => {
  res.render("bookings", { users: userInfor });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
