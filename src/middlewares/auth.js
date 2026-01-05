import jwt from 'jsonwebtoken'

const checkAuth = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({error: 'No token provided'});
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  res.locals.userId = decoded.id;

  next();
}

export default checkAuth;