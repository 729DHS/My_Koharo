# Deployment

astro-koharu 是**纯静态站**：构建产物全部落在 `dist/`，没有服务端运行时，
也没有 Astro adapter。

## 平台

| 平台 | 方式 |
| --- | --- |
| **Vercel** | 连接 GitHub 仓库，构建命令 `pnpm build`，输出目录 `dist` |
| **Netlify** | 构建命令 `pnpm build`，发布目录 `dist` |
| 其他静态托管 | 上传 `dist/` 目录即可（Nginx / Caddy / 对象存储 / CDN） |
| **Docker** | `./docker/rebuild.sh` 或 `docker compose`（见下） |

> 需要 SSR 或按需渲染时，得自行引入 `@astrojs/vercel` 等 adapter 并把
> `output` 设为 `'server'`。本仓库默认不启用，fork 后也不建议无意引入——
> 三个 adapter 依赖已从 `package.json` 移除。

## 一键部署

- Vercel：[Deploy with Vercel](https://vercel.com/new/clone?repository-url=https://github.com/cosZone/astro-koharu)
- Netlify：[Deploy to Netlify](https://app.netlify.com/start/deploy?repository=https://github.com/cosZone/astro-koharu)

## Docker 部署

`docker/` 目录下提供了一套带 Nginx 的容器配置：

```bash
# 脚本方式（自动停旧容器并重建）
./docker/rebuild.sh

# 手动 Compose（从仓库根目录执行）
docker compose --env-file ./.env -f docker/docker-compose.yml up -d --build
```

- 默认端口 `4321`（可用 `.env` 里的 `BLOG_PORT` 覆盖）
- 环境变量：`REMARK_URL` / `REMARK_SITE_ID`（评论）、`UMAMI_ID` / `UMAMI_ENDPOINT`（统计）
- 想跳过 `docker compose down` 或自定义 env 文件位置，可设 `SKIP_DOWN=true` / `ENV_FILE=/path/to/.env`

## 构建产物

```bash
pnpm build     # 产物在 dist/
pnpm preview   # 本地预览构建结果
```

构建时还会生成 `sitemap-index.xml`（`@astrojs/sitemap`）、`robots.txt`
（`astro-robots-txt`）与 Pagefind 搜索索引（`dist/pagefind/`）。

## 相关文档

- [Astro 静态输出](https://docs.astro.build/en/guides/static-output/)
- [Astro 按需渲染](https://docs.astro.build/en/guides/on-demand-rendering/)
- [Vercel 适配器](https://docs.astro.build/en/guides/integrations-guide/vercel/)
- [Netlify 适配器](https://docs.astro.build/en/guides/integrations-guide/netlify/)
