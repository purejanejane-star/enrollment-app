"use client";

import { useEffect, useRef, useState } from "react";

interface DropdownOption {
  value: string;
  label: string;
  icon?: string;
}

type Props = {
  value: string;
  onChange: (val: string) => void;
  options: DropdownOption[];
  placeholder?: string;
};

export default function Dropdown({
  value,
  onChange,
  options,
  placeholder = "Pilih tipe",
}: Props) {
  const [open, setOpen] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        width: "100%",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          padding: "8px 12px",
          fontSize: "14px",
          color: selected ? "#1e293b" : "#94a3b8",
          background: "#fff",
          border: `1px solid ${open ? "#94a3b8" : "#e2e8f0"}`,
          borderRadius: open ? "8px 8px 0 0" : "8px",
          cursor: "pointer",
          transition: "border-color 0.15s",
        }}
      >
        <span>
          {selected
            ? `${selected.icon ? selected.icon + " " : ""}${selected.label}`
            : placeholder}
        </span>

        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.18s",
            flexShrink: 0,
          }}
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 50,
            background: "#fff",
            border: "1px solid #94a3b8",
            borderTop: "none",
            borderRadius: "0 0 8px 8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
            style={{
              padding: "8px 12px",
              fontSize: "14px",
              color: "#94a3b8",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            — {placeholder}
          </div>

          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 12px",
                fontSize: "14px",
                cursor: "pointer",
                color: value === opt.value ? "#2563eb" : "#1e293b",
                fontWeight: value === opt.value ? 500 : 400,
                background: "transparent",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#f8fafc")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              {opt.icon && (
                <span
                  style={{
                    fontSize: "15px",
                  }}
                >
                  {opt.icon}
                </span>
              )}

              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
