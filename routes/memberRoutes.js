import express from "express";
import { 
  addMember, getAllMembers, getMemberById, updateMember, deleteMember, 
  borrowBook, returnBook ,getOverdueBooks
} from "../controllers/memberController.js";

const router = express.Router();

router.get("/", getAllMembers);
router.post("/", addMember);

// Specific routes first
router.get("/overdue", getOverdueBooks);

// Borrow & return
router.post("/:memberId/borrow/:bookId", borrowBook);
router.post("/:memberId/return/:bookId", returnBook);

// Generic ID routes last
router.get("/:id", getMemberById);
router.put("/:id", updateMember);
router.delete("/:id", deleteMember);


export default router;
