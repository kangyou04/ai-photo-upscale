const picker = element.querySelector("#imagesr-language");
const root = element.closest(".gradio-container");
if (!picker || !root) return;
const storageKey = "kandinsky-imagesr.language";
const languages = ["en", "ko", "ja", "zh"];
const phrases = [
  ["Language", "언어", "言語", "语言"],
  ["AI Photo Upscaler", "AI 사진 업스케일", "AI写真アップスケーラー", "AI 图片超分辨率放大"],
  ["Enhance your photo at its original size or enlarge it by 2× or 4× with AI.",
   "AI로 사진을 원본 크기에서 보정하거나 2배 또는 4배로 확대하세요.",
   "AIで写真を元のサイズのまま補正したり、2倍・4倍に拡大したりできます。",
   "使用 AI 按原尺寸增强照片，或将照片放大至 2 倍或 4 倍。"],
  ["Result", "보정 결과", "処理結果", "处理结果"],
  ["Input image", "입력 이미지", "入力画像", "输入图像"],
  ["Scale", "확대 배율", "拡大倍率", "放大倍率"],
  ["×1 (Enhance)", "×1 (원본 크기 보정)", "×1（原寸で補正）", "×1（原尺寸增强）"],
  ["Creativity", "창의성", "創造性", "创意强度"],
  ["0 · Faithful 4 · Default 8 · Creative", "0 · 원본 유지　4 · 기본　8 · 창의적", "0 · 原画像重視　4 · 標準　8 · 創造的", "0 · 忠于原图　4 · 默认　8 · 创意"],
  ["Upscale", "업스케일", "アップスケール", "超分放大"],
  ["Upscaling your photo…", "업스케일 중…", "アップスケール中…", "正在放大图片…"],
  ["Inspect details", "세부 비교", "細部を比較", "查看细节"],
  ["Compare / Result", "비교 / 결과", "比較 / 結果", "参考 / 结果"],
  ["Drag the square on either preview to compare the same area.", "어느 쪽이든 사각형을 끌어 같은 위치의 세부 모습을 비교하세요.", "どちらかの画像の枠をドラッグすると、同じ位置を比較できます。", "拖动任一预览图上的方框，即可比较相同区域。"],
  ["Crop size", "비교 영역 크기", "比較範囲", "裁剪区域大小"],
  ["Reference", "비교 이미지", "比較画像", "参考图"],
  ["One image pixel per screen pixel", "화면 1픽셀에 이미지 1픽셀 표시", "画像と画面を等倍表示", "按实际像素显示"],
  ["Move reference crop with arrow keys", "방향키로 비교 영역 이동", "矢印キーで比較範囲を移動", "用方向键移动参考图裁剪区域"],
  ["Move result crop with arrow keys", "방향키로 결과 영역 이동", "矢印キーで結果の範囲を移動", "用方向键移动结果图裁剪区域"],
  ["Reference overview", "비교 이미지 전체 보기", "比較画像の全体表示", "参考图全览"],
  ["Result overview", "결과 이미지 전체 보기", "結果の全体表示", "结果图全览"],
  ["Reference detail", "비교 이미지 세부 보기", "比較画像の詳細", "参考图细节"],
  ["Result detail", "결과 이미지 세부 보기", "結果の詳細", "结果图细节"],
  ["Upload an image first.", "먼저 이미지를 올려주세요.", "先に画像をアップロードしてください。", "请先上传图片。"],
  ["Choose a supported scale.", "지원하는 확대 배율을 선택하세요.", "対応する倍率を選択してください。", "请选择支持的倍率。"],
  ["Creativity must be a whole number from 0 to 8.", "창의성은 0부터 8까지의 정수로 선택하세요.", "創造性は0から8までの整数で指定してください。", "创意强度必须为0到8之间的整数。"],
  ["The demo will resize it before processing to keep the output at or below 8192 px on its longest side.", "결과 이미지의 긴 변이 8192픽셀을 넘지 않도록 입력 이미지를 먼저 줄입니다.", "出力の長辺が8192ピクセル以内になるよう、処理前に縮小します。", "处理前会缩小输入图像，使输出图像的长边不超过8192像素。"],
  ["Upload file", "파일 업로드", "ファイルをアップロード", "上传文件"],
  ["File upload", "파일 업로드 입력", "ファイル選択", "选择文件"],
  ["Empty value", "결과 이미지 없음", "結果画像はありません", "暂无结果图像"],
  ["number input for Creativity", "창의성 숫자 입력", "創造性の数値入力", "创意强度数值输入"],
  ["range slider for Creativity", "창의성 조절", "創造性の調整", "调整创意强度"],
  ["Reset to default value", "기본값으로 되돌리기", "初期値に戻す", "恢复默认值"],
  ["Drop Image Here", "여기에 이미지 놓기", "ここに画像をドロップ", "将图片拖到这里"],
  ["Click to Upload", "클릭하여 업로드", "クリックしてアップロード", "点击上传"],
  ["Upload", "업로드", "アップロード", "上传"],
  ["or", "또는", "または", "或"],
  ["Paste from clipboard", "클립보드에서 붙여넣기", "クリップボードから貼り付け", "从剪贴板粘贴"],
  ["Download", "다운로드", "ダウンロード", "下载"],
  ["Clear", "지우기", "クリア", "清除"],
  ["Fullscreen", "전체 화면", "全画面", "全屏"],
];
const normalize = value => value.trim().replace(/\s+/g, " ");
const byPhrase = new Map();
for (const row of phrases) {
  for (const value of row) byPhrase.set(normalize(value), row);
}
let language = (navigator.languages || [navigator.language])
  .map(tag => tag.toLowerCase().split("-")[0])
  .find(code => languages.includes(code)) || "ko";
