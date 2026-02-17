"use client"

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [slug,setSlug] = useState("");
  const [room,setRooms] = useState("");
  return (
    <div>
      <div>Hi there!</div>
      <input placeholder="Enter room name" onChange={(e)=>{
        setSlug(e.target.value);
      }}></input><br/>
      <button onClick={()=>{
        setRooms(slug)
      }}>Join Room</button>

      <div>{room}</div>
    </div>
  );
}
