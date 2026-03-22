"use client";

import { useEffect, useRef, useState } from "react";

const presets = [
  {
    label: "지역주택조합 분쟁",
    category: "조합분쟁",
    details:
      "지역주택조합 가입 이후 추가 분담금 요구가 반복되고 있고, 당초 안내받은 사업 일정도 크게 지연된 상태입니다. 조합 측 설명과 계약 당시 안내 내용의 차이를 검토하고 싶습니다.",
  },
  {
    label: "교통사고 손해배상",
    category: "교통사고",
    details:
      "퇴근길 교차로에서 접촉사고가 발생했고, 상대방 보험사는 제 과실이 더 크다고 주장하고 있습니다. 치료비와 합의 방향을 미리 검토하고 싶습니다.",
  },
  {
    label: "임대차 보증금 반환",
    category: "임대차",
    details:
      "임대차 계약 종료 후 보증금 반환이 지연되고 있고, 임대인은 원상복구 비용을 이유로 일부 공제를 주장하고 있습니다. 반환 가능 범위와 대응 절차를 정리하고 싶습니다.",
  },
];

const analysisTemplates = {
  조합분쟁: {
    summary:
      "본 사건은 지역주택조합 가입 과정의 설명 내용과 실제 사업 진행 경과 사이의 차이를 중심으로 검토가 필요한 분쟁 유형입니다. 추가 분담금 부과 근거와 고지 방식이 핵심 판단 요소가 될 수 있습니다.",
    issues: [
      "가입 당시 제공된 설명 자료와 실제 사업 진행 내용의 차이",
      "추가 분담금 부과의 근거와 고지 절차의 적정성",
      "사업 지연에 따른 조합 및 업무대행사의 책임 범위",
    ],
    responsibility:
      "조합, 업무대행사, 모집 과정에 관여한 시행 관련 주체가 주요 검토 대상입니다. 설명의무 위반 여부와 추가 분담금 산정 구조에 따라 책임 범위가 달라질 수 있습니다.",
    nextSteps: [
      "가입 당시 받은 안내문, 홍보자료, 계약 문서를 한곳에 정리합니다.",
      "추가 분담금 통지 시점과 금액 변동 내역을 표로 정리합니다.",
      "사업 지연 경과와 조합 측 공지 내용을 시간순으로 정리합니다.",
    ],
    reference:
      "유사 분쟁에서는 모집 단계의 안내 자료, 분담금 산정 근거, 사업 일정 변경 내역처럼 가입 판단에 영향을 준 자료가 책임 판단의 핵심 자료로 검토되는 경향이 있습니다.",
    briefingSubtitle: "지역주택조합 가입 및 추가 분담금 분쟁 검토",
    briefingBody:
      "현재 입력 내용 기준으로는 가입 당시 안내 내용과 실제 사업 진행 경과의 차이, 추가 분담금 요구의 근거, 사업 지연 과정에서의 고지 적정성이 주요 쟁점으로 보입니다. 초기 모집 자료와 이후 공지 자료를 함께 비교하는 정리가 중요합니다.",
    strategySubtitle: "설명의무 및 분담금 산정 근거 검토 전략",
    strategyBody:
      "전략적으로는 가입 단계 자료와 추가 분담금 통지 자료를 기준별로 나누어 비교하는 구성이 유효합니다. 조합 측 설명의 구체성과 고지 절차의 적정성을 중심으로 사실관계를 구조화하면 상담 및 분쟁 대응 전략을 보다 명확히 설계할 수 있습니다.",
  },
  교통사고: {
    summary:
      "본 사건은 과실 비율과 손해배상 범위 산정이 핵심인 분쟁 유형으로 보입니다. 사고 직후 확보된 자료와 치료 경과 자료의 정합성이 전체 판단의 기준점이 될 가능성이 높습니다.",
    issues: [
      "사고 당시 각 당사자의 주의의무 위반 정도",
      "치료비, 휴업손해, 위자료 산정 범위",
      "보험사 제시 과실 비율의 객관성 및 조정 가능성",
    ],
    responsibility:
      "운전자 본인, 상대방 운전자, 각 보험사가 주요 책임 검토 대상입니다. 사고 경위와 자료 확보 수준에 따라 책임 비율 및 보험금 조정 범위가 달라질 수 있습니다.",
    nextSteps: [
      "블랙박스, 사고 사진, 진단서 등 1차 자료를 우선 정리합니다.",
      "보험사 제안 손해 항목과 실제 손해 내역을 항목별로 비교합니다.",
      "분쟁 가능성에 대비해 사건 경과를 시간순 메모로 정리합니다.",
    ],
    reference:
      "유사 사례에서는 블랙박스 영상, 사고 현장 사진, 진단 경과가 일관되게 확보된 경우 과실 판단과 손해 항목 인정 범위가 보다 명확하게 정리되는 경향이 있습니다.",
    briefingSubtitle: "사고 경위 및 손해배상 검토 포인트",
    briefingBody:
      "입력된 내용상 본 사건은 과실비율 다툼과 손해배상 항목 정리가 핵심입니다. 초기 확보 자료의 객관성과 치료 경과의 연속성이 향후 협상 및 분쟁 대응의 중심 자료로 작용할 가능성이 높습니다.",
    strategySubtitle: "입증 자료 정비 및 협상 대응 전략",
    strategyBody:
      "전략적으로는 사고 당시 영상자료, 진단서, 보험사 제안 내역을 동일 기준으로 정리해 쟁점별로 비교하는 구성이 유효합니다. 과실비율이 핵심 쟁점인 만큼 협상 전 자료 정합성을 먼저 확보하는 접근이 적절합니다.",
  },
  임대차: {
    summary:
      "본 사건은 계약 종료 절차와 보증금 반환 이행 여부가 핵심인 임대차 분쟁으로 해석됩니다. 계약서 특약과 종료 통지 시점이 판단의 중심이 될 수 있습니다.",
    issues: [
      "계약 종료 통지가 적법한 방식과 시점으로 이루어졌는지 여부",
      "보증금 반환 지연에 대한 책임 발생 범위",
      "원상복구 비용 및 공제 항목의 타당성",
    ],
    responsibility:
      "임대인, 임차인, 필요 시 중개사무소가 검토 대상이 될 수 있습니다. 반환 지연 사유와 공제 주장 근거가 명확한지에 따라 책임 귀속 구조가 달라질 수 있습니다.",
    nextSteps: [
      "계약서 본문과 특약 조항을 다시 검토합니다.",
      "보증금 반환 요청 이력을 날짜순으로 정리합니다.",
      "필요 시 내용증명 초안과 상담용 질의사항을 준비합니다.",
    ],
    reference:
      "임대차 관련 사례에서는 종료 의사 통지 자료, 보증금 반환 요청 내역, 계좌 기록처럼 시점이 명확한 자료가 분쟁 정리에 중요한 역할을 합니다.",
    briefingSubtitle: "보증금 반환 지연 및 계약 종료 검토",
    briefingBody:
      "현재 입력 내용 기준으로는 계약 종료의 적법성, 보증금 반환 요청의 반복 여부, 공제 항목의 타당성이 주요 검토 대상입니다. 종료 통지 방식과 시점이 분쟁 정리의 출발점이 될 수 있습니다.",
    strategySubtitle: "반환 청구 자료 정리 및 절차 대응 전략",
    strategyBody:
      "전략적으로는 계약서, 반환 요청 내역, 계좌자료, 원상복구 관련 사진과 견적서를 날짜순으로 정리하는 구성이 유효합니다. 임대인의 공제 주장이 추상적이라면 항목별 근거 제시 여부를 중심으로 대응 포인트를 설계할 수 있습니다.",
  },
};

