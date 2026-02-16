import express from 'express'
import { addDoctor, allDoctors, loginAdmin, addService } from '../controllers/adminController.js'
import { adminAppointments } from '../controllers/appointmentController.js'


import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'

const adminRouter = express.Router()

adminRouter.post('/add-doctor', authAdmin, upload.single('image'), addDoctor)
adminRouter.post('/login', loginAdmin)
adminRouter.post('/all-doctors', authAdmin, allDoctors)
adminRouter.post('/add-service', authAdmin, upload.single('image'), addService)
adminRouter.get('/appointments', authAdmin, adminAppointments)



export default adminRouter
