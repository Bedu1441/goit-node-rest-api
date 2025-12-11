// routes/contactsRouter.js
import express from "express";
import { auth } from "../middlewares/auth.js";

import {
  getAllContacts,
  getContactById,
  addContact,
  deleteContact,
  updateContact,
  updateStatusContact,
} from "../controllers/contactsControllers.js";

const router = express.Router();

router.use(auth);

router.get("/", getAllContacts);
router.get("/:id", getContactById);
router.post("/", addContact);
router.delete("/:id", deleteContact);
router.put("/:id", updateContact);
router.patch("/:id/favorite", updateStatusContact);

export default router;
