const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy (Render/Railway/Heroku pakai reverse proxy)
app.set('trust proxy', 1);

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
const indexRoutes = require('./routes/index');
const servicesRoutes = require('./routes/services');
const aboutRoutes = require('./routes/about');
const contactRoutes = require('./routes/contact');
const calculatorRoutes = require('./routes/calculator');

app.use('/', indexRoutes);
app.use('/services', servicesRoutes);
app.use('/about', aboutRoutes);
app.use('/contact', contactRoutes);
app.use('/calculator', calculatorRoutes);

const { router: orderRouter } = require('./routes/order');
app.use('/', orderRouter);
app.use('/', require('./routes/payment'));
app.use('/', require('./routes/invoice'));
app.use('/', require('./routes/admin'));

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found', currentPage: '' });
});

app.listen(PORT, () => {
  console.log(`Tax Service website running at http://localhost:${PORT}`);
});
