// controllers/contactsControllers.js
import Contact from "../models/contactModel.js";

// GET /api/contacts?page=1&limit=20&favorite=true
export const getAllContacts = async (req, res, next) => {
  try {
    const owner = req.user.id;

    const { page = 1, limit = 20, favorite } = req.query;
    const offset = (page - 1) * limit;

    const where = { owner };

    if (favorite !== undefined) {
      where.favorite = favorite === "true";
    }

    const contacts = await Contact.findAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
    });

    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

// GET /api/contacts/:id
export const getContactById = async (req, res, next) => {
  try {
    const owner = req.user.id;
    const { id } = req.params;

    const contact = await Contact.findOne({ where: { id, owner } });

    if (!contact) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(contact);
  } catch (error) {
    next(error);
  }
};

// POST /api/contacts
export const addContact = async (req, res, next) => {
  try {
    const owner = req.user.id;

    const contact = await Contact.create({
      ...req.body,
      owner,
    });

    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/contacts/:id
export const deleteContact = async (req, res, next) => {
  try {
    const owner = req.user.id;
    const { id } = req.params;

    const contact = await Contact.findOne({ where: { id, owner } });

    if (!contact) {
      return res.status(404).json({ message: "Not found" });
    }

    await contact.destroy();

    res.json({ message: "Contact deleted" });
  } catch (error) {
    next(error);
  }
};

// PUT /api/contacts/:id
export const updateContact = async (req, res, next) => {
  try {
    const owner = req.user.id;
    const { id } = req.params;

    const contact = await Contact.findOne({ where: { id, owner } });

    if (!contact) {
      return res.status(404).json({ message: "Not found" });
    }

    await contact.update(req.body);

    res.json(contact);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/contacts/:id/favorite
export const updateStatusContact = async (req, res, next) => {
  try {
    const owner = req.user.id;
    const { id } = req.params;

    if (!("favorite" in req.body)) {
      return res.status(400).json({ message: "missing field favorite" });
    }

    const contact = await Contact.findOne({ where: { id, owner } });

    if (!contact) {
      return res.status(404).json({ message: "Not found" });
    }

    await contact.update({ favorite: req.body.favorite });

    res.json(contact);
  } catch (error) {
    next(error);
  }
};
