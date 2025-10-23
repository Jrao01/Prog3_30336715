const express = require('express');
const router = express.Router();
const {Register,Login} = require('../controllers/authControllers.js');

/* GET home page. */
router.get('/about', function(req, res) {
  res.json({
    status: 'success',
    data: {
      NombreCompleto: 'Juan Dawaher',
      cedula: '31576161',
      seccion: '2'
    }
  });
});

router.get('/ping',(req,res)=>{
res.status(200)
})

router.get('/auth/register',Register)
router.get('/auth/login',Login)

module.exports = router;
