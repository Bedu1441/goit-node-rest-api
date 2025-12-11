import express from "express";
import {
  getAllContacts,
  getOneContact,
  deleteContact,
  createContact,
  updateContact,
  updateFavorite,      // 👈 Додаємо
} from "../controllers/contactsControllers.js";

const contactsRouter = express.Router();

contactsRouter.get("/", getAllContacts);
contactsRouter.get("/:contactId", getOneContact);              // 👈 було :id
contactsRouter.delete("/:contactId", deleteContact);           // 👈 було :id
contactsRouter.post("/", createContact);
contactsRouter.put("/:contactId", updateContact);              // 👈 було :id
contactsRouter.patch("/:contactId/favorite", updateFavorite);  // 👈 новий маршрут

export default contactsRouter;
