const JWT_SECRET = process.env.JWT_SECRET || (
  process.env.NODE_ENV !== 'production'
    ? 'development_secret_only'
    : null
);

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET debe estar configurada en producción');
}

module.exports = JWT_SECRET;