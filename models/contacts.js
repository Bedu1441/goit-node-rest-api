import Contact from './contactModel.js';

export async function listContacts() {
  const contacts = await Contact.findAll();
  return contacts;
}

export async function getContactById(id) {
  const contact = await Contact.findByPk(id);
  return contact;
}

export async function addContact({ name, email, phone }) {
  const newContact = await Contact.create({
    name,
    email,
    phone,
  });
  return newContact;
}

export async function updateContact(id, body) {
  const [updated] = await Contact.update(body, {
    where: { id },
  });

  if (updated === 0) return null;

  return Contact.findByPk(id);
}

export async function removeContact(id) {
  const deleted = await Contact.destroy({
    where: { id },
  });

  return deleted; // 1 або 0
}

export async function updateStatusContact(id, body) {
  const { favorite } = body;

  const [updated] = await Contact.update(
    { favorite },
    { where: { id } }
  );

  if (updated === 0) return null;

  return Contact.findByPk(id);
}
