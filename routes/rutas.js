const router = require('express').Router();

router.get('/', (req, res) => {
    res.render('pages/index', { title: 'Inicio' });
});

router.get('/nosotros', (req, res) => {
    res.render('pages/nosotros', { title: 'Nosotros' });
});

router.get('/servicios', (req, res) => {
    res.render('pages/servicios', { title: 'Servicios' });
});

router.get('/contactenos', (req, res) => {
    res.render('pages/contactenos', { title: 'Contáctenos' });
});

module.exports = router;
