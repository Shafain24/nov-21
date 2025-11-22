import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";

const app = express();


app.use(express.json());


app.use("/books", bookRoutes);
app.use("/members", memberRoutes);

app.get("/", (req, res) => res.send("Library server running!"));

app.listen(5000, () => console.log("Server running on port 5000"));
