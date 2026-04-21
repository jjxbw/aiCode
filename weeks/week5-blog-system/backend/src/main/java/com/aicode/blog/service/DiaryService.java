package com.aicode.blog.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.aicode.blog.dto.CreateDiaryEntryRequest;
import com.aicode.blog.dto.DiaryEntryResponse;
import com.aicode.blog.model.DiaryEntry;
import com.aicode.blog.model.UserAccount;
import com.aicode.blog.repository.DiaryEntryRepository;

@Service
public class DiaryService {

    private final DiaryEntryRepository diaryEntryRepository;

    public DiaryService(DiaryEntryRepository diaryEntryRepository) {
        this.diaryEntryRepository = diaryEntryRepository;
    }

    public List<DiaryEntryResponse> getUserDiaries(UserAccount user) {
        return diaryEntryRepository.findAllByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toDiaryResponse)
                .toList();
    }

    @Transactional
    public DiaryEntryResponse createDiary(UserAccount user, CreateDiaryEntryRequest request) {
        DiaryEntry diaryEntry = new DiaryEntry();
        diaryEntry.setTitle(request.title().trim());
        diaryEntry.setContent(request.content().trim());
        diaryEntry.setUser(user);

        return toDiaryResponse(diaryEntryRepository.save(diaryEntry));
    }

    private DiaryEntryResponse toDiaryResponse(DiaryEntry diaryEntry) {
        return new DiaryEntryResponse(
                diaryEntry.getId(),
                diaryEntry.getTitle(),
                diaryEntry.getContent(),
                diaryEntry.getCreatedAt(),
                diaryEntry.getUpdatedAt()
        );
    }
}
