/**
 * Comment Provider Types
 *
 * Types describing the comment section configuration in config/site.yaml
 * (remark42 / giscus / waline / twikoo).
 */

export type CommentProvider = 'remark42' | 'giscus' | 'waline' | 'twikoo' | 'none';

export interface Remark42Config {
  host: string;
  siteId: string;
}

export type GiscusBooleanString = '0' | '1';
export interface GiscusConfig {
  repo: `${string}/${string}`; // owner/repo format
  repoId: string;
  category?: string;
  categoryId?: string;
  mapping?: 'url' | 'title' | 'og:title' | 'specific' | 'number' | 'pathname';
  term?: string; // Used when mapping is 'specific' or 'number'
  strict?: GiscusBooleanString;
  reactionsEnabled?: GiscusBooleanString;
  emitMetadata?: GiscusBooleanString;
  inputPosition?: 'top' | 'bottom';
  lang?: string;
  host?: string; // Custom giscus host (for self-hosted)
  theme?: string;
  loading?: 'lazy' | 'eager';
}

export type WalineMeta = 'nick' | 'mail' | 'link';
export type WalineLoginStatus = 'enable' | 'disable' | 'force';
export type WalineCommentSorting = 'latest' | 'oldest' | 'hottest';
export type WalineEmojiPresets = `//${string}` | `http://${string}` | `https://${string}`;

export interface WalineEmojiInfo {
  /**
   * Emoji 名称
   * Emoji name show on tab
   */
  name: string;
  /**
   * 所在文件夹链接
   * Current folder link
   */
  folder?: string;
  /**
   * Emoji 通用路径前缀
   * Common prefix of Emoji icons
   */
  prefix?: string;
  /**
   * Emoji 图片的类型,会作为文件扩展名使用
   * Type of Emoji icons, will be regarded as file extension
   */
  type?: string;
  /**
   * 选项卡显示的 Emoji 图标
   * Emoji icon show on tab
   */
  icon: string;
  /**
   * Emoji 图片列表
   * Emoji image list
   */
  items: string[];
}

export interface WalineConfig {
  /**
   * Waline 服务端地址 (必填)
   * Waline server address (required)
   */
  serverURL: string;

  /**
   * 显示语言
   * Display language
   * @default 'zh-CN'
   */
  lang?: string;

  /**
   * 暗黑模式适配
   * Darkmode support
   * @default 'html.dark'
   */
  dark?: string | boolean;

  /**
   * 评论者相关属性
   * Reviewer attributes
   * @default ['nick', 'mail', 'link']
   */
  meta?: WalineMeta[];

  /**
   * 必填项
   * Required fields
   * @default []
   */
  requiredMeta?: WalineMeta[];

  /**
   * 登录模式
   * Login mode status
   * @default 'enable'
   */
  login?: WalineLoginStatus;

  /**
   * 评论字数限制
   * Comment word limit (0 = no limit)
   * @default 0
   */
  wordLimit?: number | [number, number];

  /**
   * 评论列表分页，每页条数
   * Number of pages per page
   * @default 10
   */
  pageSize?: number;

  /**
   * 图片上传功能
   * Image upload feature
   * @default false
   */
  imageUploader?: boolean;

  /**
   * 代码高亮
   * Code highlighting
   * @default true
   */
  highlighter?: boolean;

  /**
   * LaTeX 渲染
   * LaTeX rendering
   * @default false
   */
  texRenderer?: boolean;

  /**
   * 搜索功能
   * Search feature
   * @default false
   */
  search?: boolean;

  /**
   * 文章反应
   * Article reaction
   * @default false
   */
  reaction?: boolean | string[];

  /**
   * reCAPTCHA v3 Key
   * reCAPTCHA v3 client key
   */
  recaptchaV3Key?: string;

  /**
   * Cloudflare Turnstile Key
   * Turnstile client key
   */
  turnstileKey?: string;

  /**
   * 表情包配置
   * Emoji configuration
   * @default ['//unpkg.com/@waline/emojis@1.2.0/weibo']
   */
  emoji?: (WalineEmojiInfo | WalineEmojiPresets)[] | boolean;

  /**
   * 评论列表排序方式
   * Sorting method for comment list
   * @default 'latest'
   */
  commentSorting?: WalineCommentSorting;

  /**
   * 是否在页脚隐藏版权信息
   * Whether hide copyright in footer
   * @default false
   */
  noCopyright?: boolean;

  /**
   * 评论数统计
   * Comment count support
   * @default true
   */
  comment?: string | boolean;

  /**
   * 页面访问量统计
   * Pageview count support
   * @default true
   */
  pageview?: string | boolean;

  /**
   * 自定义语言显示
   * Custom display language
   */
  locale?: Record<string, string>;
}

export interface TwikooConfig {
  /**
   * Twikoo 环境 ID (腾讯云) 或 Vercel 环境地址 (必填)
   * Twikoo environment ID (Tencent Cloud) or Vercel environment address (required)
   */
  envId: string;

  /**
   * 环境地域，默认为 ap-shanghai
   * Environment region, default is ap-shanghai
   * 腾讯云环境填 ap-shanghai 或 ap-guangzhou；Vercel 环境不填
   * For Tencent Cloud, fill in ap-shanghai or ap-guangzhou; for Vercel, leave blank
   */
  region?: string;

  /**
   * 用于区分不同文章的自定义 js 路径
   * Custom js path to distinguish different articles
   * 如果您的文章路径不是 location.pathname，需传此参数
   * If your article path is not location.pathname, you need to pass this parameter
   */
  path?: string;

  /**
   * 用于手动设定评论区语言
   * Manually set comment area language
   */
  lang?: string;
}

export interface CommentConfig {
  provider?: CommentProvider;
  remark42?: Remark42Config;
  giscus?: GiscusConfig;
  waline?: WalineConfig;
  twikoo?: TwikooConfig;
}
