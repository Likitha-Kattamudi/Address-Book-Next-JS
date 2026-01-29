"use client";
import styles from "./main.module.css";
import Image from "next/image";
import editIcon from "./../../public/edit1.jpg";
import deleteIcon from "./../../public/delete1.png";
import { useEffect, useState } from "react";
import { Contact } from "@/interfaces";
// import AddContact from "./addcontact";
import NavBar from "./navbar";
import AddContact from "./addcontact";
const STORAGE_KEY = "contacts";
function Main() {
    const [contacts, setContacts] = useState<Contact[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [showEdit, setShowEdit] = useState(false);
  // const [showAdd, setShowAdd] = useState(false);
const activeContact = contacts.find(c => c.id === activeId);
  const loadContacts = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    setContacts(parsed);
    setActiveId(parsed[0]?.id || "");
  };

  useEffect(() => {
    loadContacts();
  }, []);
  const handleDelete = () => {
  if (!activeId) return;

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return;

  const contacts: Contact[] = JSON.parse(stored);
  const updated = contacts.filter(c => c.id !== activeId);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  setContacts(updated);
  setActiveId(updated[0]?.id || "");
};

  return (
    <div>

              <NavBar onAdded={loadContacts} />
  
    <div className={styles.main}>

      <div className={styles.child}>
        <div className={styles.appContainer}>
          <div className={styles.contactPanel}>

            <div className={styles.panelHeader}>
              <h3>Contacts</h3>
            </div>
<div className={styles.contactList1}>
      <div className={styles.contactList}>
        {contacts.map(contact => (
              <div
                key={contact.id}
                className={`${styles.contactItem} ${
                  activeId === contact.id ? styles.active : ""
                }`}
                onClick={() => setActiveId(contact.id)}
              >
                <div className={styles.contactName}>{contact.name}</div>
                <div className={styles.contactEmail}>{contact.email}</div>
                <div className={styles.contactPhone}>{contact.mobile}</div>
              </div>
            ))}
      </div>
    </div>

          </div>
        </div>
      </div>

      <div className={styles.child}>
  {activeContact && (
          <div className={styles.detailsPanel}>
            <div className={styles.detailsName}>{activeContact.name}</div>

            <div className={styles.detailsRow}>
              <span className={styles.label}>Email:</span>
              <span className={styles.content}>{activeContact.email}</span>
            </div>

            <div className={styles.detailsRow}>
              <span className={styles.label}>Mobile:</span>
              <span className={styles.content}>{activeContact.mobile}</span>
            </div>

            <div className={styles.detailsRow}>
              <span className={styles.label}>Landline:</span>
              <span className={styles.content}>{activeContact.landline}</span>
            </div>

            <div className={styles.detailsRow}>
              <span className={styles.label}>Website:</span>
              <span className={styles.content}>{activeContact.website}</span>
            </div>

            <div className={styles.detailsRow}>
              <span className={styles.label}>Address:</span>
              <span className={styles.content}>{activeContact.address}</span>
            </div>
          </div>
        )}

      </div>
      <div className={styles.child}>
<div className={styles.actionPanel}>
<button className={styles.actionBtn} onClick={() => setShowEdit(true)}>
  <Image src={editIcon} alt="Edit" width={16} height={16} />
  <span>Edit</span>
</button>

  <button className={`${styles.actionBtn}`}  onClick={handleDelete}>
    <Image src={deleteIcon} alt="Delete" width={16} height={16} />
    <span>Delete</span>
  </button>
</div>

      </div>
     {showEdit && activeContact && (
  <AddContact
    contact={activeContact}
    onClose={() => {
      setShowEdit(false);
      loadContacts();
    }}
  />
)}

    </div>
      </div>
  );
}

export default Main;
