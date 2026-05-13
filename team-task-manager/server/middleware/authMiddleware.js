import jwt from "jsonwebtoken";

import db from "../config/db.js";

const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization?.startsWith(
      "Bearer"
    )
  ) {
    token =
      req.headers.authorization.split(" ")[1];

    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      const sql =
        "SELECT * FROM users WHERE id=?";

      db.query(
        sql,
        [decoded.id],
        (err, result) => {
          if (
            err ||
            result.length === 0
          ) {
            return res
              .status(401)
              .json({
                message:
                  "Not Authorized",
              });
          }

          req.user = result[0];

          next();
        }
      );
    } catch (error) {
      return res.status(401).json({
        message: "Invalid Token",
      });
    }
  } else {
    return res.status(401).json({
      message: "No Token",
    });
  }
};

export { protect };