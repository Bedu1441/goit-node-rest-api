import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { nanoid } from "nanoid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// шлях до db/contacts.json (переконайся, що в тебе саме db/contacts.json)
const contactsPath = path.join(__dirname, "../db/contacts.json");

const readContacts = async () => {
  const data = await fs.readFile(contactsPath, "utf-8");
  return JSON.parse(data);
};

const writeContacts = async (contacts) => {
  await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));
};

export const listContacts = async () => {
  return await readContacts();
};

export const getContactById = async (id) => {
  const contacts = await readContacts();
  const contact = contacts.find((item) => item.id === id);
  return contact || null;
};

export const removeContact = async (id) => {
  const contacts = await readContacts();
  const index = contacts.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const [removed] = contacts.splice(index, 1);
  await writeContacts(contacts);
  return removed;
};

export const addContact = async ({ name, email, phone }) => {
  const contacts = await readContacts();

  const newContact = {
    id: nanoid(),
    name,
    email,
    phone,
  };

  contacts.push(newContact);
  await writeContacts(contacts);
  return newContact;
};

// НОВА для PUT
export const updateContact = async (id, data) => {
  const contacts = await readContacts();
  const index = contacts.findIndex((item) => item.id === id);
  if (index === -1) return null;

  contacts[index] = {
    ...contacts[index],
    ...data,
  };

  await writeContacts(contacts);
  return contacts[index];
};
