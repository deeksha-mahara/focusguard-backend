/**
 * API routes
 * @module routes/api
 */

const express = require('express');
const { saveUserData, loadUserData } = require('../controllers/userController');

const router = express.Router();

/**
 * POST /api/save
 * Save or update user data
 * Body: { email, blocklist, schedule, stats }
 */
router.post('/save', saveUserData);

/**
 * GET /api/load
 * Load user data by email
 * Query: ?email=user@example.com
 */
router.get('/load', loadUserData);

module.exports = router;
