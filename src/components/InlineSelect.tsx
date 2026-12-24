import { ChevronDown } from "lucide-react";

interface InlineSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

/**
 * A native select that reads as a word in a sentence. The visible text sets the
 * width; the real select lies invisibly on top, so phones show their own picker.
 */
export function InlineSelect({ label, value, options, onChange }: InlineSelectProps) {
  return (
    <span className="relative inline-flex items-center gap-1 whitespace-nowrap rounded-md border-b-3 border-brand text-brand has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand hover:bg-sheet/60">
      <span aria-hidden="true">{value}</span>
      <ChevronDown aria-hidden="true" className="size-5 shrink-0" strokeWidth={3} />
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 w-full appearance-none text-base opacity-0"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </span>
  );
}
