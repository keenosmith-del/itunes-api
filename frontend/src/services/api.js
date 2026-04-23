const BASE_URL = "https://your-backend.onrender.com";

// Get JWT token
export async function getToken() {
  const response = await fetch(`${BASE_URL}/api/token`);
  const data = await response.json();
  return data.token;
}

// Search iTunes API (via backend)
export async function searchMedia(term, media) {
  const token = await getToken();

  const response = await fetch(
    `${BASE_URL}/api/search?term=${term}&media=${media}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();
  return data;
}