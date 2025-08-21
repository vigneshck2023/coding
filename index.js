require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const express = require("express");
const app = express();
const cors = require("cors");
const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");

app.use(express.json());
initializeDatabase();

app.get("/", (req,res) => {
    res.send("Hello, From Express Server.")
})

async function createHotel(newHotel){
    try{
        const hotel = new Hotel(newHotel);
        const savedHotel = await hotel.save()
        return savedHotel;
    }
    catch(error){
        throw error;
    }
}

app.post("/hotels", async (req,res) => {
    try{
        const savedHotel = await createHotel(req.body);
        res.status(201).json({ message: "Movie added successfully.", hotel: savedHotel });
    }
    catch(error){
        console.error("Error while saving Hotel:", error);
        res.status(500).json({ error: "Failed to add hotel" });
    }
})

// Question 1
async function readData(){
    try{
        const readAll = await Hotel.find();
        return readAll;
    }
    catch(error){
        console.log("Error fetching the data by name", error);
        
    }
}

app.get("/hotels", async (req,res) => {
    try{
        const hotel = await readData();
        if (hotel.length !== 0) {
            res.json(hotel);
        } else {
            res.status(404).json({ error: "No restaurants found." });
        }
    }
    catch(error){
        res.status(404).json({error: "Failed to fetch hotel."})
    }
})

// Question 2
async function readByName(hotelName){
    try{
        const name = await Hotel.find({name: hotelName});
        return name;
    }
    catch(error){
        console.log("Error fetching the data by name", error);
    }
}

app.get("/hotels/:hotelName", async (req,res) => {
    try{
        const readName = await readByName(req.params.hotelName);
        if (readName.length !== 0) {
            res.json(readName);
        } else {
            res.status(404).json({ error: "No restaurants found." });
        }
    }
    catch(error){
        res.status(404).json({error: "Failed to fetch hotel."})
    }
})

// Question 3
async function readByPhoneNum(phoneNumber){
    try{
        const num = await Hotel.find({phoneNumber: phoneNumber});
        return num;
    }
    catch(error){
        console.log("Error fetching the data by phone Number", error);
    }
}

app.get("/hotels/directory/:phoneNumber", async (req,res) => {
    try{
        const readPhoneNumber = await readByPhoneNum(req.params.phoneNumber);
        if (readPhoneNumber.length !== 0) {
            res.json(readPhoneNumber);
        } else {
            res.status(404).json({ error: "No restaurants found." });
        }
    }
    catch(error){
        res.status(404).json({error: "Failed to fetch hotel."})
    }
})


// Question 4
async function readByHotelRating(hotelRating){
    try{
        const readByRating = await Hotel.find({rating: hotelRating});
        return readByRating;
    }
    catch(error){
        console.log("Error fetching the data by rating", error);
    }
}

app.get("/hotels/rating/:hotelRating", async (req,res) => {
    try{
        const rating = await readByHotelRating(req.params.hotelRating);
        if (rating.length !== 0) {
            res.json(rating);
        } else {
            res.status(404).json({ error: "No restaurants found." });
        }
    }
    catch(error){
        res.status(404).json({error: "Failed to fetch hotel."})
    }
})

// Question 5
async function readHotelByCategory(hotelByCategory){
    try{
        const readByCategory = await Hotel.find({category: hotelByCategory});
        return readByCategory;
    }
    catch(error){
        console.log("Error fetching the data by category", error);
    }
}

app.get("/hotels/category/:hotelCategory", async (req,res) => {
    try{
        const category = await readHotelByCategory(req.params.hotelCategory);
        if (category.length !== 0) {
            res.json(category);
        } else {
            res.status(404).json({ error: "No restaurants found." });
        }
    }
    catch(error){
        res.status(404).json({error: "Failed to fetch hotel."})
    }
})

async function updateData(hotelId,dataToUpdate){
    try{
        const dataUpdate = await Hotel.findByIdAndUpdate(hotelId,dataToUpdate);
        return dataToUpdate;
    }
    catch(error){
        throw error;
    }
}

app.post("/hotel/:hotelId", async (req,res) => {
    try{
        const updatedData = await updateData(req.params.hotelId,req.body);
        res.status(200).json({message: "Data updated successfully", hotel: updatedData});
    }
    catch(error){
        res.status(400).json({error: "Failed to update the hotel data"});
    }
})

async function deletedHotel(hotelId){
    try{
        const deleteHotel = await Hotel.findByIdAndDelete(hotelId);
        return deleteHotel;
    }
    catch(error){
        throw error;
    }
}

app.delete("/hotels/:hotelId", async (req,res) => {
    try{
        const deleteHotel = await deletedHotel(req.params.hotelId);
        res.status(200).json({message: "Hotel deleted successfully", hotel: deleteHotel});

    }
    catch(error){
        res.status(500).json({error: "Failed to delete the hotel"});
    }
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
