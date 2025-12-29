// Il contient ce que fait l’API :
// créer une tâche
// récupérer les tâches
const Task = require("../models/task.js");

// CREATE task
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);//création
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);//récupération
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
