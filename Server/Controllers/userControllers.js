const User = require("../models/User");

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a user
const createUser = async (req, res) => {
  const { name, isCom } = req.body;
  try {
    const newUser = new User({ name , isCom });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Update a user
const updateUser = async (req, res) => {
  const { _id } = req.params;
  const { editInput  } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      _id,
      { name:editInput },
      { new: true }
    );
    
    
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a user
const deleteUser = async (req, res) => {
  const { _id } = req.params;
  try {
    await User.findByIdAndDelete(_id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const handlestatusUser = async (req,res) => {
    const { _id } = req.params;
    const { isCom } = req.body;
    try {
        const statusbutton = await User.findByIdAndUpdate(
          _id,
          {isCom:!isCom},
          { new:true}
         )
          res.status(200).json(statusbutton);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
    }



const filterupdateUser = async (req, res) => {
  const { data } = req.params; 
 

  try {
    let users;
      if ( data=="completed"){
        users = await User.find({ isCom: true })
       
      }else if
       ( data=="pending"){
        users = await User.find({ isCom: false })
         
      }else {
        users = await User.find()
      }
      res.status(200).json(users);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  handlestatusUser,
  filterupdateUser
};