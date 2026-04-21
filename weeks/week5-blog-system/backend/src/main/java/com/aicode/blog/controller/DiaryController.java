package com.aicode.blog.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.aicode.blog.dto.CreateDiaryEntryRequest;
import com.aicode.blog.dto.DiaryEntryResponse;
import com.aicode.blog.model.UserAccount;
import com.aicode.blog.service.AuthService;
import com.aicode.blog.service.DiaryService;

@RestController
@RequestMapping("/api/diaries")
public class DiaryController {

    private final DiaryService diaryService;
    private final AuthService authService;

    public DiaryController(DiaryService diaryService, AuthService authService) {
        this.diaryService = diaryService;
        this.authService = authService;
    }

    @GetMapping
    public List<DiaryEntryResponse> getMyDiaries(@RequestHeader("Authorization") String authorizationHeader) {
        UserAccount user = authService.requireUser(authorizationHeader);
        return diaryService.getUserDiaries(user);
    }

    @PostMapping
    public DiaryEntryResponse createDiary(
            @RequestHeader("Authorization") String authorizationHeader,
            @Valid @RequestBody CreateDiaryEntryRequest request
    ) {
        UserAccount user = authService.requireUser(authorizationHeader);
        return diaryService.createDiary(user, request);
    }
}
