import { useState ,useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [text, setText] = useState("");

  const fetchData = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/user-info/");
      const data = await response.json();
      setName(data.name);
      setAge(data.age);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleClick = () => {
    setText("Hello Mihir, this is printed without backend");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React ↔ Django API Test</h1>

      {/* <button onClick={fetchData}>Get User Info</button> */}

      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
      <hr />

      <h1>Print Without Backend</h1>

      <button onClick={handleClick}>Print Text</button>

      <h2>{text}</h2>
    </div>
  );

  
}
export default App;
