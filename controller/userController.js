import userModel from '../models/User.js';
import bcrypt from 'bcrypt';

const getAllUser = async (req, res) => {
  try {
    const users = await userModel.find({}).select('-password').lean();
    if (users.length === 0) {
      return res.json({ message: 'No user found' });
    }

    res.json({ users });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'Failed When getting all user' });
  }
};
const createUser = async (req, res) => {
  try {
    const { email, password, roles } = req.body;

    if (!email || !password || !Array.isArray(roles) || !roles) {
      return res.status(400).json({ message: 'All field required' });
    }

    const userExist = await userModel.findOne({ email }).lean().exec();
    if (userExist) {
      return res.json({ message: 'User with this email already exist' });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      email,
      password: hashedPass,
      roles,
    });
    if (newUser) {
      res.status(200).json({ message: `New User ${email} created` });
    } else {
      res.status(400).json({ message: 'Invalid user Information' });
    }
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'user creation failed' });
  }
};
const updateUser = async (req, res) => {
  const { id, email, roles, active, password} = req.body;

  if(!id || !email || !Array.isArray(roles) || !roles.length || typeof active !== 'boolean') {
    return res.status(4000).json({ message: 'All field is required'})
  }

  const user = await userModel.findById(id).exec()
  if(!user) {
    return res.status(404).json({ message: 'user not found'})
  }

  //check user exist
  const userExist = await userModel.findOne({ email }).lean().exec();

  if(userExist && userExist?._id.toString() !== id) {
    return res.status(400).json({ message: 'user with this email already exist'})
  }

  user.email = email;
  user.roles = roles;
  user.active = active;

  if(password) {
    user.password = await bcrypt.hash(password, 10)
  }

  const updatedUser = await user.save();

  res.status(200).json({ message: `${updatedUser.email} updated`})
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ message: 'Id needed to delete user' });
    }
    const user = await userModel.deleteOne();
    res.status(200).json({ message:  `user deleted ${user.email} successfully`})
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'user deletion failed' });
  }
};

export { getAllUser, createUser, updateUser, deleteUser };
