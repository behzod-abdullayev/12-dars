const {Router} = require ("express")
const { getAllData, getOneData, addData, updateData, deleteData, checkData } = require("../controller/data.controller")
const { authorization, authorization2 } = require("../middleware/authorization")




const dataRouter = Router();

dataRouter.get("/get_all_data", getAllData);
dataRouter.get("/get_one_data/:id", getOneData);
dataRouter.post("/add_data", authorization, addData);
dataRouter.put("/update_data/:id", authorization, authorization2, updateData);
dataRouter.put("/check_data/:id", authorization, authorization2, checkData)
dataRouter.delete("/delete_data/:id", authorization, authorization2, deleteData);

module.exports = dataRouter;

