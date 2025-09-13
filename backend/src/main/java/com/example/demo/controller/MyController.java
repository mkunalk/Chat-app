package com.example.demo.controller;

import com.example.demo.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@CrossOrigin
public class MyController {

    private final ChatService service;

    @GetMapping("/chat")
    public ResponseEntity<List<String>> getChats(@RequestParam String name){
        return ResponseEntity.ok().body(service.getChats(name));
    }
}
