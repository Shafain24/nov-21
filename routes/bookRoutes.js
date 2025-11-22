import express from "express";
import { 
  addBook, getAllBooks, getBookById, updateBook, deleteBook ,searchBooks
} from "../controllers/bookController.js";

const router = express.Router();

router.get("/", getAllBooks);
router.post("/", addBook);
router.get("/search", searchBooks); // <-- move this above /:id
router.get("/:id", getBookById);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);


export default router;
