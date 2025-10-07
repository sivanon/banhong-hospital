const createNews = async (req, res) => {
  try {
    // ดึงข้อมูลจาก request body ที่ส่งมาจากฟอร์ม
    const { title, content, thumbnail_url, published_date } = req.body;

    const newNews = await pool.query(
      "INSERT INTO news (title, content, thumbnail_url, published_date) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, content, thumbnail_url, published_date]
    );

    res.status(201).json(newNews.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = {
  getAllNews,
  getNewsById,
  createNews // <-- เพิ่มฟังก์ชันนี้เข้าไป
};