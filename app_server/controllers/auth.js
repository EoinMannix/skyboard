const passport = require('passport');
const Account = require('../../app_api/models/account');


const login = function(req, res){
    res.render('login', { title: 'Login', error: req.flash('error') });
};


const register = function(req, res){
    res.render('register', { title: 'Register', error: req.flash('error') });
};

const doRegister = async function(req, res, next) {
    
    try {
        const account = new Account({ username: req.body.username });
        await Account.register(account, req.body.password);
        passport.authenticate('local')(req, res,  () => {
            res.redirect('/');
        });
    }

    catch (err) {
        res.render('register', { title: 'Register', error: err.message });
    }

};

const doLogin = function(req, res) {
    res.redirect('/')
}; 

const logout = function(req, res, next) {
    req.logout(err => {
        if (err) return next(err);
        res.redirect('/');
    });
};

module.exports = {
    login,
    register,
    doRegister,
    doLogin,
    logout
};