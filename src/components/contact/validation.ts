export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  location: string;
  message: string;
  acknowledge: boolean;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d\s.-]{6,20}$/;

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 1500;

export function readContactForm(form: HTMLFormElement): ContactValues {
  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    service: text("service"),
    budget: text("budget"),
    location: text("location"),
    message: text("message"),
    acknowledge: data.get("acknowledge") === "on",
  };
}

/** Client-side validation rules. Returns an empty object when valid. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length < 2) errors.name = "Your name should be at least 2 characters.";

  if (!values.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email))
    errors.email = "Please enter a valid email address, like name@example.com.";

  if (values.phone && !PHONE_PATTERN.test(values.phone))
    errors.phone = "Please enter a valid phone number, or leave this field empty.";

  if (!values.service) errors.service = "Please choose the type of project.";

  if (!values.message) errors.message = "Please tell us a little about your project.";
  else if (values.message.length < MESSAGE_MIN)
    errors.message = `Please write at least ${MESSAGE_MIN} characters so we understand your project.`;
  else if (values.message.length > MESSAGE_MAX)
    errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  if (!values.acknowledge)
    errors.acknowledge = "Please confirm you understand this is a demonstration form.";

  return errors;
}
