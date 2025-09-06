module.exports = (req, res) => {
  res.json({
    slug: req.query.slug || null,
    query: req.query,
    message: "Route berhasil kebaca 🎉"
  });
};
