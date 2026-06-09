package com.agrima.notification.service;

import com.agrima.events.SystemLogEvent;
import com.agrima.notification.model.SystemLog;
import com.agrima.notification.repository.SystemLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class SystemLogService {
    private static final Logger log = LoggerFactory.getLogger(SystemLogService.class);
    private final SystemLogRepository repository;

    public SystemLogService(SystemLogRepository repository) {
        this.repository = repository;
    }

    public void processSystemLogEvent(SystemLogEvent event) {
        log.info("Processing SystemLogEvent for user: {}", event.getUserId());
        SystemLog logEntry = new SystemLog(
                event.getUserId(),
                event.getActionType(),
                event.getDetails(),
                event.getTimestamp()
        );
        logEntry.setIpAddress(event.getIpAddress());
        logEntry.setUserAgent(event.getUserAgent());
        logEntry.setAdditionalInfo(event.getAdditionalInfo());
        
        repository.save(logEntry);
        log.info("System log saved successfully with id: {}", logEntry.getId());
    }

    public Page<SystemLog> getAllLogs(Pageable pageable) {
        return repository.findAll(pageable);
    }

    public Page<SystemLog> getUserLogs(Long userId, Pageable pageable) {
        return repository.findByUserIdOrderByTimestampDesc(userId, pageable);
    }
}
