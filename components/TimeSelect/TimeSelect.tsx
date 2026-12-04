"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon/Icon";
import css from "./TimeSelect.module.css";

type TimeSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  invalid?: boolean;
};

export default function TimeSelect({
  value,
  onChange,
  options = [],
  invalid,
}: TimeSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div className={css.root} ref={rootRef}>
      <button
        type="button"
        className={css.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={invalid}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{value || "00:00"}</span>
        <Icon name="icon-clock" size={20} className={css.icon} />
      </button>

      {open && (
        <div className={css.popup}>
          <p className={css.popupTitle}>Meeting time</p>
          <ul className={css.list} role="listbox">
            {options.map((slot) => (
              <li key={slot} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={slot === value}
                  className={`${css.option} ${slot === value ? css.active : ""}`}
                  onClick={() => {
                    onChange(slot);
                    setOpen(false);
                  }}
                >
                  {slot}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
