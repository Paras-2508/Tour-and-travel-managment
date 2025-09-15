// server.js
const express = require("express");
const {sequelize} = require("./models");
const app = express();
const PORT = 3000;
//import routes

const authRoutes = require("./Routes/authRoutes");
const userRoutes=require("./Routes/userRoutes");


// Middleware to parse JSON data
app.use(express.json());

// Middleware to parse form data (if needed)
app.use(express.urlencoded({ extended: true }));

//use routes
app.use("/api/auth", authRoutes);

app.use("/api/user",userRoutes);
// app.use("/booking", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Route
app.get("/", (req, res) => {
  res.send("Hello, Express Server!");
});
app.get("/login", (req, res) => {
  res.send("Hello, login Server!");
});

//sync database connection
sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connected...');
    return sequelize.sync(); // ensures tables are created
  })
  .then(() => {
    console.log('✅ Models synchronized...');
  })
  .catch(err => console.error('❌ Database connection error:', err));

app.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
