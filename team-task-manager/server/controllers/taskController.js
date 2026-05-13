import db from "../config/db.js";

const createTask = (
  req,
  res
) => {
  const {
    title,
    description,
    priority,
    dueDate,
    assignedTo,
    project,
  } = req.body;

  const sql = `
  INSERT INTO tasks
  (title,description,priority,due_date,assigned_to,project_id)

  VALUES (?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      priority,
      dueDate,
      assignedTo,
      project,
    ],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message: "Task Created",
      });
    }
  );
};

const getTasks = (
  req,
  res
) => {
  const sql = `
  SELECT tasks.*,

  users.name AS assignedUser,

  projects.title AS projectTitle

  FROM tasks

  JOIN users
  ON tasks.assigned_to = users.id

  JOIN projects
  ON tasks.project_id = projects.id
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

const updateTask = (
  req,
  res
) => {
  const sql =
    "UPDATE tasks SET status=? WHERE id=?";

  db.query(
    sql,
    [
      req.body.status,
      req.params.id,
    ],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Task Updated",
      });
    }
  );
};

export {
  createTask,
  getTasks,
  updateTask,
};