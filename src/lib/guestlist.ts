export interface GuestListPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthday: string;
  instagram: string;
}

export function splitFullName(fullName: string): {
  firstName: string;
  lastName: string;
} {
  const cleaned = fullName.trim().replace(/\s+/g, " ");
  const spaceIndex = cleaned.indexOf(" ");

  if (spaceIndex === -1) {
    return { firstName: cleaned, lastName: "" };
  }

  return {
    firstName: cleaned.slice(0, spaceIndex),
    lastName: cleaned.slice(spaceIndex + 1).trim(),
  };
}

export function normalizeInstagram(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Format as xxx-xxx-xxxx while typing (max 10 digits). */
export function formatPhoneInput(value: string): string {
  const digits = digitsOnly(value).slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }

  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function validateGuestListInput(input: {
  fullName: string;
  email: string;
  phone: string;
  birthday: string;
  instagram: string;
}): { ok: true; data: GuestListPayload } | { ok: false; error: string } {
  const fullName = input.fullName.trim();
  if (!fullName) {
    return { ok: false, error: "Full name is required." };
  }

  const { firstName, lastName } = splitFullName(fullName);
  if (!firstName || !lastName) {
    return {
      ok: false,
      error: "Please enter your first and last name.",
    };
  }

  const email = input.email.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const phone = digitsOnly(input.phone).slice(0, 10);
  if (phone.length !== 10) {
    return {
      ok: false,
      error: "Phone must be exactly 10 digits.",
    };
  }

  const birthday = input.birthday.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) {
    return {
      ok: false,
      error: "Please select a valid birthday.",
    };
  }

  const instagram = normalizeInstagram(input.instagram);
  if (!/^@[A-Za-z0-9._]{1,}$/.test(instagram)) {
    return {
      ok: false,
      error: "Instagram must start with @ and include a username.",
    };
  }

  return {
    ok: true,
    data: {
      firstName,
      lastName,
      email,
      phone,
      birthday,
      instagram,
    },
  };
}
