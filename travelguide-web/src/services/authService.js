const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;

export const registerUser = async (form) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fullName: form.fullName,
      email: form.email,
      password: form.password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registrasi gagal.");
  }

  return data;
};

export const loginUser = async (form) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login gagal.");
  }

  return data;
};