const site = {};
const postChinese = {};
const playerEnglish = {
  "从 0 和 1，生成一整个音乐宇宙": "A whole musical universe from 0 and 1",
  "选择演示声景，或上传自己的音乐": "Play the demo or choose your own music",
  "音乐不是改变一个参数，": "Music changes more than a parameter:",
  "而是改变世界的规则。": "it changes the rules of the world.",
  "静谧 · 漂移 · 爆发 · 回落 / 自适应编队":
    "Quiet · Drift · Burst · Fade / Adaptive formations",
  "▶ 演示声景": "▶ Play demo",
  "♫ 选择音乐": "♫ Choose music",
  "♫ 正在演奏": "♫ Playing",
  "Ⅱ 暂停": "Ⅱ Pause",
  "▶ 继续": "▶ Resume",
  "音乐叙事 ✓": "Music narrative ✓",
  "音乐叙事 —": "Music narrative —",
  "视觉：晶体": "Visuals: Crystal",
  "视觉：霓虹": "Visuals: Neon",
  "自动镜头 ✓": "Auto camera ✓",
  "自动镜头 —": "Auto camera —",
  保存画面: "Save image",
  编队: "Formation",
  "编队：自动": "Formation: Auto",
  漂浮: "Drift",
  星环: "Orbit",
  双螺旋: "Double helix",
  爆发: "Burst",
  静谧: "Quiet",
  预览: "Preview",
  漂移: "Drift",
  回落: "Fade",
  "V3.3 播放修复 · 示例声景和 MP3 均可暂停继续 ｜ 拖动旋转视角":
    "V3.3 · Pause and resume the demo or MP3 · Drag to rotate",
  "实时合成演示声景 · 可暂停、继续 · 点击演示声景重新开始":
    "Live demo · Pause or resume · Select Play demo to restart",
  "本地 MP3 播放中 · 支持暂停、继续与进度跳转":
    "Playing local MP3 · Pause, resume, or seek",
  "已暂停 · 点击「继续」从当前位置恢复": "Paused · Select Resume to continue",
  演示声景已继续: "Demo resumed",
  本地音乐已继续: "Local music resumed",
  "请先点击「演示声景」或选择本地 MP3":
    "Play the demo or choose a local MP3 first",
};
const playerChinese = {
  "AN AUDIOVISUAL EXPERIMENT / 2015—2026": "一场视听实验 / 2015—2026",
  "MUSIC BECOMES A LIVING LANGUAGE": "音乐成为一种鲜活的语言",
  "LIVE ANALYSIS": "实时分析",
  IDLE: "待机",
  LIVE: "播放中",
  PAUSED: "已暂停",
  SILENCE: "静音",
  DRIFT: "漂浮",
  ORBIT: "星环",
  HELIX: "双螺旋",
  SUPERNOVA: "超新星",
  "BINARY / GENERATIVE AUDIOVISUAL SYSTEM": "BINARY / 生成式视听系统",
  "ORIGINAL SYNTHETIC SOUNDTRACK · GENERATED LIVE": "原创合成配乐 · 实时生成",
  "BINARY — FLUID MOTION / V3.2": "BINARY — 流动形态 / V3.2",
};

const key = "legoliu-language";
const player = Boolean(document.querySelector("#view"));
const textMemory = new WeakMap();
const attributeMemory = new WeakMap();
const attributes = ["title", "aria-label", "alt", "placeholder"];
const months =
  "January February March April May June July August September October November December".split(
    " "
  );
const lookup = (dictionary, value) =>
  Object.hasOwn(dictionary, value) ? dictionary[value] : value;
let language = "en";
try {
  if (localStorage.getItem(key) === "zh-CN") language = "zh-CN";
} catch {
  // The switch also works without persistent storage.
}

