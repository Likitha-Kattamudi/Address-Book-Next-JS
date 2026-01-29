"use client";
import Image from "next/image";
import Header from "./Components/header";
import NavBar from "./Components/navbar";
import AddContact from "./Components/addcontact";
import { useState } from "react";
import Main from "./Components/main";

export default function Home() {
  return (
<div>
       <Header />
      {/* <NavBar /> */}
      <Main/>
</div>
  );
}
