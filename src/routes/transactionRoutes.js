const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/transactionController');

router.use(auth);

router.post('/', c.create);
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.delete('/:id', c.remove);

module.exports = router;
