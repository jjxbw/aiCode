package com.aicode.blog.dto;

public record UserResponse(
        Long id,
        String username,
        String email
) {
}
