package com.agrima.notification.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Document(collection = "notifications")
public class Notification {
    @Id
    private String id;
    private Long userId;

    private NotificationType type;
    private String titre;
    private String message;
    private String relatedEntityType;
    private Long relatedEntityId;
    private boolean lu;
    private LocalDateTime date;

    private Map<String, String> metadata = new HashMap<>();

    public Notification() {
        this.date = LocalDateTime.now();
        this.lu = false;
    }

    public Notification(Long userId, String type, String titre, String message, Long relatedEntityId, String relatedEntityType) {
        this.userId = userId;
        this.type = NotificationType.valueOf(type);
        this.titre = titre;
        this.message = message;
        this.relatedEntityId = relatedEntityId;
        this.relatedEntityType = relatedEntityType;
        this.date = LocalDateTime.now();
        this.lu = false;
    }

    public Notification(Long userId, NotificationType type, String titre, String message, Long relatedEntityId, String relatedEntityType) {
        this.userId = userId;
        this.type = type;
        this.titre = titre;
        this.message = message;
        this.relatedEntityId = relatedEntityId;
        this.relatedEntityType = relatedEntityType;
        this.date = LocalDateTime.now();
        this.lu = false;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public NotificationType getType() {
        return type;
    }

    public void setType(NotificationType type) {
        this.type = type;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getRelatedEntityType() {
        return relatedEntityType;
    }

    public void setRelatedEntityType(String relatedEntityType) {
        this.relatedEntityType = relatedEntityType;
    }

    public Long getRelatedEntityId() {
        return relatedEntityId;
    }

    public void setRelatedEntityId(Long relatedEntityId) {
        this.relatedEntityId = relatedEntityId;
    }

    public boolean isLu() {
        return lu;
    }

    public void setLu(boolean lu) {
        this.lu = lu;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }

    public Map<String, String> getMetadata() {
        return metadata;
    }

    public void setMetadata(Map<String, String> metadata) {
        this.metadata = metadata;
    }
}
