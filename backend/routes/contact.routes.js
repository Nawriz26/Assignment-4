const router = require('express').Router();
const c = require('../controllers/contact.controller');
const auth = require('../middleware/auth');

// PROTECTED: GET + DELETE
router.get('/', auth, c.getAll);
router.get('/:id', auth, c.getById);
router.delete('/:id', auth, c.removeById);
router.delete('/', auth, c.removeAll);

// PUBLIC: POST + PUT (leave open per assignment)
router.post('/', c.create);
router.put('/:id', c.updateById);

module.exports = router;
