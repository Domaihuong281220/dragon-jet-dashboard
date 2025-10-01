"use client";
import React, { useState } from "react";

export default function Dropdown({ options = [], selected, setSelected }) {
  const [open, setOpen] = useState(false);

  // if nothing selected yet → fallback to first option
  const active = selected || options[0] || null;

  const handleSelect = (option) => {
    setSelected(option); // store the whole option object
    setOpen(false);
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          padding: "8px 12px",
          border: "1px solid #ccc",
          borderRadius: 4,
          background: "#fff",
          cursor: "pointer",
        }}
      >
        {active && (
          <img
            src={active.productimg || active.img}
            alt={active.productName}
            style={{ width: 32, height: 32, marginRight: 8 }}
          />
        )}
        <span style={{ marginLeft: 8 }}>▼</span>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: 4,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            marginTop: 4,
            zIndex: 10,
            minWidth: 160,
          }}
        >
          {options.map((option, idx) => (
            <div
              key={idx}
              onClick={() => handleSelect(option)}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 12px",
                cursor: "pointer",
                background:
                  active?.productName === option.productName ? "#f0f0f0" : "#fff",
              }}
            >
              <img
                src={option.productimg || option.img}
                alt={option.productName}
                style={{ width: 32, height: 32, marginRight: 8 }}
              />
              <span style={{ marginRight: 8 }}>{option.productName}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
