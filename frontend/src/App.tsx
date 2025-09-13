import {useEffect, useState } from 'react';
import {ClipLoader} from 'react-spinners';
import './App.css'
import { Chat } from './Chat';
import {useNavigate } from 'react-router-dom';

function App() {
  const [user, setUser] = useState<null|string>(null);
  const [socket, setSocket] = useState<WebSocket|null>(null);
  let name;
  const navigate = useNavigate();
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
    try{
      const socket1 = new WebSocket('ws://localhost:8080/hello');
      socket1.onopen = () => {
      console.log('WebSocket connection established');
      socket1.send(JSON.stringify({ type: 'login', from: name }));
    };
    setSocket(socket1);
    setUser(name);
    navigate('/chat');
  }
  catch(err){
    console.error('WebSocket error:', err);
  }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  }

  return (
    <div className="App">
        {user ? (
          <div>
            <ClipLoader color="#646cff" loading={true} cssOverride={{ display: 'block', margin: '0 auto' , backgroundColor: 'white', borderColor: 'red'}}></ClipLoader>
          </div>
        ): (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <h1 style={{marginBottom: '1em', textAlign: 'center'}}> Please Login</h1>
          <div style={{display: 'flex', marginBottom: '10px', marginRight: '10px', alignItems: 'flex-start'}}>
          <label style={{marginBottom: '.5em', fontWeight: 'bold', marginRight: '.2em'}} htmlFor='user-name'>UserName:</label>
          <input style={{marginBottom: '2em'}} id='user-name' type='text' onChange={(e) => name = (e.target.value)}></input>
          </div>
          <button onClick={() => login(name!)}>Login</button>
        </div>
    )}
      <footer className="footer">
        <p style={{ textAlign: 'center' }}>Chat App &copy;2023</p>
      </footer>
    </div>
  )
}

export default App
