import db from "../config/db.js";

const getUsers = (
  req,
  res
) => {
  const sql =
    "SELECT id,name,email,role FROM users";

  db.query(sql, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json(err);
    }

    res.json(result);
  });
};

export { getUsers };