const siteConfig = {
  // 基础信息
  topic: "一年级下册数学",
  siteName: "一年级下册数学知识点汇总",
  itemName: "知识点",
  itemCount: 23,

  // 首页Hero区
  hero: {
    title: [
      "23个核心知识点",
      "轻松掌握",
      "一年级下册数学"
    ],
    subtitle: "从认识图形到人民币换算，系统掌握人教版一年级下册数学全部知识点",
    animation: {
      enabled: true,
      demoCount: 5
    }
  },

  // 统计卡片
  stats: [
    { value: "23", label: "核心知识点" },
    { value: "5", label: "章节覆盖" },
    { value: "每日15分", label: "轻松学习" }
  ],

  // 底部介绍
  footer: {
    tagline: "让数学学习变得简单有趣",
    description: "根据人教版一年级下册数学教材编写，涵盖认识图形、20以内退位减法、分类与整理、100以内数的认识、认识人民币五大章节。通过闪卡、渐进学习、测试等多种模式，帮助小朋友系统掌握数学知识，培养计算思维和图形认知能力。适合家长辅导、学生自学、老师备课使用。"
  },

  // 按钮文案
  cta: {
    primary: "开始学习第一个知识点 →",
    secondary: "闪卡快速复习"
  }
};

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(error => {
    console.error('离线资源注册失败：', error);
  });
}
