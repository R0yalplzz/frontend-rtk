import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { url } from "../../config";

const AdminRegister = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("male");

  const handleSubmit = async (e) => {
    e.preventDefault();
    let data = {
      fullName: fullName,
      email: email,
      password: password,
      dob: dob,
      gender: gender,
    };

    data = {
      ...data,
      role: "superadmin",
    };

    try {
      let result = await axios({
        url: `${url}/web-users`,
        method: "POST",
        data: data,
      });

      toast.success(
        "A Link has been sent to your email. Please click the given link to verify your account.",
      );
      setFullName("");
      setEmail("");
      setPassword("");
      setDob("");
      setGender("male");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  let genderOption = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ];

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <div>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              placeholder="Dibin Rana"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              placeholder="dibin@gmail.com"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              placeholder="abc@123"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="dob">Dob</label>
            <input
              type="date"
              placeholder=""
              id="dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
          </div>

          <div>
            <label>Gender</label>
            {genderOption.map((item, i) => {
              return (
                <div key={i}>
                  <input
                    type="radio"
                    value={item.value}
                    id={item.value}
                    checked={gender === item.value}
                    onChange={(e) => {
                      setGender(e.target.value);
                    }}
                  />
                  <label htmlFor={item.value}>{item.label}</label>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <button>Submit</button>
        </div>
      </form>
    </div>
  );
};

export default AdminRegister;
