package com.example.demo.service.impl;

import com.example.demo.config.WebSocketConfiguration;
import com.example.demo.config.WebSocketHandler;
import com.example.demo.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.lang.annotation.Annotation;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatServiceImpl implements ChatService {
    private final WebSocketHandler webSocket;
    public final List<String> users = new ArrayList<>();

    @Override
    public List<String> getChats(String name) {
        users.add(name);
        return users.stream().filter((user) -> !user.equals(name)).collect(Collectors.toList());
    }
}
