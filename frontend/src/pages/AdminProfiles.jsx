import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminProfiles.css";

function AdminProfiles() {

  const [profiles, setProfiles] = useState([]);

  const token = localStorage.getItem("token");


  const fetchProfiles = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/v1/profile/all",
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      setProfiles(response.data);

    }
    catch(error){

      console.log(error);
      alert("Failed to load profiles");

    }

  };


  useEffect(()=>{

    fetchProfiles();

  },[]);


  return (

    <div className="admin-profile-container">

      <h1>
        Employee Profiles
      </h1>


      <table className="profile-table">

        <thead>

          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Designation</th>

          </tr>

        </thead>


        <tbody>


        {
          profiles.map((profile)=>(

            <tr key={profile._id}>

              <td>
                {profile.user?.name}
              </td>

              <td>
                {profile.user?.email}
              </td>

              <td>
                {profile.phone || "-"}
              </td>

              <td>
                {profile.department || "-"}
              </td>

              <td>
                {profile.designation || "-"}
              </td>


            </tr>

          ))
        }


        </tbody>


      </table>


    </div>

  );

}


export default AdminProfiles;