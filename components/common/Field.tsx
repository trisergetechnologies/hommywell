import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type BaseProps = {
  label: string;
  error?: string;
};

type InputFieldProps = BaseProps & {
  as?: "input";
} & InputHTMLAttributes<HTMLInputElement>;

type TextareaFieldProps = BaseProps & {
  as: "textarea";
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

type FieldProps = InputFieldProps | TextareaFieldProps;

export default function Field(props: FieldProps) {
  const { label, error, as = "input", id, ...rest } = props;
  const fieldId =
    id ||
    ("name" in rest && rest.name
      ? String(rest.name)
      : label.toLowerCase().replace(/\s+/g, "-"));

  return (
    <label className="block text-sm" htmlFor={fieldId}>
      <span className="font-medium text-ink">{label}</span>
      {as === "textarea" ? (
        <textarea
          id={fieldId}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          className="hw-textarea"
        />
      ) : (
        <input
          id={fieldId}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          className="hw-field"
        />
      )}
      {error ? (
        <span className="mt-1.5 block text-xs font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}
