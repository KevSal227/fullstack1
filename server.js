
require('dotenv').config();

// Set up
var express = require('express');
var app = express();
var port = process.env.PORT || 8080;

var mongoose = require('mongoose');
var passport = require('passport');
var flash = require('connect-flash');
var morgan = require('morgan');
var cookieParser = require('cookie-parser');
var bodyParser = require('body-parser');
var session = require('express-session');

var configDB = require('./config/database.js');

// Passport configuration
require('./config/passport')(passport);

// Express configuration
app.use(morgan('dev'));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.set('view engine', 'ejs');

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(flash());

// Database connection
mongoose.connect(configDB.url, {
    dbName: configDB.dbName,
    useNewUrlParser: true,
    useUnifiedTopology: true
}, (err) => {

    if (err) {
        console.error('MongoDB connection failed:', err.message);
        process.exit(1);
    }

    console.log('MongoDB connected successfully');

    var db = mongoose.connection.db;

    // Routes
    require('./app/routes.js')(app, passport, db);

    // Launch server
    app.listen(port, () => {
        console.log('The magic happens on port ' + port);
    });

});
