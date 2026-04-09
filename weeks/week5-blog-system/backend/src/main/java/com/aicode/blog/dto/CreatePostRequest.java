package com.aicode.blog.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreatePostRequest(
        @NotBlank @Size(max = 180) String title,
        @NotBlank @Size(max = 180) String slug,
        @NotBlank @Size(max = 320) String excerpt,
        @NotBlank String content,
        @NotBlank @Size(max = 120) String authorName,
        @Min(1) Long categoryId
) {
}
