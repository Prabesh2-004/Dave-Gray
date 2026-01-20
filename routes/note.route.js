import { Router } from 'express'
import { createNote, getUserNote, updateNote, deleteNote } from '../controller/noteController.js'

const router = Router();

router.post('/:userId/note', createNote)
router.get('/:userId/note', getUserNote)
router.put('/:userId/note/:noteId', updateNote)
router.delete('/:userId/note/:noteId', deleteNote)


export default router