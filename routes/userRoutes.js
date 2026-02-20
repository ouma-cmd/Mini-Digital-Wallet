const userController = require("../controllers/userController");
const walletController = require("../controllers/walletController");

function router(req, res) {
  const { method, url } = req;
  
  let body = "";



  req.on("data", (chunk) => {
    //na
    //body={"name":mouad}
    //me
    body += chunk.toString();
  });

  req.on("end", async () => {
    // Routes Users
    if (url === "/users" && method === "GET")
      return userController.getUsers(req, res);
    if (url === "/users" && method === "POST")
      return userController.createUser(req, res, body);

    // Routes Wallets
    if (url === "/wallets" && method === "GET")
      return walletController.getWallets(req, res);
    if (url === "/wallets" && method === "POST") 
      return walletController.createWallet(req, res, body);

    // Routes Transactions
    if (url === "/transactions" && method === "POST")
      return walletController.handleTransaction(req, res, body);

    
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
  });
}

module.exports = router;