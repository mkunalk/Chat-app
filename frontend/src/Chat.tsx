import {useEffect, useState } from "react"
import { MyChatComponent } from "./MyChatComponent";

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
        });
    }, []);

    const startChat = (index: number) => {
        setSelectedChat(index);
    }

    return <div>
        <h2>Chat Messages</h2>
        {chats.length === 0 ? (
            <p>No chats available.</p>
        ) : (
            <ul>
                {chats.map((chat, index) => (
                    <li key={index}>{chat}
                    <button onClick={()=>startChat(index)}>Start Chatting with {chat}</button>
                    {selectedChat === index && 
                        <div style={{border: '1px solid black', marginTop: '10px', padding: '10px'}}>
                        <MyChatComponent chatName={chat} />
                        </div>
                    }
                    </li>
                ))}
            </ul>
        )}
    </div>
}