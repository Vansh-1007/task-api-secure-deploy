const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/config");

exports.login = (req, res) => {
    const { username } = req.body;

    const token = jwt.sign({ username }, JWT_SECRET, {
        expiresIn: "1h"
    });

    res.json({ token });
};