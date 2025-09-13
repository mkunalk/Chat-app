import {useEffect, useState, useContext} from "react";
import { context } from "./context";
export const MyChatComponent = ({chatName}: {chatName: string}) => {
    const [messages, setMessages] = useState<string[]|undefined>([]);
    const {user, socket} = useContext(context);

    useEffect(() => {
        if(!socket) return;
        socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if(data.type === 'message' && data.to === chatName) {
                setMessages((msgs) => [...(msgs || []), data.message]);
            }
        };
        
    }, [socket, chatName]);

    return <div>
        <h3>Chat with {chatName}</h3>
        <ul>
            {messages?.map((msg:string, index:number) => <li key={index}>{msg}</li>)}
        </ul>
        <input type='text' placeholder="type your message" onChange={(e) =>{setMessages([...messages || [], e.target.value]); 
            if(socket) {
                socket.send(JSON.stringify({type: 'message', to: chatName, from: user, message: e.target.value}));
            }
        }}></input>
    </div>
}