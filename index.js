const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3000;

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});

//ivanlacson
const connectionString = "mongodb+srv://ivanlacson00_db_user:ivanlacson@cluster0.2wq0ob3.mongodb.net/?appName=Cluster0";

mongoose
	.connect(connectionString)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => console.log(err));