function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Gecersiz JSON gonderildi' });
  }
  console.error(err);
  res.status(500).json({ message: 'Sunucuda bir hata olustu' });
}

module.exports = errorHandler;
