import {useEffect, useState } from "react"
import { MyChatComponent } from "./MyChatComponent";
import './Chat.css';

export const Chat = () => {
    const [chats, setChats] = useState<string[]>([]);
    const [selectedChat, setSelectedChat] = useState<number|null>(null);
    useEffect(() => {
        const header = new Headers();
        header.set('Authorization', 'Bearer '+localStorage.getItem('user'));
        fetch('http://localhost:8080/chat?name='+localStorage.getItem('user'), {headers: header})
        .then(res => res.json())
        .then(data => {
            setChats(data);
        }).catch(err => {
            console.error('Error fetching chats:', err);
            setChats(["kunal", "alice", "bob"]); // Fallback chats
        });
        
    }, []);

    const startChat = (index: number) => {
        setSelectedChat(index);
    }

    return <div className="chat-container">
        <h2 style={{textAlign: 'center', position: 'absolute', marginTop: '10px', marginBottom:'1em'}}>Chat Messages</h2>
        {chats.length === 0 ? (
            <p>No chats available.</p>
        ) : (
            <ul className="chat-list">
                {chats.map((chat, index) => (
                    <li className="chat-item" key={index}>
                    <button style={{width: '100%'}} onClick={()=>startChat(index)}>{chat}
                    {selectedChat === index && 
                        <div style={{border: '1px solid black', marginTop: '10px', padding: '10px'}}>
                        <MyChatComponent chatName={chat} />
                        </div>
                        
                    }
                    </button>
                    </li>
                ))}
            </ul>
        )}
    </div>
}