const express = require('express');
const router = express.Router();
const {
  getPlatforms,
  addPlatform,
  deletePlatform,
} = require('../controllers/platformController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .get(getPlatforms)
  .post(addPlatform);

router.route('/:id')
  .delete(deletePlatform);

module.exports = router;
