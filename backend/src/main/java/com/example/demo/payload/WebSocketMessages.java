package com.example.demo.payload;

import lombok.Data;

@Data
public class WebSocketMessages {
    private String type;
    private String to;
    private String from;
    private String message;
}
