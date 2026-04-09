package com.aicode.blog.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.aicode.blog.service.BlogService;

@Component
public class SeedDataRunner implements CommandLineRunner {

    private final BlogService blogService;

    public SeedDataRunner(BlogService blogService) {
        this.blogService = blogService;
    }

    @Override
    public void run(String... args) {
        blogService.seedIfEmpty();
    }
}
