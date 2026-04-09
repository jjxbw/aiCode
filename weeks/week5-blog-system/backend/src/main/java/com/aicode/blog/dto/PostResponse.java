package com.aicode.blog.dto;

import java.time.LocalDateTime;

public record PostResponse(
        Long id,
        String title,
        String slug,
        String excerpt,
        String content,
        String authorName,
        String categoryName,
        String categorySlug,
        LocalDateTime publishedAt
) {
}