try {
  const saved = localStorage.getItem(storageKey);
  if (languages.includes(saved)) language = saved;
} catch { /* Browser storage can be disabled. */ }

const originals = new WeakMap();
function translated(value) {
  const index = languages.indexOf(language);
  const key = normalize(value);
  const phrase = byPhrase.get(key);
  if (phrase) return value.replace(value.trim(), phrase[index]);
  const warning = key.match(/^Image too large for ×(\d+)\.$/);
  if (warning) {
    const scale = warning[1];
    return [key, `×${scale} 확대에는 이미지가 너무 큽니다.`, `×${scale}には画像が大きすぎます。`, `图像过大，无法直接放大×${scale}。`][index];
  }
  if (/^\d+ × \d+ → \d+ × \d+ px/.test(key)) {
    return value.replace("Creativity", phrases.find(row => row[0] === "Creativity")[index])
      .replace("Input resized from", ["Input resized from", "조정 전 입력 크기", "変更前の入力サイズ", "调整前的输入尺寸"][index]);
  }
  return value;
}
function update(node, attribute) {
  const current = attribute ? node.getAttribute(attribute) : node.data;
  if (!current?.trim()) return;
  const cache = originals.get(node) || {};
  const previous = cache[attribute];
  let original = previous?.output === current ? previous.original : current;
  // Gradio renders its upload prompt in the browser locale before our UI loads.
  // Identify its three parts by markup so any browser language can switch.
  if (attribute === "aria-label" && node.matches("button[aria-dropeffect=copy]")) {
    original = "Drop Image Here";
  } else if (!attribute && node.parentElement?.closest("button[aria-dropeffect=copy]")) {
    const parent = node.parentElement;
    if (parent.matches(".or")) original = "or";
    else if (parent.matches(".wrap")) {
      const separator = parent.querySelector(".or");
      if (separator) original = node.compareDocumentPosition(separator) & Node.DOCUMENT_POSITION_FOLLOWING
        ? "Drop Image Here" : "Click to Upload";
    }
  }
  const output = translated(original);
  if (current === output) return;
  cache[attribute] = {original, output};
  originals.set(node, cache);
  if (attribute) node.setAttribute(attribute, output);
  else node.data = output;
}
function visit(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    update(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.matches("script, style, [translate=no], textarea")) return;
  for (const name of ["alt", "title", "aria-label"]) update(node, name);
  for (const child of node.childNodes) visit(child);
}
function apply() {
  picker.value = language;
  document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  visit(root);
}
picker.addEventListener("change", () => {
  language = picker.value;
  try { localStorage.setItem(storageKey, language); } catch { /* Session only. */ }
  apply();
});
apply();
const observer = new MutationObserver(records => {
  for (const record of records) {
    if (record.type === "childList") {
      for (const child of record.addedNodes) visit(child);
    } else if (record.type === "attributes") update(record.target, record.attributeName);
    else update(record.target);
  }
});
observer.observe(root, {subtree: true, childList: true, characterData: true, attributes: true,
  attributeFilter: ["title", "alt", "aria-label"]});
