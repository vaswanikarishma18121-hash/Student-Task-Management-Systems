// This checks if the student is logged in or not
function isLoggedIn(req, res, next) {
  if (req.session.userId) {
    next(); // logged in, so go ahead
  } else {
    req.session.message = 'Please login first';
    res.redirect('/login');
  }
}

module.exports = { isLoggedIn };
