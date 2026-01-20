import { Router } from 'express'
import { getAllUser, createUser, updateUser, deleteUser } from '../controller/userController.js'

const router = Router();

router.get('/', getAllUser)
router.post('/', createUser)
router.put('/', updateUser)
router.delete('/', deleteUser)

export default router