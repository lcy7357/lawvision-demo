export function classifyUpload(name) {
  const lower = name.toLowerCase();
  if (lower.endsWith(".mp4") || lower.endsWith(".mov") || lower.endsWith(".avi")) return "영상 분석";
  if (lower.includes("브리핑")) return "사건 브리핑";
  if (lower.includes("전략")) return "전략 보고서";
  if (lower.includes("소견서")) return "전문가 소견";
  if (lower.endsWith(".pdf")) return "문서 분석";
  return "기타 자료";
}

export function summarizeUpload(name) {
  const kind = classifyUpload(name);
  if (kind === "영상 분석") return "영상 자료에서 사건 흐름과 핵심 발언을 추출한 결과";
  if (kind === "사건 브리핑") return "사건 배경과 당사자 관계를 정리한 브리핑 자료";
  if (kind === "전략 보고서") return "법적 쟁점과 대응 방향을 구조화한 전략 자료";
  if (kind === "전문가 소견") return "전문가 판단과 검토 의견을 포함한 보조 자료";
  return "업로드된 문서에서 핵심 정보를 추출한 자료";
}
