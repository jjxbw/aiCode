package com.aicode.blog.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateDiaryEntryRequest(
        @NotBlank @Size(max = 180) String title,
        @NotBlank String content
) {
}
