"use client";

import { useState } from "react";
import AddContact from "./addcontact";
import styles from "./navbar.module.css";

type Props = {
  onAdded: () => void;
};

export default function NavBar({ onAdded }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={styles.navbar}>
        <span className={styles.addButton}>HOME</span>
        <span
          onClick={() => setOpen(true)}
          className={styles.addButton}
        >
          + ADD
        </span>
      </div>

      {open && (
        <AddContact
          onClose={() => {
            setOpen(false);
            onAdded();
          }}
        />
      )}
    </>
  );
}
