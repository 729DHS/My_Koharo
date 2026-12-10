/**
 * English (en) — UI strings
 *
 * Keys not present here will fall back to the default locale (zh).
 */

import type { UIStrings } from '../types';

export const uiStrings: UIStrings = {
  // ── Navigation ──────────────────────────────────────────────
  'nav.home': 'Home',
  'nav.posts': 'Posts',
  'nav.categories': 'Categories',
  'nav.tags': 'Tags',
  'nav.archives': 'Archives',
  'nav.friends': 'Friends',
  'nav.about': 'About',
  'nav.music': 'Music',
  'nav.weekly': 'Weekly',
  'nav.bangumi': 'Bangumi',

  // ── Common ──────────────────────────────────────────────────
  'common.search': 'Search',
  'common.close': 'Close',
  'common.copy': 'Copy',
  'common.copied': 'Copied',
  'common.loading': 'Loading...',
  'common.noResults': 'No results found',
  'common.backToTop': 'Back to top',
  'common.darkMode': 'Dark mode',
  'common.lightMode': 'Light mode',
  'common.toggleTheme': 'Toggle theme',
  'common.language': 'Language',
  'common.toc': 'Table of Contents',
  'common.expand': 'Expand',
  'common.collapse': 'Collapse',
  'common.menuLabel': '{name} menu',

  // ── Post ────────────────────────────────────────────────────
  'post.readMore': 'Read more',
  'post.totalPosts': '{count} posts',
  'post.stickyPosts': 'Pinned Posts',
  'post.postList': 'Posts',
  'post.featuredCategories': 'Featured Categories',
  'post.yearPosts': '{count} posts',
  'post.readingTime': '{time} min read',
  'post.wordCount': '{count} words',
  'post.publishedAt': 'Published {date}',
  'post.updatedAt': 'Updated {date}',
  'post.prevPost': 'Previous',
  'post.nextPost': 'Next',
  'post.relatedPosts': 'Related Posts',
  'post.seriesNavigation': 'Series Navigation',
  'post.seriesPrev': 'Previous',
  'post.seriesNext': 'Next',
  'post.fallbackNotice': 'This post is not yet available in {lang}. Showing the original.',
  'post.draft': 'Draft',
  'post.pinned': 'Pinned',
  'post.noPostsFound': 'No posts found',
  'post.readingProgress': 'Reading progress',
  'post.notIndexed': 'Not indexed by Google yet?',
  'post.requestIndexing': 'Request indexing in Search Console',

  // ── Categories & Tags ───────────────────────────────────────
  'category.allCategories': 'All Categories',
  'category.postsInCategory': 'Posts in {name}',
  'category.totalCategories': '{count} categories',
  'category.categoryLabel': 'Category',
  'tag.allTags': 'All Tags',
  'tag.postsWithTag': 'Posts tagged "{name}"',
  'tag.totalTags': '{count} tags',
  'tag.all': 'All',
  'tag.postCount': '{count} posts',
  'tag.cloud': 'Tag Cloud',

  // ── Archives ────────────────────────────────────────────────
  'archives.title': 'Archives',
  'archives.viewYear': 'Year view',
  'archives.viewMonth': 'Month view',
  'archives.viewDay': 'Day view',
  'seo.archives.title': 'Article Archives - Browse All Blog Posts by Date',
  'seo.tags.title': 'Tag Directory - Browse All Technical Tags and Topics',
  'archives.totalPosts': '{count} posts',
  'archives.postsCount': '{count} posts',

  // ── Search ──────────────────────────────────────────────────
  'search.placeholder': 'Search by keyword',
  'search.label': 'Search this site',
  'search.clear': 'Clear',
  'search.loadMore': 'Load more results',
  'search.filters': 'Filters',
  'search.noResults': 'No results found',
  'search.manyResults': '[COUNT] results',
  'search.oneResult': '[COUNT] result',
  'search.altSearch': 'No results found. Showing results for [DIFFERENT_TERM]',
  'search.suggestion': 'No results found. Try searching for:',
  'search.searching': 'Searching [SEARCH_TERM]...',
  'search.dialogTitle': 'Search Posts',
  'search.dialogHint': 'Type keywords to search blog posts',
  'search.dialogClose': 'Close',
  'search.dialogSelect': 'Select',
  'search.dialogOpen': 'Open',

  // ── Friends ─────────────────────────────────────────────────
  'friends.title': 'Friends',
  'friends.applyTitle': 'Apply for Friend Link',
  'friends.siteName': 'Site Name',
  'friends.siteUrl': 'Site URL',
  'friends.ownerName': 'Name',
  'friends.siteDesc': 'Description',
  'friends.avatarUrl': 'Avatar URL',
  'friends.themeColor': 'Theme Color',
  'friends.submit': 'Submit',
  'friends.copySuccess': 'Copied to clipboard',
  'friends.copyFail': 'Copy failed, please copy manually',
  'friends.generateFormat': 'Generate Format',
  'friends.copyFormat': 'Copy Format',
  'friends.sitePlaceholder': 'My Blog',
  'friends.ownerPlaceholder': 'Your name',
  'friends.urlPlaceholder': 'https://your-site.com',
  'friends.descPlaceholder': 'Brief description...',
  'friends.imagePlaceholder': 'https://...',
  'friends.previewTitle': 'Config Preview',
  'friends.copyConfig': 'Copy Config',
  'friends.copiedConfig': 'Copied!',
  'friends.hint': 'Tip: Copy the code above and paste it in the comment section below.',
  'friends.selfHint': 'Want to add this site to your friend list? Copy the info below straight into your link config.',
  'friends.iconUrl': 'Site Icon',
  'friends.copy': 'Copy',
  'friends.copied': 'Copied',
  'friends.selfYamlToggle': 'Show YAML Config',
  'friends.selfJsonToggle': 'Show JSON Config',
  'friends.copyJsonConfig': 'Copy JSON',

  // ── Code Block ──────────────────────────────────────────────
  'code.copy': 'Copy code',
  'code.copied': 'Copied!',
  'code.fullscreen': 'Full screen',
  'code.exitFullscreen': 'Exit full screen',
  'code.wrapLines': 'Word wrap',
  'code.viewSource': 'View source',
  'code.viewRendered': 'View rendered',

  // ── Diagram / Infographic ───────────────────────────────────
  'diagram.fullscreen': 'Full screen',
  'diagram.exitFullscreen': 'Exit full screen',
  'diagram.viewSource': 'View source',
  'diagram.zoomIn': 'Zoom in',
  'diagram.zoomOut': 'Zoom out',
  'diagram.resetZoom': 'Reset zoom',
  'diagram.fitToScreen': 'Fit to screen',
  'diagram.download': 'Download image',

  // ── Image Lightbox ──────────────────────────────────────────
  'image.zoomIn': 'Zoom in',
  'image.zoomOut': 'Zoom out',
  'image.resetZoom': 'Reset',
  'image.resetZoomRotate': 'Reset zoom and rotation',
  'image.rotate': 'Rotate 90°',
  'image.close': 'Close',
  'image.prev': 'Previous',
  'image.next': 'Next',
  'image.counter': '{current} / {total}',
  'image.hintDesktop': 'Double-click to zoom · Scroll/pinch to scale',
  'image.hintMobile': 'Double-tap to zoom · Pinch to scale',
  'image.fullscreen': 'Full screen',
  'image.loadFailed': 'Image failed to load',
  'image.loadFailedAlt': 'Image failed to load: {alt}',
  'image.defaultAlt': 'Image',

  // ── Media Controls ──────────────────────────────────────────
  'media.play': 'Play',
  'media.pause': 'Pause',
  'media.mute': 'Mute',
  'media.unmute': 'Unmute',
  'media.fullscreen': 'Full screen',
  'media.exitFullscreen': 'Exit full screen',
  'media.pictureInPicture': 'Picture in picture',
  'media.playbackSpeed': 'Playback speed',
  'media.download': 'Download',
  'media.prevTrack': 'Previous track',
  'media.nextTrack': 'Next track',
  'media.volume': 'Volume {percent}%',
  'media.progress': 'Playback progress',
  'media.playModeOrder': 'Sequential',
  'media.playModeRandom': 'Shuffle',
  'media.playModeLoop': 'Repeat one',

  // ── Footer ──────────────────────────────────────────────────
  'footer.poweredBy': 'Powered by {name}',
  'footer.totalPosts': '{count} posts',
  'footer.totalWords': '{count} words',
  'footer.totalWordsTitle': 'Total words',
  'footer.readingTimeTitle': 'Total reading time',
  'footer.postCountTitle': 'Total posts',
  'footer.runningDays': 'Running for {days} days',
  'footer.wordUnit': 'words',
  'footer.postUnit': 'posts',

  // ── Pagination ──────────────────────────────────────────────
  'pagination.prev': 'Previous',
  'pagination.next': 'Next',
  'pagination.page': 'Page {page}',
  'pagination.currentPage': 'Page {page}, current page',
  'pagination.of': 'of {total}',

  // ── Breadcrumb ──────────────────────────────────────────────
  'breadcrumb.home': 'Home',
  'breadcrumb.goToCategory': 'Go to {name} category',

  // ── Floating Group ──────────────────────────────────────────
  'floating.backToTop': 'Back Top',
  'floating.scrollToBottom': 'Scroll Bottom',
  'floating.toggleTheme': 'Toggle theme',
  'floating.christmas': 'Toggle Christmas effects',
  'floating.bgm': 'Background music',
  'floating.toggleToolbar': 'Toggle toolbar',

  // ── Announcement ────────────────────────────────────────────
  'announcement.title': 'Announcements',
  'announcement.new': 'New',
  'announcement.count': '{count} announcements',
  'announcement.unreadCount': '{count} unread',
  'announcement.markAllRead': 'Mark all read',
  'announcement.dismiss': 'Dismiss',
  'announcement.learnMore': 'Learn more',
  'announcement.empty': 'No announcements',
  'announcement.emptyHint': 'New announcements will appear here',

  // ── Quiz ────────────────────────────────────────────────────
  'quiz.check': 'Check',
  'quiz.correct': 'Correct!',
  'quiz.incorrect': 'Incorrect, try again',
  'quiz.incorrectAnswer': 'Incorrect. The correct answer is {answer}.',
  'quiz.submitAnswer': 'Submit ({count} selected)',
  'quiz.commonMistakes': 'Common mistakes:',
  'quiz.parseFailed': 'Failed to parse quiz',
  'quiz.showAnswer': 'Show answer',
  'quiz.hideAnswer': 'Hide answer',
  'quiz.reset': 'Reset',
  'quiz.score': 'Score: {score}/{total}',
  'quiz.completed': 'All done!',
  'quiz.fillBlank': 'Type your answer...',
  'quiz.selectOption': 'Select an option',
  'quiz.single': 'Single Choice',
  'quiz.multi': 'Multiple Choice',
  'quiz.trueFalse': 'True or False',
  'quiz.fill': 'Fill in the Blank',
  'quiz.optionTrue': 'True',
  'quiz.optionFalse': 'False',
  'quiz.clickToReveal': 'Click to reveal answer',
  'quiz.quizOptions': '{type} options',
  'quiz.optionLabel': 'Option {label}',
  'quiz.trueFalseCorrect': 'Correct!',
  'quiz.trueFalseIncorrect': 'Incorrect. The statement is {answer}.',

  // ── Encrypted Block ─────────────────────────────────────────
  'encrypted.locked': 'Encrypted content',
  'encrypted.placeholder': 'Enter password to unlock',
  'encrypted.submit': 'Unlock',
  'encrypted.incorrect': 'Wrong password',

  // ── Encrypted Post ─────────────────────────────────────────
  'encrypted.post.title': 'This post is encrypted',
  'encrypted.post.description': 'Please enter the password to view the content',
  'encrypted.post.rssNotice': 'This post is encrypted. Please view it on the website.',

  // ── 404 ─────────────────────────────────────────────────────
  'notFound.title': 'Page Not Found',
  'notFound.description': 'The page you are looking for does not exist',
  'notFound.backHome': 'Back to Home',
  'notFound.browseArchives': 'Browse Archives',
  'notFound.message': 'Meow? The page was eaten~',

  // ── Category Stats ────────────────────────────────────────
  'category.subCategoryCount': '{count} subcategories',
  'category.postCount': '{count} posts',

  // ── Post Card ─────────────────────────────────────────────
  'post.readingTimeTooltip': 'Estimated reading time: {time}',

  // ── Featured Series ─────────────────────────────────────────
  'series.latestPost': 'Latest',
  'series.viewAll': 'View all',
  'series.postCount': '{count} posts',
  'series.noPosts': 'No posts in this series',
  'series.rss': 'RSS Feed',
  'series.chromeExtension': 'Chrome Extension',
  'series.docs': 'Documentation',

  // ── Home Info ───────────────────────────────────────────────
  'homeInfo.articles': 'Articles',
  'homeInfo.categories': 'Categories',
  'homeInfo.tags': 'Tags',

  // ── Drawer ──────────────────────────────────────────────────
  'drawer.navMenu': 'Navigation menu',
  'drawer.close': 'Close menu',
  'drawer.openMenu': 'Open menu',

  // ── Summary Panel ───────────────────────────────────────────
  'summary.description': 'Summary',
  'summary.ai': 'AI Summary',
  'summary.auto': 'Summary',

  // ── Random Posts ────────────────────────────────────────────
  'post.randomPosts': 'Random Posts',

  // ── Tag Component ───────────────────────────────────────────
  'tag.expandAll': 'Show all',
  'tag.viewTagPosts': 'View {count} posts tagged "{tag}"',

  // ── Audio Player ────────────────────────────────────────────
  'audio.loading': 'Loading playlist...',
  'audio.loadError': 'Load failed: {error}',
  'audio.retry': 'Retry',
  'audio.empty': 'No tracks',
  'audio.listTab': 'List {index}',
  'audio.closePanel': 'Close panel',

  // ── Table of Contents ───────────────────────────────────────
  'toc.title': 'Table of Contents',
  'toc.expand': 'Expand table of contents',
  'toc.empty': 'No headings',

  // ── Embed ─────────────────────────────────────────────────
  'embed.loadingTweet': 'Loading Tweet',

  // ── Search Shortcut ───────────────────────────────────────
  'search.searchShortcut': 'Search ({shortcut})',

  // ── Sider Segmented ─────────────────────────────────────────
  'sider.overview': 'Overview',
  'sider.toc': 'Contents',
  'sider.series': 'Series',

  // ── Copy Link ───────────────────────────────────────────────
  'cover.copyLink': 'Copy link',

  // ── Comment ────────────────────────────────────────────────
  'comment.prompt': 'If you enjoyed this, leave a comment~',

  // ── Bangumi ───────────────────────────────────────────────
  'bangumi.title': 'Bangumi',
  'bangumi.description': 'My media collection',
  'bangumi.anime': 'Anime',
  'bangumi.book': 'Books',
  'bangumi.music': 'Music',
  'bangumi.game': 'Games',
  'bangumi.real': 'Real',
  'bangumi.all': 'All',
  'bangumi.wish': 'Wish',
  'bangumi.collected': 'Completed',
  'bangumi.watching': 'Watching',
  'bangumi.onHold': 'On Hold',
  'bangumi.dropped': 'Dropped',
  'bangumi.noImage': 'No Image',
  'bangumi.noItems': 'No collections',
  'bangumi.error': 'Failed to load, please try again',
  'bangumi.retry': 'Retry',

  // ── Music / BGM ─────────────────────────────────────────
  'music.title': 'Music',
  'music.description': 'Background music console',
  'bgm.empty': 'No background music playlist is configured.',
  'bgm.intro': 'This is the background music console. Clicking a playlist drives the player in the bottom-right corner.',
  'bgm.playlistFallback': 'Playlist {index}',
  'bgm.sourceCount': '{count} sources',
  'bgm.panelOpen': 'The background music panel is open and ready to play.',
  'bgm.panelHint': 'Clicking a playlist above opens the background music panel in the bottom-right corner.',

  // ── Christmas ───────────────────────────────────────────
  'christmas.enable': 'Enable Christmas mode',
  'christmas.disable': 'Disable Christmas mode',
  'christmas.pullToOpen': 'Pull down to open',
  'christmas.pullToClose': 'Pull down to close',

  // ── RSS ─────────────────────────────────────────────────
  'rss.visitSite': 'Visit site',
  'rss.recentUpdates': 'Recent updates',

  // ── SEO ────────────────────────────────────────────
  'seo.home.description':
    'A blog about embedded systems, robotics, STM32 development, and Astro — notes and project walkthroughs. Covers FreeRTOS, SPI, GPIO, timers, and other MCU low-level drivers, plus Delta robot kinematics and mechanical design.',
  'seo.postsList.description':
    'Browse page {page} — embedded systems, robotics, STM32 development notes and projects. Topics include FreeRTOS real-time operating systems, peripheral driver development, and robot kinematics.',
  'seo.categoryIndex.description':
    'Browse all categories to find content on embedded development, robotics, STM32, and more. Categories span MCU low-level drivers, real-time operating systems, mechanical design, and blog development.',
  'seo.tagsIndex.description':
    'Browse all technical tags to quickly find topics and related articles. Covers STM32, FreeRTOS, SPI, GPIO, timers, PWM, Delta robots, kinematics, and many other technical subjects.',
  'seo.archives.description':
    'Browse all blog posts in chronological order, newest first. Topics include embedded systems development, STM32 peripheral drivers, FreeRTOS real-time operating systems, robot kinematics, and mechanical design.',
  'seo.categoryPage.description':
    'Browse all articles in the "{name}" category — covering embedded development, MCU low-level drivers, real-time operating systems, and robot control.',
};
