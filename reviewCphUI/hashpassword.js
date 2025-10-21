const bcrypt = require("bcrypt");
require("dotenv").config();

async function run() {
  const password = "admin123"; 
  const hash = await bcrypt.hash(password, 10);
  console.log("Password hash:", hash);
}

run();
