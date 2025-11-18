const router = require('express').Router();
const u = require('../controllers/user.controller');
const auth = require('../middleware/auth');

// PROTECTED: GET + DELETE
router.get('/', auth, u.getAll);
router.get('/:id', auth, u.getById);
router.delete('/:id', auth, u.removeById);
router.delete('/', auth, u.removeAll);

// PUBLIC: POST + PUT
router.post('/', u.create);
router.put('/:id', u.updateById);

module.exports = router;
