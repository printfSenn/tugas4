const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/taskController');

router.use(auth);

router.post('/', c.create);
router.get('/', c.getAll);
router.get('/:id', c.getById);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
