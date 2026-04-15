const mongoose = require("mongoose")
const validator = require("validator")

const User = mongoose.model("User", {
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        default: 18,
        validate(val){
            if(val <= 0){
                throw new Error ("Please Enter The Correct Age.")
            }
        }
    },
    city: {
        type: String,
        trim: true
    }
})

module.exports = User