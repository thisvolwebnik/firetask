import * as React from "react";
import { useEffect } from "react";
import { auth, db } from "../api/firebase.ts";

const TestFirebase: React.FC = () => {
  useEffect(() => {
    console.log("FireBase auth object:", auth);
    console.log("FireStore object:", db);
    console.log("User:", auth.currentUser);
  }, []);

  return (
    <div style={{ padding: "20px", background: "#f0f0f0" }}>
      <h2>Проверка Firebase</h2>
      <p>Откройте консоль разработчика (F12 → Console)</p>
      <p>Должны увидеть объекты Firebase</p>
    </div>
  );
};

export default TestFirebase;
