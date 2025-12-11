import {
  listContacts,
  getContactById,
  addContact,
  removeContact,
  updateContact as updateContactService,
  updateStatusContact,
} from "../models/contacts.js";

// GET /api/contacts
export const getAllContacts = async (req, res) => {
  try {
    const contacts = await listContacts();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/contacts/:contactId
export const getOneContact = async (req, res) => {
  try {
    const { contactId } = req.params;
    const contact = await getContactById(contactId);

    if (!contact) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/contacts
export const createContact = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const newContact = await addContact({ name, email, phone });
    res.status(201).json(newContact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE /api/contacts/:contactId
export const deleteContact = async (req, res) => {
  try {
    const { contactId } = req.params;
    const deleted = await removeContact(contactId);

    if (deleted === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Contact deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/contacts/:contactId
export const updateContact = async (req, res) => {
  try {
    const { contactId } = req.params;
    const updated = await updateContactService(contactId, req.body);

    if (!updated) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// PATCH /api/contacts/:contactId/favorite
export const updateFavorite = async (req, res) => {
  try {
    const { contactId } = req.params;
    const { favorite } = req.body;

    if (favorite === undefined) {
      return res.status(400).json({ message: "Missing field favorite" });
    }

    const updated = await updateStatusContact(contactId, { favorite });

    if (!updated) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
