package com.agrima.notification.repository;

import com.agrima.notification.model.SystemLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface SystemLogRepository extends MongoRepository<SystemLog, String> {
    Page<SystemLog> findByUserIdOrderByTimestampDesc(Long userId, Pageable pageable);
}