function translate(value) {
  if (player) {
    if (language === "en") {
      return lookup(playerEnglish, value)
        .replace(
          /^STATE : (.+)$/,
          (_, state) => "STATE : " + lookup(playerEnglish, state)
        )
        .replace(/^声音启动失败：/, "Could not start audio: ")
        .replace(/^音频播放失败：/, "Could not play audio: ")
        .replace(/^暂停\/继续失败：/, "Could not pause or resume: ")
        .replace(
          "浏览器不支持 Web Audio",
          "This browser does not support Web Audio"
        );
    }
    return lookup(playerChinese, value)
      .replace(
        /^STATE : (.+)$/,
        (_, state) => "状态：" + lookup(playerChinese, state)
      )
      .replace(
        /^FORMATION : (.+)$/,
        (_, name) => "编队：" + lookup(playerChinese, name)
      )
      .replace(/^ENERGY (.+) \/ ONSET (.+)$/, "能量 $1 / 起音 $2")
      .replace(/^NOW PLAYING · /, "正在播放 · ");
  }
  if (language === "en") return value;
  const month = months.indexOf(value);
  if (month !== -1) return month + 1 + "月";
  const label = [
    "posts",
    "tags",
    "lab",
    "about",
    "archives",
    "search",
    "rss feed",
  ].includes(value)
    ? value === "rss feed"
      ? "RSS Feed"
      : value[0].toUpperCase() + value.slice(1)
    : value;
  const postTranslationKey = label.replaceAll("’", "'");
  return (
    Object.hasOwn(postChinese, postTranslationKey)
      ? postChinese[postTranslationKey]
      : lookup(site, label)
  )
    .replace(/^(\d+) min read$/, "约 $1 分钟阅读")
    .replace(/^Copyright © (\d+)$/, "版权所有 © $1")
    .replace(
      /^(.+?) \(page (\d+)\)$/i,
      (_, name, number) => translate(name) + "（第 " + number + " 页）"
    )
    .replace(
      /^All the articles with the tag "([^"]+)"\.$/,
      (_, tag) => "带有「" + translate(tag) + "」标签的所有文章。"
    )
    .replace(
      /^Tag: (.+) \| Lego Liu$/,
      (_, tag) => "标签：" + translate(tag) + " | Lego Liu"
    )
    .replace(
      /^(.+) \| Lego Liu$/,
      (_, title) => translate(title) + " | Lego Liu"
    )
    .replace(
      /^(\d{1,2}) ([A-Z][a-z]{2}), (\d{4})$/,
      (date, day, monthName, year) => {
        const index = months.findIndex(month => month.startsWith(monthName));
        return index < 0 ? date : year + "年" + (index + 1) + "月" + day + "日";
      }
    );
}

function localize(value, previous, render) {
  const source = previous?.rendered === value ? previous.source : value;
  const plain = source.trim().replace(/\s+/g, " ");
  const translation = translate(plain);
  const rendered =
    plain === translation
      ? source
      : source.replace(/\S[\s\S]*\S|\S/, () => translation);
  if (rendered !== value) render(rendered);
  return { source, rendered };
}

function localizeNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (
      !node.parentElement?.closest(
        "script, style, code, [data-language-toggle]"
      )
    ) {
      textMemory.set(
        node,
        localize(node.data, textMemory.get(node), value => {
          node.data = value;
        })
      );
    }
  } else if (
    node.nodeType === Node.ELEMENT_NODE &&
    !node.matches("[data-language-toggle]")
  ) {
    const saved = attributeMemory.get(node) ?? new Map();
    for (const name of attributes) {
      const value = node.getAttribute(name);
      if (value === null) saved.delete(name);
      else
        saved.set(
          name,
          localize(value, saved.get(name), next =>
            node.setAttribute(name, next)
          )
        );
    }
    if (saved.size) attributeMemory.set(node, saved);
  }
}

function localizeTree(root) {
  localizeNode(root);
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT
  );
  while (walker.nextNode()) localizeNode(walker.currentNode);
}

function applyLanguage() {
  document.documentElement.lang = language;
  localizeTree(document.body);
  const title = document.querySelector("title");
  if (title) localizeTree(title);
  for (const button of document.querySelectorAll("[data-language-toggle]")) {
    const chinese = language === "zh-CN";
    button.textContent = chinese ? "EN" : "中文";
    button.lang = chinese ? "en" : "zh-CN";
    button.setAttribute(
      "aria-label",
      chinese ? "Switch to English" : "切换到中文"
    );
  }
}

applyLanguage();
document.addEventListener("astro:after-swap", applyLanguage);
document.addEventListener("click", event => {
  if (!event.target.closest?.("[data-language-toggle]")) return;
  language = language === "en" ? "zh-CN" : "en";
  try {
    localStorage.setItem(key, language);
  } catch {
    /* Keep the current page usable. */
  }
  applyLanguage();
});
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === "childList") {
      for (const node of record.addedNodes) localizeTree(node);
    } else localizeNode(record.target);
  }
}).observe(document.documentElement, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: attributes,
});
