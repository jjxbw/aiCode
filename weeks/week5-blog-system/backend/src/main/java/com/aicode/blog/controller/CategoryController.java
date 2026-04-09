package com.aicode.blog.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.aicode.blog.dto.CategoryResponse;
import com.aicode.blog.service.BlogService;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final BlogService blogService;

    public CategoryController(BlogService blogService) {
        this.blogService = blogService;
    }

    @GetMapping
    public List<CategoryResponse> getCategories() {
        return blogService.getCategories();
    }
}
