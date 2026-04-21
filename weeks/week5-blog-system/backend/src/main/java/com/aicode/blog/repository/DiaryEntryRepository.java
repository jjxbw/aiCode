package com.aicode.blog.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.aicode.blog.model.DiaryEntry;

public interface DiaryEntryRepository extends JpaRepository<DiaryEntry, Long> {
    List<DiaryEntry> findAllByUserIdOrderByCreatedAtDesc(Long userId);
}
