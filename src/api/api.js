const API = "http://127.0.0.1:8000";

// get students
export const getStudents = async () => {
  const res = await fetch(`${API}/students`);
  return res.json();
};

// get attendance
export const getAttendance = async () => {
  const res = await fetch(`${API}/attendance`);
  return res.json();
};

// get behavior
export const getBehavior = async () => {
  const res = await fetch(`${API}/behavior`);
  return res.json();
};