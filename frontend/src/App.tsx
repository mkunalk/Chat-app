import {useEffect, useState } from 'react'
import './App.css'
import { Chat } from './Chat';
import { context } from './context';

function App() {
  const [user, setUser] = useState<null|string>(null);
  const [socket, setSocket] = useState<WebSocket|null>(null);
  let name;
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);
  useEffect(() => {
    if (!socket) return;
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'login') {
        console.log('User logged in:', data);
      }
    };
  }, [socket]);

  const login = (name: string)=>{
    if(!name) {
      console.log('Name is required');
      return;
    }
    localStorage.setItem('user',name);
    const socket = new WebSocket('ws://localhost:8080/hello');
    socket.onopen = () => {
      console.log('WebSocket connection established');
      socket.send(JSON.stringify({ type: 'login', from: name }));
    };
    setSocket(socket);
    setUser(name);
  }

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  }

  return (
    <>
    {user ? (
      <context.Provider value={{user, socket}}>
        <p>Welcome back, {user}!</p>
        <button onClick={logout}>Logout</button>
        <Chat></Chat>
      </context.Provider>
    ): (
      <div>
        <p> Please Login</p>
        <label htmlFor='user-name'>UserName:</label>
        <input id='user-name' type='text' onChange={(e) => name = (e.target.value)}></input>
        <button onClick={() => login(name!)}>Login</button>
      </div>
    )}
      
    </>
  )
}

export default App
