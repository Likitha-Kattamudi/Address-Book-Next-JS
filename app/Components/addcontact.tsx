"use client";
import { useEffect, useState } from "react";
import styles from "./addcontact.module.css";
import { Contact } from "@/interfaces";

const STORAGE_KEY = "contacts";

type Props = {
  onClose: () => void;
  contact?: Contact;
};

const AddContact = ({ onClose, contact }: Props) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    landline: "",
    website: "",
    address: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (contact) {
      setForm({
        name: contact.name,
        email: contact.email,
        mobile: contact.mobile,
        landline: contact.landline || "",
        website: contact.website || "",
        address: contact.address || ""
      });
    }
  }, [contact]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleAddOrUpdate = () => {
    if (
      !form.name ||
      !form.email ||
      !form.mobile ||
      !form.landline ||
      !form.website ||
      !form.address
    ) {
      setError("Fill all details");
      return;
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    const contacts: Contact[] = stored ? JSON.parse(stored) : [];

    let updatedContacts: Contact[];

    if (contact) {
      updatedContacts = contacts.map(c =>
        c.id === contact.id ? { ...c, ...form } : c
      );
    } else {
      updatedContacts = [
        ...contacts,
        { id: crypto.randomUUID(), ...form }
      ];
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedContacts));
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <div className={styles.row}>
          <div>
            <label>Mobile</label>
            <input name="mobile" value={form.mobile} onChange={handleChange} />
          </div>
          <div>
            <label>Landline</label>
            <input
              name="landline"
              value={form.landline}
              onChange={handleChange}
            />
          </div>
        </div>

        <label>Website</label>
        <input name="website" value={form.website} onChange={handleChange} />

        <label>Address</label>
        <textarea
          name="address"
          rows={4}
          value={form.address}
          onChange={handleChange}
        />

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.actions}>
          <button className={styles.addBtn} onClick={handleAddOrUpdate}>
            {contact ? "Update" : "Add"}
          </button>
          <button className={styles.cancelBtn} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddContact;
