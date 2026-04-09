INSERT INTO categories (id, name, slug)
VALUES
    (1, 'Spring Boot', 'spring-boot'),
    (2, 'React', 'react'),
    (3, 'Deploy', 'deploy')
ON DUPLICATE KEY UPDATE id = id;

INSERT INTO posts (
    id,
    title,
    slug,
    excerpt,
    content,
    author_name,
    published,
    published_at,
    created_at,
    updated_at,
    category_id
)
VALUES
    (
        1,
        '我的个人博客系统是怎么搭起来的',
        'build-my-blog-system',
        '从 React 到 Spring Boot，再到 MySQL 和部署，这是一条完整的内容链路。',
        '做博客系统最有意思的地方，不是把页面涂漂亮，而是让内容真的流动起来。\n\n你在后台写下一篇文章，后端保存进数据库，前端再把它展示出来。\n\n当这条链路真正跑通时，你会第一次感受到“全栈系统正在运转”。',
        'DJ',
        TRUE,
        '2026-04-09 09:00:00',
        '2026-04-09 09:00:00',
        '2026-04-09 09:00:00',
        1
    ),
    (
        2,
        '为什么部署总像最后一关 BOSS',
        'why-deployment-feels-hard',
        '本地能跑不等于上线能跑，环境变量、数据库连接和跨域是常见拦路虎。',
        '部署像是把自己写好的系统搬去另一栋楼里继续营业。\n\n代码本身没变，但环境变了。\n\n所以部署最常翻车的点往往不是业务逻辑，而是配置、网络和凭证。',
        'DJ',
        TRUE,
        '2026-04-10 09:00:00',
        '2026-04-10 09:00:00',
        '2026-04-10 09:00:00',
        3
    )
ON DUPLICATE KEY UPDATE id = id;
