"use client";

import { Input } from "@/components/ui/input";
import { useCallback, useRef, useState } from "react";

interface PairingCodeInputProps {
  onComplete: (code: string) => void;
  disabled?: boolean;
}

export function PairingCodeInput({ onComplete, disabled }: PairingCodeInputProps) {
  const [values, setValues] = useState<string[]>(Array(6).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = useCallback(
    (index: number, value: string) => {
      if (!/^\d*$/.test(value)) return;

      const newValues = [...values];
      newValues[index] = value.slice(-1);
      setValues(newValues);

      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }

      const code = newValues.join("");
      if (code.length === 6 && newValues.every((v) => v !== "")) {
        onComplete(code);
      }
    },
    [values, onComplete]
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !values[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [values]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
      if (pasted.length === 6) {
        const newValues = pasted.split("");
        setValues(newValues);
        onComplete(pasted);
      }
    },
    [onComplete]
  );

  return (
    <div className="flex gap-2 justify-center">
      {values.map((value, index) => (
        <Input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          disabled={disabled}
          className="w-12 h-14 text-center text-2xl font-mono"
        />
      ))}
    </div>
  );
}
