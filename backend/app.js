const express = require("express");
const bodyParser = require("body-parser");
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { authenticateToken, geneRateAccessToken } = require("./middleware");
const dataPath = path.join(__dirname, 'userdata.json');
const readData = () => JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const writeData = (obj) => fs.writeFileSync(dataPath, JSON.stringify(obj, null, 2));
let jsonData = readData();

const app = express();
const router = express.Router();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); 
app.use(cors());
app.use('/', router);


router.post('/signup', (req, res) => {
    const { name, email, password, walletBalance = 2000 } = req.body;
    if (!name || !email || !password) return res.status(400).send('All fields are required');
    jsonData = readData();
    jsonData.users = jsonData.users || [];
    const nextId = jsonData.users.reduce((max, u) => Math.max(max, Number(u.UserId) || 0), 0) + 1;
    const newUser = { UserId: nextId, name, email, password, walletBalance };
    jsonData.users.push(newUser);
    writeData(jsonData);
    return res.status(201).send(newUser);
});


// login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    jsonData = readData();
    const user = jsonData.users.find(u => u.email === email && u.password === password);
    if (!user) return res.status(401).send('Email or Password is incorrect');
    const accessToken = geneRateAccessToken(user);
    return res.status(200).send({ userId: user.UserId, accessToken });
});

// list buses
router.get('/buses', (req, res) => {
    jsonData = readData();
    return res.status(200).send(jsonData.Bus || []);
});

// get user's wallet balance
router.get('/api/:id', (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).send({ error: 'Invalid id' });
    jsonData = readData();
    const user = jsonData.users.find(u => Number(u.UserId) === id);
    if (!user) return res.status(404).send({ error: 'User not found' });
    const balance = typeof user.walletBalance === 'number' ? user.walletBalance : Number(user.walletBalance || 0);
    return res.status(200).send({ UserId: user.UserId, walletBalance: balance });
});

// create booking and deduct wallet
router.post('/users/bookings/:id/', (req, res) => {
    try {
        const id = Number(req.params.id);
        if (Number.isNaN(id)) return res.status(400).send({ error: 'Invalid user id' });
        const { busId, amount } = req.body;
        if (!busId || amount === undefined) return res.status(400).send({ error: 'busId and amount are required' });

        jsonData = readData();
        const user = jsonData.users.find(u => Number(u.UserId) === id);
        if (!user) return res.status(404).send({ error: 'User not found' });

        const bus = (jsonData.Bus || []).find(b => String(b.busId) === String(busId));
        if (!bus) return res.status(404).send({ error: 'Bus not found' });

        const amt = Number(amount);
        if (Number.isNaN(amt) || amt <= 0) return res.status(400).send({ error: 'Invalid amount' });

        user.walletBalance = typeof user.walletBalance === 'number' ? user.walletBalance : Number(user.walletBalance || 0);
        if (user.walletBalance < amt) return res.status(400).send({ error: 'Insufficient wallet balance' });

        user.walletBalance = Number((user.walletBalance - amt).toFixed(2));

        // create booking
        jsonData.Bookings = jsonData.Bookings || [];
        const bookingId = `bk-${Date.now()}`;
        const booking = {
            UserId: id,
            bookingId,
            busId,
            amount: amt,
            status: 'Success',
            createdAt: new Date().toISOString()
        };
        jsonData.Bookings.push(booking);
        writeData(jsonData);

        return res.status(201).send({ booking, walletBalance: user.walletBalance });
    } catch (err) {
        console.error(err);
        return res.status(500).send({ error: 'Internal server error' });
    }
});

// list bookings for a user
router.get('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).send({ error: 'Invalid user id' });
    jsonData = readData();
    const bookings = (jsonData.Bookings || []).filter(b => Number(b.UserId) === id);
    return res.status(200).send({ bookings });
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});