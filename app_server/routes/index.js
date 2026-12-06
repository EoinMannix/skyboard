const express = require('express');
const router = express.Router();
const passport = require('passport');

const ctrlFlights = require('../controllers/flights');
const ctrlAuth = require('../controllers/auth');

/* GET Flights pages*/
router.get('/', ctrlFlights.dashboard);
router.post('/airports/new', ctrlFlights.airportCreate);

/* Account pages */
router.get('/login', ctrlAuth.login);
router.post('/login',
    passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }),
    ctrlAuth.doLogin
);
router.get('/register', ctrlAuth.register);
router.post('/register', ctrlAuth.doRegister);
router.get('/logout', ctrlAuth.logout);

module.exports = router;