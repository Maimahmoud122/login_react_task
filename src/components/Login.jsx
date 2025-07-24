import { useState } from "react";

const Login=()=>{
const [email,setEmail]=useState('')
const[password,setPassword]=useState('');
const [message, setMessage] = useState('');
const authorized = [
    { id: 1, email: 'mai' ,password:'1234'},
    { id: 2, email: 'basmala' ,password:'4567' },
    { id: 3, email: 'kenzy' ,password:'7899' },
  
  ];
  // const handleLogin=()=>{
  //   const matchedUser= auhthorized.find(user => user.email === email && user.password === password);
  //   if (matchedUser) {
  //     setMessage("✅ Login successful!");
  //   } else {
  //     setMessage("❌ Invalid email or password");
  //   }
  // }
const handleLogin = () => {
  let isMatched = false;

  for (let i = 0; i < authorized.length; i++) {
    if (authorized[i].email === email && authorized[i].password === password) {
      isMatched = true;
      break;
    }
  }

  if (isMatched) {
    setMessage("✅ Login successful!");
  } else {
    setMessage("❌ Invalid email or password");
  }

}
  return (
    <div>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      /><br />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      /><br />
      <button onClick={handleLogin}>Login</button>
      <p>{message}</p>
    </div>
  );
};

export default Login;
