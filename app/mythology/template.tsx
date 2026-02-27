"use client";
import { TextField, Button } from "@mui/material";
import { useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const [question, setQuestion] = useState("");
  return (
    <>
      <TextField
        id=""
        label=""
        value={question}
        onChange={(e) => {
          setQuestion(e.target.value);
        }}
        className="absolute! bottom-20! left-12!"
        size="small"
      />
      <Button
        variant="contained"
        color="golden"
        className="absolute! bottom-20.5! left-4!"
      >
        ارسال
      </Button>
      {children}
    </>
  );
}
