import { useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function AddUser() {

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [intake, setIntake] = useState("");
  const [password, setPassword] = useState("");

  // 🎥 VIDEO STATES
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  // 📤 ADD USER
  const addUser = async () => {
    try {
      await axios.post("http://localhost:5000/api/addStudent", {
        studentId,
        studentName: name,
        intake,
        password
      });

      alert("Student Added Successfully");

    } catch (err) {
      console.log(err);
      alert("Error adding student");
    }
  };

  // 🎬 HANDLE VIDEO UPLOAD
  const handleVideoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-screen bg-[#071a2c]">
      <Navbar />

      <div className="max-w-xl mx-auto mt-10 p-6 bg-[#0b2236] rounded">

        <h2 className="text-xl mb-4 text-white">Add Student</h2>

        {/* STUDENT ID */}
        <input
          placeholder="Student ID"
          className="w-full p-2 mb-3 text-black"
          onChange={(e) => setStudentId(e.target.value)}
        />

        {/* STUDENT NAME */}
        <input
          placeholder="Student Name"
          className="w-full p-2 mb-3 text-black"
          onChange={(e) => setName(e.target.value)}
        />

        {/* INTAKE */}
        <input
          placeholder="Intake"
          className="w-full p-2 mb-3 text-black"
          onChange={(e) => setIntake(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          placeholder="Password"
          type="password"
          className="w-full p-2 mb-4 text-black"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* 🎥 VIDEO UPLOAD BOX */}
        <div className="mb-4">
          <p className="text-white mb-2">Upload Student Video</p>

          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            className="text-white"
          />
        </div>

        {/* 🎞 VIDEO PREVIEW */}
        {videoPreview && (
          <div className="mb-4">
            <p className="text-white mb-2">Video Preview</p>

            <video
              src={videoPreview}
              controls
              className="w-full rounded border"
            />
          </div>
        )}

        {/* ADD STUDENT BUTTON */}
        <button
          onClick={addUser}
          className="bg-green-600 px-4 py-2 rounded text-white w-full"
        >
          Add Student
        </button>

      </div>
    </div>
  );
}