const express = require('express');
const router = express.Router();
const course = require('../model/course');

// web hooks = automation n8n notification system
// react js // payment gateway 500 // event http call // order

// Find and Findbyid is method of MongoDb
//get path / select * from table name find()
router.get('/course', async (request, response) => {
    try{
        const coursedata = await course.find();
        response.json(coursedata);
    }
    catch(error){
        response.status(500).json({message: error.message});
        console.log("Data not fetch ",error)
    }
    finally{
        console.log("Get Finally block Executed")
    }
})

//single id select * from tablename where id = ?
router.get('/course/:id', async (request, response) => {
    try{
        const coursedata = await course.findById(request.params.id);
        response.json(coursedata);
    }
    catch(error){
        response.status(500).json({message: error.message});
        console.log("Data not fetch by id ",error);
    }
    finally{
        console.log("Get single id Fetch Executed");
    }
})

//post - Body - req.body // create
router.post('/course', async (request, response) => {
    try{
        const coursedata = await course.create(request.body);
        response.json(coursedata);
    }
    catch(error){
        response.status(500).json({message: error.message});
        console.log("Data not Inserted",error);
    }
    finally{
        console.log("Post Finally block Executed")
    }
})

router.put('/course/:id', async(request, response) =>{
    try{
        const coursedata = await course.findByIdAndUpdate(request.params.id, request.body, {new: true});
        response.json(coursedata);
    }
    catch(error){
        response.status(500).json({message: error.message});
        console.log("Data not Updated", error)
    }
    finally{
        console.log("Put finally block Executed")
    }
})

//delete - findByIdAndDelete - delete from tablename where id = ? 
router.delete('/course/:id', async(request, response) =>{
    try{
        const coursedata = await course.findByIdAndDelete(request.params.id);
        response.json(coursedata);
    }
    catch(error){
        response.status(500).json({message: error.message});
        console.log("Data not Deleted", error)
    }
    finally{
        console.log("Delete Finally block Executed");
        
    }
})

module.exports = router;