package com.example.demo.config;

import com.example.demo.payload.WebSocketMessages;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.util.*;

@Component
public class WebSocketHandler extends TextWebSocketHandler {

    public List<WebSocketSession> webSocketSessionList = Collections.synchronizedList(new ArrayList<>());
    public Map<String, WebSocketSession> userSessions = new HashMap<>();
    private static ObjectMapper obj = new ObjectMapper();

    @Override
    public void handleMessage(WebSocketSession session, WebSocketMessage<?> message) throws Exception {
        super.handleMessage(session,message);
        WebSocketMessages messages = obj.readValue(obj
                .writeValueAsString(message.getPayload()),WebSocketMessages.class);
        if(messages.getType().equals("login")){
            userSessions.put(messages.getFrom(),session);
            for(WebSocketSession wss:webSocketSessionList){
                if(wss != session){
                    wss.sendMessage(message);
                }
            }
        }
        else{
            userSessions.get(messages.getTo()).sendMessage(message);
        }

    }
    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        super.afterConnectionEstablished(session);
        System.out.println("connectod" + session.getHandshakeHeaders());
        webSocketSessionList.add(session);
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        super.afterConnectionClosed(session,status);
        webSocketSessionList.remove(session);
    }
}
