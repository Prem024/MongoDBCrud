const express = require("express");
const router = express.Router();
const customer = require('../model/customer');


router.get('/customer', async (request, response) => {
    try {
        const customerdata = await customer.find()
        response.json(customerdata);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
        console.log("Data not fetch", error)
    }
    finally {
        console.log("Get Finally block Executed")
    }
})

//single id fetch
router.get('/customer/:id', async (request, response) => {
    try {
        const customerdata = await customer.findById(request.params.id);
        response.json(customerdata);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
        console.log("Data not fetch by id ", error);
    }
    finally {
        console.log("Get single id Fetch Executed");
    }
})

router.post('/customer', async (request, response) => {
    try {
        const customerdata = await customer.create(request.body);
        response.json(customerdata);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
        console.log("Data not Inserted", error);
    }
    finally {
        console.log("Post Finally block Executed")
    }
})

//for updation 
//file //edit - id - url // document - update 
router.put('/customer/:id', async (request, response) => {
    try {

        const updatedcustomer = await customer.findByIdAndUpdate(
            request.params.id,
            request.body,
            { new: true }
        );

        response.json(updatedcustomer);

    }
    catch(error){
        response.status(500).json({message: error.message});
        console.log("Data not Updated", error)
    }
    finally{
        console.log("Put finally block Executed")
    }
})

router.delete('/customer/:id', async (request, response) => {
    try {
        const customerdata = await customer.findByIdAndDelete(request.params.id);
        response.json(customerdata);
    }
    catch (error) {
        response.status(500).json({ message: error.message });
        console.log("Data not Deleted", error)
    }
    finally {
        console.log("Delete Finally block Executed");

    }
})

module.exports = router;