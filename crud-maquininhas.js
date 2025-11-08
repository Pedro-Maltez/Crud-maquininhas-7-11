const express = require('express');
const app = express();

app.use(express.json());

let users = [];
let uid = 0;

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.post('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

app.post('/api/createAccount', (req, res) => {

  if(req.body.document.length === 11 || req.body.document.length === 14){
    const newUser = {
    accountId: uid + 1,
    ownerName: req.body.ownerName,
    document: req.body.document,
    balance: '0.00'
    };

    uid = uid + 1;

    res.json(newUser)
    users.push(newUser);
    res.status(201).json(newUser);
  }else{
    res.status(201).json('CPF OU CNPJ incorretos');
  }
  
});


app.listen(8080, () => {
  console.log('REST API server running on port 8080');
});