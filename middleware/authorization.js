const jwt = require("jsonwebtoken");
const { read_file } = require("../fs/file-manager");

const authorization = (req, res, next) => {
  try {
    const bearer = req.headers.authorization;

    if (!bearer) {
      return res.status(401).json({ message: "token required" });
    }

    const [type, token] = bearer.split(" ");

    if (type !== "Bearer" || !token) {
      return res.status(401).json({ message: "invalid token format" });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid or expired token" });
  }
};

const authorization2 = (req, res, next) => {
  const { id } = req.params;

  const todos = read_file("todolist.json");

  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ message: "todo not found" });
  }

  if (todo.ownerId !== req.user.id) {
    return res.status(403).json({ message: " access denied" });
  }

  next();
};  

module.exports = { authorization, authorization2 };
