export const guides = ["install", "agents", "quickstart", "workflow", "styles", "export", "troubleshooting"];

export const categories = {
  comparisons: { zh: "工具对比与选型", en: "Tool comparisons" },
  planning: { zh: "脚本与策划", en: "Scripting and planning" },
  visuals: { zh: "画面与分镜", en: "Visuals and storyboards" },
  delivery: { zh: "配音、字幕与发布", en: "Voice, captions, and delivery" },
};

const comparisons = [
  { slug: "best-explainer-video-tools", image: "assets/images/real-workflow.jpg", featured: true,
    related: ["blog/notebooklm-vs-seqvio-studio/", "blog/descript-vs-capcut-vs-jianying/", "blog/ai-whiteboard-animation-tools/"] },
  { slug: "notebooklm-vs-seqvio-studio", image: "assets/images/rag-explanation.jpg", featured: true,
    related: ["blog/best-explainer-video-tools/", "blog/turn-articles-into-video/"] },
  { slug: "descript-vs-capcut-vs-jianying", image: "assets/images/agent-prompt.jpg", featured: true,
    related: ["blog/best-explainer-video-tools/", "blog/best-caption-and-srt-tools/"] },
  { slug: "canva-vs-adobe-express-for-education", image: "assets/images/visual-languages.jpg",
    related: ["blog/best-explainer-video-tools/", "blog/choose-explainer-visual-style/"] },
  { slug: "best-faceless-explainer-video-tools", image: "assets/style-covers/kurzgesagt-flat.webp",
    related: ["blog/notebooklm-vs-seqvio-studio/", "blog/faceless-educational-videos/"] },
  { slug: "ai-whiteboard-animation-tools", image: "assets/style-covers/blackboard.webp",
    related: ["blog/best-explainer-video-tools/", "blog/whiteboard-animation-tutorial/"] },
  { slug: "synthesia-vs-heygen", image: "assets/style-covers/cinematic-light.webp",
    related: ["blog/best-explainer-video-tools/", "blog/best-faceless-explainer-video-tools/"] },
  { slug: "ai-voiceover-tools-for-explainers", image: "assets/images/direction-plan.jpg",
    related: ["blog/descript-vs-capcut-vs-jianying/", "blog/voiceover-animation-sync/"] },
  { slug: "best-caption-and-srt-tools", image: "assets/style-covers/motion-stickman.webp",
    related: ["blog/descript-vs-capcut-vs-jianying/", "blog/srt-subtitles-guide/"] },
  { slug: "local-explainer-video-tools", image: "assets/studio-workbench.webp",
    related: ["blog/best-explainer-video-tools/", "docs/agents/"] },
  { slug: "best-vertical-explainer-video-tools", image: "assets/style-covers/pixel.webp",
    related: ["blog/best-caption-and-srt-tools/", "blog/vertical-explainer-video/"] },
];

const tutorials = [
  { slug: "ai-explainer-video-workflow", category: "planning", image: "assets/studio-workbench.webp",
    related: ["docs/quickstart/", "blog/explainer-video-script/"] },
  { slug: "turn-articles-into-video", category: "planning", image: "assets/images/rag-explanation.jpg",
    related: ["blog/ai-explainer-video-workflow/", "blog/notebooklm-vs-seqvio-studio/"] },
  { slug: "explainer-video-script", category: "planning", image: "assets/images/direction-plan.jpg",
    related: ["docs/workflow/", "blog/voiceover-animation-sync/"] },
  { slug: "faceless-educational-videos", category: "planning", image: "assets/style-covers/kurzgesagt-flat.webp",
    related: ["blog/best-faceless-explainer-video-tools/", "blog/vertical-explainer-video/"] },
  { slug: "choose-explainer-visual-style", category: "visuals", image: "assets/images/visual-languages.jpg",
    related: ["docs/styles/", "blog/whiteboard-animation-tutorial/"] },
  { slug: "storyboard-keyframe-review", category: "visuals", image: "assets/images/attention-guidance.jpg",
    related: ["docs/workflow/", "blog/voiceover-animation-sync/"] },
  { slug: "whiteboard-animation-tutorial", category: "visuals", image: "assets/style-covers/blackboard.webp",
    related: ["blog/ai-whiteboard-animation-tools/", "docs/styles/"] },
  { slug: "voiceover-animation-sync", category: "delivery", image: "assets/images/real-workflow.jpg",
    related: ["blog/ai-voiceover-tools-for-explainers/", "blog/srt-subtitles-guide/"] },
  { slug: "srt-subtitles-guide", category: "delivery", image: "assets/style-covers/motion-stickman.webp",
    related: ["docs/export/", "blog/best-caption-and-srt-tools/"] },
  { slug: "vertical-explainer-video", category: "delivery", image: "assets/style-covers/pixel.webp",
    related: ["docs/export/", "blog/best-vertical-explainer-video-tools/"] },
];

export const posts = [
  ...comparisons.map((post) => ({ ...post, category: "comparisons", published: "2026-11-28" })),
  ...tutorials.map((post) => ({ ...post, published: "2026-11-27" })),
];

export const sectionCopy = {
  zh: {
    docsTitle: "Seqvio Studio 使用文档",
    docsDescription: "安装 Seqvio Studio、配置本机 AI Agent，并学习如何策划、审阅和导出第一支知识讲解视频。",
    blogTitle: "解说视频工具对比与制作教程",
    blogDescription: "AI 解说视频工具有哪些？按知识讲解、长文转视频、白板动画、数字人、口播、配音和字幕等场景对比知名平台。",
    categoryNav: "文章分类",
    comparisonNote: "本文由 Seqvio Studio 项目发布。对比根据公开产品说明和使用场景整理。",
  },
  en: {
    docsTitle: "Seqvio Studio documentation",
    docsDescription: "Install Seqvio Studio, connect a local AI agent, and learn to plan, review, and export your first explainer video.",
    blogTitle: "Explainer Video Software Comparisons and Tutorials",
    blogDescription: "Compare explainer video software for PDF-to-video, whiteboard animation, AI avatars, and captions. Find how-to guides, templates, and examples.",
    categoryNav: "Article categories",
    comparisonNote: "Published by the Seqvio Studio project. Comparisons use public product documentation and the workflows described here.",
  },
};
