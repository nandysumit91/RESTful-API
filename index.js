const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require('fs')

const app = express();
const PORT = 8000;

// Middleware- Plugin
app.use(express.urlencoded({extended: false}))

// Routes

app.get('/users', (req, res) => {
    const html = `
    <ul>
    ${users.map(user => `<li>${user.first_name}`).join("")}
    `;
    res.send(html);
    })

// REST API
app.get('/api/users', (req, res) => {
    
    return res.json(users);
})

app.route('/api/users/:id').get((req, res) => {
    const id = Number(req.params.id);  // convert string to number
    const user = users.find((user) => user.id === id);
    
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }
    return res.json(user);
}).put((req, res) => {
    // Edit user with id
    return res.json({status: "Pending"})
})
.delete((req, res) => {
     // Delete user with id
     return res.json({status: "Pending"})
})

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);  // convert string to number
    const user = users.find((user) => user.id === id);
    
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }
    return res.json(user);
});
 
app.post("/api/users", (req, res) => {
    // TODO: Create new user
    const body = req.body;
    users.push({...body, id: users.length + 1});
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data) => {
        return res.json({ status: "success", id: users.length })
    })
    
})

app.patch("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const body = req.body;

  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  // Update only provided fields
  users[userIndex] = { ...users[userIndex], ...body };

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to update user" });
    }
    return res.json({ status: "success", user: users[userIndex] });
  });
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  const deletedUser = users[userIndex];
  users.splice(userIndex, 1);

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to delete user" });
    }
    return res.json({ status: "success", deleted: deletedUser });
  });
});


app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`))


