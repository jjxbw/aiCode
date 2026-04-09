package com.aicode.blog.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.aicode.blog.dto.CreatePostRequest;
import com.aicode.blog.dto.PostResponse;
import com.aicode.blog.service.BlogService;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final BlogService blogService;

    public PostController(BlogService blogService) {
        this.blogService = blogService;
    }

    @GetMapping
    public List<PostResponse> listPosts() {
        return blogService.getPublishedPosts();
    }

    @GetMapping("/{slug}")
    public PostResponse getPost(@PathVariable String slug) {
        return blogService.getPostBySlug(slug);
    }

    @PostMapping
    public PostResponse createPost(@Valid @RequestBody CreatePostRequest request) {
        return blogService.createPost(request);
    }
}
