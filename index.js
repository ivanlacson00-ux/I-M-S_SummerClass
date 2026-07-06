const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3000;
//ivanlacson
const connectionString = "mongodb+srv://ivanlacson00_db_user:ivanlacson@cluster0.2wq0ob3.mongodb.net/?appName=Cluster0";
app.use(express.json());

const bookSchema = mongoose.Schema({
	bookName: {
		type: String,
		required: true,
	},
	countInStock: {
		type: Number,
		required: true,
	}
});
const bookModel = mongoose.model("Book",bookSchema);


app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
});

app.post("/books", async (req, res) => {
	try{
	const newBook = await bookModel.create(req.body);
	res.status(201).json(newBook);
	}catch(error){
		res.status(400).json({ message: error.message });
	}
})

app.get("/books", async (req, res) => {
	try{
	const bookList = await bookModel.find();
	res.status(200).send(bookList);
	}catch(error){
		res.status(400).json({ message: error.message });
	}
})

app.get("/books/:id", async (req, res) => {
	try{
	const { id } = req.params;
	const Book = await bookModel.findById(id);
	res.status(200).json(Book);
	}catch(error){
		res.status(400).json({ message: error.message });
	}
})

mongoose
	.connect(connectionString)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => console.log(err));
	