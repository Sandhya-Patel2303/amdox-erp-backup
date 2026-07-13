import { useState, useEffect } from "react";
import axios from "axios";
import "./Profile.css";

function Profile() {

  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState({

    name: "",
    email: "",
    phone: "",
    department: "",
    designation: ""

  });

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/v1/profile",

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setProfile(res.data);

    }

    catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]: e.target.value

    });

  };

  const saveProfile = async () => {

    try {

      await axios.put(

        "http://localhost:5000/api/v1/profile",

        {

          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          department: profile.department,
          designation: profile.designation

        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      alert("Profile Updated Successfully");

      fetchProfile();

    }

    catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="profile-container">

      <h1>
        Employee Profile
      </h1>

      <div className="profile-card">

        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Phone"
        />

        <input
          name="department"
          value={profile.department}
          onChange={handleChange}
          placeholder="Department"
        />

        <input
          name="designation"
          value={profile.designation}
          onChange={handleChange}
          placeholder="Designation"
        />

        <button
          onClick={saveProfile}
        >

          Save Profile

        </button>

      </div>

    </div>

  );

}

export default Profile;