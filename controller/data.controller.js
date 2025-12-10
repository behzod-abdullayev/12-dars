
const {v4} = require("uuid")
const { read_file, write_file } = require("../fs/file-manager")

//get
const getAllData = async (req, res) => {
    try {
        const todolist = read_file ("todolist.json")
        res.status(200).json(todolist)

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

// get_one

const getOneData = async (req, res) => {
    try {
        const {id} = req.params
        const todolist = read_file("todolist.json")
        const foundtodolist = todolist.find((item) => item.id === id)

        if (!foundtodolist) {
            return res.status(404).json({
                message: "todolist not found"
            })
        }
        res.status(200).json(foundtodolist)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


//post

const addData = async (req, res) => {
  try {
    const { routine, deadline } = req.body;
    const todolist = read_file("todolist.json");
    todolist.push({
      id: v4(),
      routine,
      deadline,
      checked: false,
      ownerId: req.user.id
    });

    write_file("todolist.json", todolist);
    res.status(201).json({
      message: "added new todolist",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const updateData = async (req, res) => {
  try {
    const { routine, deadline } = req.body;
    const { id } = req.params;
    const todolist = read_file("todolist.json");
    const foundtodolist = todolist.find((item) => item.id === id);
    if (!foundtodolist) {
      return res.status(404).json({
        message: "todolist not found",
      });
    }
    todolist.forEach((item) => {
      if (item.id === id) {
        item.routine = routine ? routine : item.routine;
        item.deadline = deadline ? deadline : item.deadline;
      }
    });

    write_file("todolist.json", todolist);
    res.status(200).json({
      message: "updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//checked
const checkData = (req, res) => {
  try {
    const { id } = req.params;
    const todolist = read_file("todolist.json");

    const found = todolist.find((item) => item.id === id);

    if (!found) {
      return res.status(404).json({
        message: "todolist not found",
      });
    }
    todolist.forEach((item) => {
      if (item.id === id) {
        item.checked = true;
      }
    });
    write_file("todolist.json", todolist);
    res.status(200).json({
      message: "checked",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


//delete

const deleteData = async (req, res) => {
  try {
    const { id } = req.params;
    const todolist = read_file("todolist.json");
    const foundtodolist = todolist.find((item) => item.id === id);
    if (!foundtodolist) {
      return res.status(404).json({
        message: "todolist not found",
      });
    }
    todolist.forEach((item, idx) => {
      if (item.id === id) {
        todolist.splice(idx, 1);
      }
    });

    write_file("todolist.json", todolist);
    res.status(200).json({
      message: "deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
    getAllData,
    getOneData,
    addData,
    updateData,
    checkData,
    deleteData
}