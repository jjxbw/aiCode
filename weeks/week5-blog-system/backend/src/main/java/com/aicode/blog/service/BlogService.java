package com.aicode.blog.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.aicode.blog.dto.CategoryResponse;
import com.aicode.blog.dto.CreatePostRequest;
import com.aicode.blog.dto.PostResponse;
import com.aicode.blog.model.Category;
import com.aicode.blog.model.Post;
import com.aicode.blog.repository.CategoryRepository;
import com.aicode.blog.repository.PostRepository;

@Service
public class BlogService {

    private final PostRepository postRepository;
    private final CategoryRepository categoryRepository;

    public BlogService(PostRepository postRepository, CategoryRepository categoryRepository) {
        this.postRepository = postRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<PostResponse> getPublishedPosts() {
        return postRepository.findAllByPublishedTrueOrderByPublishedAtDesc()
                .stream()
                .map(this::toPostResponse)
                .toList();
    }

    public PostResponse getPostBySlug(String slug) {
        Post post = postRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new IllegalArgumentException("文章不存在。"));

        return toPostResponse(post);
    }

    public List<CategoryResponse> getCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(category -> new CategoryResponse(category.getId(), category.getName(), category.getSlug()))
                .toList();
    }

    @Transactional
    public PostResponse createPost(CreatePostRequest request) {
        if (postRepository.existsBySlug(request.slug())) {
            throw new IllegalArgumentException("slug 已存在。博客网址不能撞车。");
        }

        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new IllegalArgumentException("分类不存在。"));

        Post post = new Post();
        post.setTitle(request.title());
        post.setSlug(request.slug());
        post.setExcerpt(request.excerpt());
        post.setContent(request.content());
        post.setAuthorName(request.authorName());
        post.setCategory(category);
        post.setPublished(true);

        return toPostResponse(postRepository.save(post));
    }

    @Transactional
    public void seedIfEmpty() {
        if (categoryRepository.count() == 0) {
            categoryRepository.saveAll(List.of(
                    new Category("Spring Boot", "spring-boot"),
                    new Category("React", "react"),
                    new Category("Deploy", "deploy")
            ));
        }

        if (postRepository.count() > 0) {
            return;
        }

        Category springBoot = categoryRepository.findBySlug("spring-boot")
                .orElseThrow();
        Category deploy = categoryRepository.findBySlug("deploy")
                .orElseThrow();

        Post firstPost = new Post();
        firstPost.setTitle("我的个人博客系统是怎么搭起来的");
        firstPost.setSlug("build-my-blog-system");
        firstPost.setExcerpt("从 React 到 Spring Boot，再到 MySQL 和部署，这是一条完整的内容链路。");
        firstPost.setContent("""
                做博客系统最有意思的地方，不是把页面涂漂亮，而是让内容真的流动起来。

                你在后台写下一篇文章，后端保存进数据库，前端再把它展示出来。

                当这条链路真正跑通时，你会第一次感受到“全栈系统正在运转”。
                """);
        firstPost.setAuthorName("DJ");
        firstPost.setCategory(springBoot);
        firstPost.setPublished(true);

        Post secondPost = new Post();
        secondPost.setTitle("为什么部署总像最后一关 BOSS");
        secondPost.setSlug("why-deployment-feels-hard");
        secondPost.setExcerpt("本地能跑不等于上线能跑，环境变量、数据库连接和跨域是常见拦路虎。");
        secondPost.setContent("""
                部署像是把自己写好的系统搬去另一栋楼里继续营业。

                代码本身没变，但环境变了。

                所以部署最常翻车的点往往不是业务逻辑，而是配置、网络和凭证。
                """);
        secondPost.setAuthorName("DJ");
        secondPost.setCategory(deploy);
        secondPost.setPublished(true);

        postRepository.saveAll(List.of(firstPost, secondPost));
    }

    private PostResponse toPostResponse(Post post) {
        return new PostResponse(
                post.getId(),
                post.getTitle(),
                post.getSlug(),
                post.getExcerpt(),
                post.getContent(),
                post.getAuthorName(),
                post.getCategory().getName(),
                post.getCategory().getSlug(),
                post.getPublishedAt()
        );
    }
}
