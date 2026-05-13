import db from "../config/db.js";

const createProject = (
  req,
  res
) => {
  const { title, description } =
    req.body;

  const sql = `
  INSERT INTO projects
  (title,description,created_by)

  VALUES (?,?,?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      req.user.id,
    ],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Project Created",
      });
    }
  );
};

const getProjects = (
  req,
  res
) => {
  const sql = `
  SELECT projects.*,

  users.name AS createdBy

  FROM projects

  JOIN users
  ON projects.created_by = users.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json(err);
    }

    res.json(result);
  });
};

export {
  createProject,
  getProjects,
};