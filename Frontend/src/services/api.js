const API_BASE_URL = process.env.REACT_APP_API_URL;

export const getDoctors = async () => {
  const response = await fetch(`${API_BASE_URL}/doctor`);
  return response.json();
};

export const addAppointment = async (data) => {
  const response = await fetch(`${API_BASE_URL}/appointment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return response.json();
};
