// routes/newsRoutes.js

const express = require('express');
const router = express.Router();
// เพิ่ม createNews เข้ามา
const { getAllNews, getNewsById, createNews } = require('../controllers/newsController');

// ... (โค้ด router.get ของเดิม) ...

// @route   POST /api/news
// @desc    Create a new news item
router.post('/', createNews); // <-- เพิ่ม route นี้เข้าไป

module.exports = router;