const fs = require("fs").promises;//fille systeme
const path = require("path");//massar

const usersFile = path.join(__dirname, "../data/users.json");//dirname:folder kaml

async function readUsers() {
  try {
    const data = await fs.readFile(usersFile, "utf-8");//jib lina data mn users.js
    if(!data || data.trim()==''){
        return []
    }
    return   JSON.parse(data);
    
  } catch {
    // If file doesn't exist or JSON is invalid, return empty array
    return [];
  }
}
async function writeUsers(users) {
  console.log("test",users);
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), "utf-8");
}

// GET /users
async function getUsers(req, res) {
  const users = await readUsers();
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(users));
}

// POST /users
async function createUser(req, res, body) {
    console.log("test");
    
  const { name } = JSON.parse(body);
  console.log(name);
  if (!name) {
    res.writeHead(400);
    return res.end(JSON.stringify({ error: "Name is required" }));
  }

  const users = await readUsers(); 
  const newUser = { id: Date.now(), name };
  users.push(newUser)
  await writeUsers(users);

  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(JSON.stringify(newUser));
}

module.exports = { getUsers, createUser, readUsers };
