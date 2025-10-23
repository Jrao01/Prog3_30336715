const express = require('express');
const router = express.Router();
const {PostUsers,GetUsers,GetUsers2,PutUsers,DeleteUsers} = require('../controllers/usersControllers.js');

router.get('/users',GetUsers);
router.get('/users/:id',GetUsers2);
router.post('/users',PostUsers);
router.put('/users/:id',PutUsers);
router.delete('/users/:id',DeleteUsers);

module.exports = router;
