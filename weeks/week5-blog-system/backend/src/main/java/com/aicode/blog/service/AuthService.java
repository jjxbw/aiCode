package com.aicode.blog.service;

import java.util.UUID;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.aicode.blog.controller.UnauthorizedException;
import com.aicode.blog.dto.AuthResponse;
import com.aicode.blog.dto.RegisterRequest;
import com.aicode.blog.dto.UserResponse;
import com.aicode.blog.model.UserAccount;
import com.aicode.blog.model.UserSession;
import com.aicode.blog.repository.UserAccountRepository;
import com.aicode.blog.repository.UserSessionRepository;

@Service
public class AuthService {

    private final UserAccountRepository userAccountRepository;
    private final UserSessionRepository userSessionRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(UserAccountRepository userAccountRepository, UserSessionRepository userSessionRepository) {
        this.userAccountRepository = userAccountRepository;
        this.userSessionRepository = userSessionRepository;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userAccountRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("这个邮箱已经注册过了。");
        }

        if (userAccountRepository.existsByUsername(request.username())) {
            throw new IllegalArgumentException("这个用户名已经被占用了。");
        }

        UserAccount user = new UserAccount();
        user.setUsername(request.username().trim());
        user.setEmail(request.email().trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(request.password()));

        UserAccount savedUser = userAccountRepository.save(user);
        return createSession(savedUser);
    }

    @Transactional
    public AuthResponse login(String email, String password) {
        UserAccount user = userAccountRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("邮箱或密码不正确。"));

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            throw new IllegalArgumentException("邮箱或密码不正确。");
        }

        return createSession(user);
    }

    public UserAccount requireUser(String authorizationHeader) {
        String token = extractBearerToken(authorizationHeader);

        return userSessionRepository.findByToken(token)
                .map(UserSession::getUser)
                .orElseThrow(() -> new UnauthorizedException("请先登录。"));
    }

    public UserResponse getCurrentUser(String authorizationHeader) {
        return toUserResponse(requireUser(authorizationHeader));
    }

    private AuthResponse createSession(UserAccount user) {
        UserSession session = new UserSession();
        session.setUser(user);
        session.setToken(UUID.randomUUID().toString());

        UserSession savedSession = userSessionRepository.save(session);
        return new AuthResponse(savedSession.getToken(), toUserResponse(user));
    }

    private UserResponse toUserResponse(UserAccount user) {
        return new UserResponse(user.getId(), user.getUsername(), user.getEmail());
    }

    private String extractBearerToken(String authorizationHeader) {
        if (authorizationHeader == null || authorizationHeader.isBlank()) {
            throw new UnauthorizedException("请先登录。");
        }

        if (!authorizationHeader.startsWith("Bearer ")) {
            throw new UnauthorizedException("登录凭证格式不正确。");
        }

        return authorizationHeader.substring("Bearer ".length()).trim();
    }
}
