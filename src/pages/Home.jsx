import React from "react";
import food from "../assets/food.png";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaTwitch } from "react-icons/fa";
import { FaSteam } from "react-icons/fa";
import { SiValorant } from "react-icons/si";
import Footer from "../components/Footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Home() {
  const navigate = useNavigate();
  const [secureCode, setSecureCode] = useState("");
  const handleAccessAppClick = () => {
    if (secureCode === "") {
      Swal.fire({
        icon: "warning",
        iconColor: "#E89E07",
        title: "กรุณากรอกรหัสก่อนเข้าใช้งาน",
        showCancelButton: true,
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6",
      });
      return;
    }
    if (secureCode.toUpperCase() === "SAU") {
      navigate("/showallkinkun");
    } else {
      Swal.fire({
        icon: "warning",
        iconColor: "#E89E07",
        title: "รหัสผิดพลาด กรุณาลองใหม่อีกครั้ง",
        showCancelButton: true,
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6",
      });
    }
  };
  return (
    <div>
      <div className="w-10/12 mx-auto border-gray-300 p-6 shadow-md mt-20 rounded-lg">
        <h1 className="text-2xl font-bold text-center text-blue-700">
          Kinkun APP (Supabase)
        </h1>
        <h2 className="text-xl font-semibold text-center mt-2 text-gray-700">
          บันทึกการกิน
        </h2>
        <img src={food} alt="กินกัน" className="block mx-auto w-32 mt-5" />
        <input
          type="text"
          placeholder="Enter secure code"
          className="p-3 border border-gray-400 rounded-md mt-5 w-full"
          value={secureCode}
          onChange={(e) => {
            setSecureCode(e.target.value);
          }}
        />

        <button
          onClick={handleAccessAppClick}
          className="w-full bg-blue-700 p-3 rounded-md text-white mt-5 hover:bg-blue-800 cursor-pointer"
        >
          เข้าใช้งาน
        </button>

        <div className="mt-5 flex justify-center gap-6">
          <a href="">
            <FaFacebook className="text-2xl text-blue-500 hover:text-red-700" />
          </a>
          <a href="">
            <FaXTwitter className="text-2xl hover:text-red-700" />
          </a>
          <a href="">
            <FaTwitch className="text-2xl text-purple-500 hover:text-red-700" />
          </a>
          <a href="">
            <FaSteam className="text-2xl hover:text-red-700" />
          </a>
          <a href="">
            <SiValorant className="text-2xl text-red-500 hover:text-red-700" />
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}
