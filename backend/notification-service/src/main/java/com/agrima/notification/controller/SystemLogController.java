package com.agrima.notification.controller;

import com.agrima.notification.model.SystemLog;
import com.agrima.notification.service.SystemLogService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/system-logs")
public class SystemLogController {

    private final SystemLogService service;

    public SystemLogController(SystemLogService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<Page<SystemLog>> getAllLogs(Pageable pageable) {
        return ResponseEntity.ok(service.getAllLogs(pageable));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<Page<SystemLog>> getUserLogs(@PathVariable Long userId, Pageable pageable) {
        return ResponseEntity.ok(service.getUserLogs(userId, pageable));
    }
}
