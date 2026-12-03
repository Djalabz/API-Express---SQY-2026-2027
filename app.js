const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors')
const db = require('./config/db')
const cookieParser = require('cookie-parser')
const { Server } = require("socket.io")
const http = require("http")

// Définitions des routers
const userRouter = require("./routes/user")
const productRouter = require("./routes/product")

// Convertit toutes les entrées depuis JSON
app.use(express.json())
app.use(cookieParser())

// Création du server (socket io)
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } })


// Gestion des événements sockets.Io
io.on('connection', (socket) => {
  console.log('Client connected' + socket.id);

  socket.on('message', (message) => {
    console.log('Message received:', message);
    
    // Renvoit des messages à tous les clients 
    io.emit('message', message);
  });

  // Handle disconnections
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});


// Les options des CORS : qui peut faire des requetes ? Quel type ?
let corsOptions = {
  origin: "http://localhost:5173",
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
} 

// On utilise les CORS dans l'ensemble de l'application
app.use(cors(corsOptions))

// ROUTES 
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Mise en place du router -> Les routes sont regroupés poar catégories, ici toutes celles liées aux user 
// seront disponibles après /user au niveau du endpoint 
app.use('/user', userRouter)
app.use('/product', productRouter)


// On spécifie que notre app écoute les requetes arrivant sur le port 3000
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });

server.listen(port, () => {
  console.log(`Server et socket.io démarré sur le port ${port}`)
})