const cards = [
  { key: "summary", title: "사건 개요", badge: "개요" },
  { key: "issues", title: "핵심 법적 쟁점", badge: "쟁점" },
  { key: "responsibility", title: "관련 책임 주체", badge: "책임" },
  { key: "nextSteps", title: "권장 대응 방향", badge: "가이드" },
];

export default function Home() {
  const [category, setCategory] = useState("교통사고");
  const [details, setDetails] = useState(
    "퇴근길 교차로에서 접촉사고가 발생했고, 상대방 보험사는 제 과실이 더 크다고 주장하고 있습니다. 치료비와 합의 방향을 미리 검토하고 싶습니다."
  );
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  const handleAnalyze = () => {
    setIsLoading(true);

    window.setTimeout(() => {
      const base = analysisTemplates[category];
      setResult({
        ...base,
        reportOverview: `${category} 사건에 대한 1차 분석 결과입니다. 입력된 사건 내용을 기준으로 핵심 흐름과 준비 포인트를 정리했습니다.`,
        reportGuide:
          "본 결과는 AI 기반 참고 분석이며, 최종 법률 자문은 전문가 검토가 필요합니다.",
      });
      setIsLoading(false);
    }, 1200);
  };

  const applyPreset = (preset) => {
    setCategory(preset.category);
    setDetails(preset.details);
  };

  const renderCardContent = (key) => {
    if (!result) return null;

    if (Array.isArray(result[key])) {
      return (
        <ul className="space-y-3 text-sm leading-6 text-slate-700">
          {result[key].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }

    return <p className="text-sm leading-7 text-slate-700">{result[key]}</p>;
  };

  return (
    <main className="min-h-screen px-5 py-6 text-slate-900 md:px-8 md:py-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <section className="panel overflow-hidden rounded-[32px]">
          <div className="grid gap-8 px-6 py-8 md:px-10 md:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center rounded-full border border-slate-300/70 bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                AI 법률 사건 분석 프로토타입
              </div>
              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                LawVision AI Demo
              </h1>
              <p className="mt-4 text-lg font-medium leading-8 text-slate-800">
                사건 내용을 입력하면 AI가 핵심 쟁점과 대응 방향을 정리합니다.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
                사건 브리핑, 법적 쟁점 정리, 소송 전략 초안을 빠르게 확인할 수 있는 프로토타입
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-3xl border border-slate-200 bg-white/80 px-5 py-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">1단계</div>
                <div className="mt-2 text-base font-semibold text-slate-900">사건 입력</div>
                <p className="mt-1 text-sm leading-6 text-slate-600">분야 선택과 사건 설명을 한 카드에서 정리합니다.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white/80 px-5 py-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">2단계</div>
                <div className="mt-2 text-base font-semibold text-slate-900">AI 분석</div>
                <p className="mt-1 text-sm leading-6 text-slate-600">핵심 쟁점과 책임 주체를 무료 미리보기로 제시합니다.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white/80 px-5 py-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">3단계</div>
                <div className="mt-2 text-base font-semibold text-slate-900">보고서 확인</div>
                <p className="mt-1 text-sm leading-6 text-slate-600">브리핑과 전략 보고서 초안을 문서형으로 보여줍니다.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel rounded-[32px] p-6 md:p-8">
            <div className="mb-8">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">입력</div>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">사건 정보 입력</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                사건 분야를 선택하고, 샘플 사건 또는 직접 입력으로 AI 분석 흐름을 바로 시연할 수 있습니다.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <span className="mb-3 block text-sm font-medium text-slate-700">샘플 사건</span>
                <div className="flex flex-wrap gap-3">
                  {presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">사건 분야 선택</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-slate-400"
                >
                  {Object.keys(analysisTemplates).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">사건 내용</span>
                <textarea
                  value={details}
                  onChange={(event) => setDetails(event.target.value)}
                  rows={10}
                  placeholder="사건 경위, 상대방 주장, 현재 고민 중인 부분을 입력해 주세요."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
                />
              </label>

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isLoading || !details.trim()}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[var(--brand)] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#102b4b] disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {isLoading ? "AI가 사건을 분석하고 있습니다..." : "분석 시작"}
              </button>

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
                실제 API, 로그인, 결제, 데이터베이스 연결 없이 더미 데이터로 작동하는 미팅용 데모 화면입니다.
              </div>
            </div>
          </div>

          <div ref={resultRef} className="space-y-6">
            <section className={`panel rounded-[32px] p-6 md:p-8 ${result ? "fade-up" : ""}`}>
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="inline-flex items-center rounded-full bg-[var(--brand-soft)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                    무료 미리보기 결과
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold text-slate-950">AI 분석 결과</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    입력 → 분석 → 보고서 흐름이 바로 이해되도록 핵심 내용만 먼저 보여주는 영역입니다.
                  </p>
                </div>
                <div className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                  {result ? "분석 완료" : isLoading ? "분석 중" : "입력 대기"}
                </div>
              </div>

              <div className="mb-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
                >
                  상세 전략 보고서 보기
                </button>
                <button
                  type="button"
                  className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  전문가 검토 연결
                </button>
                <button
                  type="button"
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
                >
                  브리핑 PDF 보기
                </button>
              </div>

              {isLoading ? (
                <div className="grid gap-5 md:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6">
                      <div className="h-4 w-28 rounded bg-slate-200" />
                      <div className="mt-5 space-y-3">
                        <div className="h-3 rounded bg-slate-200" />
                        <div className="h-3 rounded bg-slate-200" />
                        <div className="h-3 w-4/5 rounded bg-slate-200" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : result ? (
                <div className="grid gap-5 md:grid-cols-2">
                  {cards.map((card) => (
                    <article
                      key={card.key}
                      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.06)]"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                          {card.badge}
                        </span>
                      </div>
                      {renderCardContent(card.key)}
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center text-sm leading-6 text-slate-500">
                  아직 분석 결과가 없습니다. 사건 정보를 입력한 뒤 분석 시작 버튼을 누르면 결과 카드와 보고서 섹션이 아래에 표시됩니다.
                </div>
              )}
            </section>

            <section className={`grid gap-6 lg:grid-cols-2 ${result ? "fade-up" : ""}`}>
              <article className="panel rounded-[32px] p-6 md:p-8">
                <div className="border-b border-slate-200 pb-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">AI 사건 브리핑</div>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950">사건 브리핑 초안</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {result?.briefingSubtitle || "분석 후 사건 개요와 핵심 포인트가 문서형으로 정리됩니다."}
                  </p>
                </div>
                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">브리핑 요약</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {result?.briefingBody ||
                        "사건 개요, 쟁점, 참고 포인트를 짧고 명확한 문장으로 정리한 브리핑이 이곳에 표시됩니다."}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">우선 확인 포인트</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      사건 시점, 상대방 주장, 확보 가능한 자료를 먼저 구조화하면 이후 상담과 보고서 설명 흐름이 훨씬 명확해집니다.
                    </p>
                  </div>
                </div>
              </article>

              <article className="panel rounded-[32px] p-6 md:p-8">
                <div className="border-b border-slate-200 pb-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">AI 소송 전략 보고서</div>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950">전략 보고서 초안</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {result?.strategySubtitle || "분석 후 대응 방향과 전략 메모가 문서형으로 정리됩니다."}
                  </p>
                </div>
                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">전략 방향</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {result?.strategyBody ||
                        "쟁점별 자료 정리, 예상 반박 포인트, 후속 검토 방향이 이곳에 표시됩니다."}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">확장 서비스 연결</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      실제 서비스에서는 이 영역이 전문가 검토, 추가 문서 작성, 상세 전략 보고서 구매 흐름으로 연결되는 구조를 보여줍니다.
                    </p>
                  </div>
                </div>
              </article>
            </section>
          </div>
        </section>

        <section className={`panel rounded-[32px] p-4 md:p-6 ${result ? "fade-up" : ""}`}>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 md:p-10">
            <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">문서형 결과 미리보기</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">AI 분석 리포트 초안</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  미팅에서 바로 보여주기 좋은 보고서형 미리보기 화면입니다.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">데모용 문서 예시</div>
            </div>

            <div className="pdf-grid rounded-[24px] border border-slate-200 p-4 md:p-8">
              <div className="document-paper mx-auto max-w-4xl rounded-[24px] bg-white px-6 py-8 shadow-[0_24px_60px_rgba(15,23,42,0.1)] md:px-10 md:py-10">
                <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-500">LawVision AI Demo Report</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-950">{category} 사건 분석 요약</div>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                      사건 개요, 핵심 쟁점, 참고 분석, 대응 방향을 한 페이지 문서 구조로 정리한 데모 화면입니다.
                    </p>
                  </div>
                  <div className="grid min-w-[200px] gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600">
                    <div className="flex items-center justify-between gap-4">
                      <span>문서 상태</span>
                      <span className="font-medium text-slate-800">초안</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>분석 유형</span>
                      <span className="font-medium text-slate-800">{category}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>출력 형태</span>
                      <span className="font-medium text-slate-800">요약 리포트</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Section 01</div>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">사건 개요</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {result?.reportOverview ||
                        "사건 입력 후 생성되는 개요가 이 영역에 표시됩니다. 미팅에서 바로 설명하기 좋은 문장 중심 구조를 보여줍니다."}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Section 02</div>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">핵심 법적 쟁점</h3>
                    <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
                      {(result?.issues || [
                        "핵심 법적 쟁점이 이 영역에 정리됩니다.",
                        "주요 주장과 반박 포인트를 간결하게 요약합니다.",
                        "상담 또는 내부 검토용 구조를 보여줍니다.",
                      ]).map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Section 03</div>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">참고 분석</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {result?.reference ||
                        "유사 사례 관점과 자료 검토 포인트가 이 영역에 표시됩니다."}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Section 04</div>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">안내 문구</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-700">
                      {result?.reportGuide ||
                        "본 결과는 AI 기반 참고 분석이며, 최종 법률 자문은 전문가 검토가 필요합니다."}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
                  >
                    브리핑 PDF 보기
                  </button>
                  <button
                    type="button"
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
                  >
                    전략보고서 PDF 보기
                  </button>
                </div>

                <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-medium leading-6 text-amber-900">
                  본 결과는 AI 기반 참고 분석이며, 최종 법률 자문은 전문가 검토가 필요합니다.
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
