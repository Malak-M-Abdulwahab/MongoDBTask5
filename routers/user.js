const express = require("express")

const User = require("../models/user")

const router = express.Router()

router.post('/users', async (req, res) => {
    try{
        const user = new User(req.body)
        await user.save()
        res.status(201).send(user)
    }
    catch (e){
        res.status(400).send(e)
    }
})

router.get('/users', async (req, res) => {
    User.find({}).then((users) => {
        res.status(200).send(users)
    }).catch((e) => {
        res.status(500).send(e)
    }) 
})

router.get('/users/:email', async (req, res) => {
    User.find({email: req.params.email}).then((users) => {
        if(users.length === 0){
            return res.status(404).send("Unable To Find User.")
        }
        res.status(200).send(users)
    }).catch((e) => {
        res.status(500).send(e)
    }) 
})

router.patch('/users/:id', async (req, res) => {
    try{
        const _id = req.params.id
        const user = await User.findByIdAndUpdate(_id, req.body, {
            new: true,
            runValidators: true
        })
        if(!user){
            res.status(404).send("User Not Found.")
        }
        res.status(200).send(user)
    }catch(e){
        res.status(400).send(e)
    }
})

router.delete('/users/:id', async (req, res) => {
    try{
        const _id = req.params.id
        const user = await User.findByIdAndDelete(_id)
        if(!user){
            res.status(404).send("User Not Found.")
        }
        res.status(200).send(user)
    }catch(e){
        res.status(500).send(e)
    }
})

module.exports = router