import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  inputTestId?: string;
  hint?: string;
  error?: string | null;
}

const FormInput: React.FC<Props> = ({
  label,
  inputTestId,
  hint,
  error,
  id,
  ...rest
}) => {
  const inputId = id ?? `input-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="ledger-num text-ink-soft text-[10px] tracking-[0.22em] uppercase"
      >
        {label}
        {rest.required && (
          <span className="text-vermillion ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={inputId}
        data-testid={inputTestId}
        className={`bg-paper-soft border-ink/25 text-ink placeholder:text-ink-soft/50 focus-ink w-full border px-4 py-3 text-sm transition-colors focus:outline-none ${
          error ? "border-vermillion" : "focus:border-ink/60"
        }`}
        {...rest}
      />
      {hint && !error && (
        <p className="text-ink-soft text-xs">{hint}</p>
      )}
      {error && (
        <p className="text-vermillion text-xs" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;