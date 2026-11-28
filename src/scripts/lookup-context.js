export function selectionSentence(selection) {
  if (!selection?.rangeCount) return "";
  const range = selection.getRangeAt(0);
  const anchor =
    range.startContainer.nodeType === 1
      ? range.startContainer
      : range.startContainer.parentElement;
  const container = anchor?.closest("blockquote, p, li");
  if (!container || !container.closest("#reading-content")) return "";
  const prefix = range.cloneRange();
  prefix.selectNodeContents(container);
  prefix.setEnd(range.startContainer, range.startOffset);
  const normalize = (text) => text.replace(/\s+/g, " ").trim();
  const text = normalize(container.textContent || ""),
    offset = prefix.toString().replace(/\s+/g, " ").replace(/^\s+/, "").length;
  const segments =
    typeof Intl.Segmenter === "function"
      ? [
          ...new Intl.Segmenter("en", { granularity: "sentence" }).segment(
            text,
          ),
        ].map((item) => ({ text: item.segment, start: item.index }))
      : [{ text, start: 0 }];
  const sentence =
    segments.find(
      (item) => item.start <= offset && offset < item.start + item.text.length,
    )?.text || text;
  return normalize(sentence).slice(0, 700);
}
