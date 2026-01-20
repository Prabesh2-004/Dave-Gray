import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    roles: [{
        type: String,
        default: 'Employee'
    }],
    active: {
        type: Boolean,
        default: true
    },
})

const userModel = mongoose.model('User', userSchema)
export default userModel