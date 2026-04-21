package com.aicode.blog.dto;

import java.time.LocalDateTime;

public record DiaryEntryResponse(
        Long id,
        String title,
        String content,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
