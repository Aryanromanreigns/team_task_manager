import bcrypt from "bcryptjs";

import db from "../config/db.js";

import generateToken from "../utils/generateToken.js";

const registerUser = async (
  req,
  res
) => {
  const {
    name,
    email,
    password,
    role,
  } = req.body;

  const checkSql =
    "SELECT * FROM users WHERE email=?";

  db.query(
    checkSql,
    [email],
    async (err, result) => {
      if (result.length > 0) {
        return res.status(400).json({
          message:
            "User already exists",
        });
      }

      const hashedPassword =
        await bcrypt.hash(password, 10);

      const sql = `
      INSERT INTO users
      (name,email,password,role)

      VALUES (?,?,?,?)
      `;

      db.query(
        sql,
        [
          name,
          email,
          hashedPassword,
          role,
        ],
        (err, result) => {
          if (err) {
            return res
              .status(500)
              .json(err);
          }

          res.status(201).json({
            message:
              "User Registered",
          });
        }
      );
    }
  );
};

const loginUser = (
  req,
  res
) => {
  const { email, password } =
    req.body;

  const sql =
    "SELECT * FROM users WHERE email=?";

  db.query(
    sql,
    [email],
    async (err, result) => {
      if (result.length === 0) {
        return res.status(401).json({
          message: "Invalid Email",
        });
      }

      const user = result[0];

      const match =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!match) {
        return res.status(401).json({
          message:
            "Invalid Password",
        });
      }

      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id),
      });
    }
  );
};

export {
  registerUser,
  loginUser,
};