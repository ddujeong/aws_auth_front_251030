import { useState } from "react";
import "./App.css";
import api from "./axiosConfig.js";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const signUp = async () => {
    try {
      const res = await api.post(
        "/signup",
        new URLSearchParams({ username, password })
      );
      setMessage(res.data);
    } catch (error) {
      console.error(error);
      alert("회원가입 실패");
      console.log(api);
    }
  };
  const login = async () => {
    try {
      await api.post("/login", new URLSearchParams({ username, password }));
      setMessage(username + " 님 로그인 성공");
    } catch (error) {
      console.error(error);
      alert("로그인 실패");
    }
  };
  const logout = async () => {
    try {
      if (window.confirm("로그아웃 하시겠습니까?")) {
        await api.post("/logout");
        setUsername("");
        setPassword("");
        setMessage("로그아웃 완료");
      }
    } catch (error) {
      console.error(error);
      alert("로그아웃 실패");
    }
  };
  const check = async () => {
    try {
      const res = await api.get("/me");
      setMessage("사용자 : " + res.data.username);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="App">
      <h1>회원 로그인</h1>
      <input
        type="text"
        placeholder="username"
        onChange={(e) => setUsername(e.target.value)}
        value={username}
      ></input>
      <input
        type="password"
        placeholder="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      ></input>
      <br></br>
      <button type="submit" onClick={signUp}>
        회원가입
      </button>
      <button type="submit" onClick={logout}>
        로그아웃
      </button>
      <button type="submit" onClick={login}>
        로그인
      </button>
      <br></br>
      <button type="submit" onClick={check}>
        로그인 확인
      </button>
      <hr></hr>
      <h2>{message}</h2>
    </div>
  );
}

export default App;
