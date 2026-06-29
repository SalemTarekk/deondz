"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface DropdownItem {
  key: string;
  label: string;
  icon?: LucideIcon;
  disabled?: boolean;
  danger?: boolean;
  onClick: () => void;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: "start" | "end";
  className?: string;
}

function Dropdown({
  trigger,
  items,
  align = "start",
  className = "",
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const focusable = listRef.current?.querySelectorAll<HTMLButtonElement>(
          '[role="menuitem"]:not([disabled])',
        );
        if (!focusable || focusable.length === 0) return;

        const currentIndex = Array.from(focusable).indexOf(
          document.activeElement as HTMLButtonElement,
        );
        const nextIndex =
          e.key === "ArrowDown"
            ? (currentIndex + 1) % focusable.length
            : (currentIndex - 1 + focusable.length) % focusable.length;

        focusable[nextIndex]?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={dropdownRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center"
      >
        {trigger}
      </button>
      {open && (
        <ul
          ref={listRef}
          role="menu"
          className={`absolute z-50 mt-1 min-w-[180px] rounded-lg border border-border bg-card py-1 shadow-lg animate-in ${align === "end" ? "right-0" : "left-0"}`}
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.key} role="none">
                <button
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick();
                      setOpen(false);
                    }
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors ${
                    item.disabled
                      ? "cursor-not-allowed opacity-50"
                      : item.danger
                        ? "text-destructive hover:bg-destructive/10"
                        : "text-foreground hover:bg-muted"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export { Dropdown };
export type { DropdownProps, DropdownItem };
