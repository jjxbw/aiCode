package com.aicode.blog.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.aicode.blog.model.Post;

public interface PostRepository extends JpaRepository<Post, Long> {
    @EntityGraph(attributePaths = "category")
    List<Post> findAllByPublishedTrueOrderByPublishedAtDesc();

    @EntityGraph(attributePaths = "category")
    Optional<Post> findBySlugAndPublishedTrue(String slug);

    boolean existsBySlug(String slug);
}
