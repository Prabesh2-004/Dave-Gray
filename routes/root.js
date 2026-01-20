import { Router } from 'express'
import { fileURLToPath } from 'node:url'

const router = Router();

router.get(['/', 'index', 'index.html'], (req,res) => {
    res.sendFile(fileURLToPath(new URL('../views/index.html', import.meta.url)))
})


export default router