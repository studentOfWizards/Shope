module.exports.isAuthenticated = function (req, res, next) {
    console.log("RSU", req.session.user)
    if (req.session.user) {console.log("LOGGED IN"); next()}
    else next('route')
}


module.exports.isAdmin = function (req, res, next) {
    console.log("RSA", req.session.admin)
    if (req.session.admin) {console.log("IS ADMIN"); next()}
    else {console.log("NOT ADMIN"); next('route')}
}


