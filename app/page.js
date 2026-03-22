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
      "가입 당시 안내 내용과 실제 사업 진행 경과 사이 차이를 중심으로 검토가 필요한 사안입니다. 추가 분담금 부과 근거와 고지 방식이 핵심 판단 요소가 될 수 있습니다.",
    issues: [
      "가입 단계 설명 자료와 실제 사업 진행 경과의 차이",
      "추가 분담금 부과 근거 및 고지 절차의 적정성",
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
      "유사 분쟁에서는 모집 단계의 안내 자료, 분담금 산정 근거, 사업 일정 변경 내역처럼 가입 판단에 영향을 준 자료가 핵심 검토 자료로 활용되는 경향이 있습니다.",
    briefingSubtitle: "가입 및 분담금 구조를 중심으로 한 초기 사건 브리핑",
    briefingBody:
      "가입 당시 안내와 실제 사업 진행 경과의 차이, 추가 분담금 요구 근거, 사업 지연 과정에서의 고지 적정성이 주요 쟁점으로 보입니다. 초기 모집 자료와 이후 공지 자료를 함께 비교하는 방식이 유효합니다.",
    strategySubtitle: "설명의무 및 분담금 구조 검토를 중심으로 한 대응 방향",
    strategyBody:
      "가입 단계 자료와 추가 분담금 통지 자료를 기준별로 구분해 비교하는 구성이 적절합니다. 조합 측 설명의 구체성과 고지 절차의 적정성을 중심으로 사실관계를 구조화하면 상담 및 분쟁 대응 전략을 설계하기 좋습니다.",
    lead: "설명의무 및 추가 분담금 구조 검토 필요",
  },
  교통사고: {
    summary:
      "과실 비율과 손해배상 범위 산정이 핵심인 사건으로 보입니다. 사고 직후 확보된 자료와 치료 경과 자료의 정합성이 전체 판단의 기준점이 될 가능성이 높습니다.",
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
    briefingSubtitle: "과실비율 및 손해배상 범위를 중심으로 한 사건 브리핑",
    briefingBody:
      "과실비율 다툼과 손해배상 항목 정리가 핵심입니다. 초기 확보 자료의 객관성과 치료 경과의 연속성이 향후 협상 및 분쟁 대응의 중심 자료로 작용할 가능성이 높습니다.",
    strategySubtitle: "입증 자료 정비 및 협상 대응을 중심으로 한 전략 방향",
    strategyBody:
      "사고 당시 영상자료, 진단서, 보험사 제안 내역을 동일 기준으로 정리해 쟁점별로 비교하는 구성이 유효합니다. 과실비율이 핵심 쟁점인 만큼 협상 전 자료 정합성을 먼저 확보하는 접근이 적절합니다.",
    lead: "과실비율 및 손해 항목 비교 검토 필요",
  },
  임대차: {
    summary:
      "계약 종료 절차와 보증금 반환 이행 여부가 핵심인 임대차 분쟁으로 해석됩니다. 계약서 특약과 종료 통지 시점이 판단의 중심이 될 수 있습니다.",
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
    briefingSubtitle: "계약 종료 및 보증금 반환 흐름을 중심으로 한 사건 브리핑",
    briefingBody:
      "계약 종료의 적법성, 보증금 반환 요청의 반복 여부, 공제 항목의 타당성이 주요 검토 대상입니다. 종료 통지 방식과 시점이 분쟁 정리의 출발점이 될 수 있습니다.",
    strategySubtitle: "반환 청구 자료 정리 및 절차 대응을 위한 전략 방향",
    strategyBody:
      "계약서, 반환 요청 내역, 계좌자료, 원상복구 관련 사진과 견적서를 날짜순으로 정리하는 구성이 유효합니다. 임대인의 공제 주장이 추상적이라면 항목별 근거 제시 여부를 중심으로 대응 포인트를 설계할 수 있습니다.",
    lead: "보증금 반환 지연 및 공제 근거 검토 필요",
  },
};

const cards = [
  { key: "summary", title: "사건 개요", badge: "개요" },
  { key: "issues", title: "핵심 법적 쟁점", badge: "쟁점" },
  { key: "responsibility", title: "관련 책임 주체", badge: "책임" },
  { key: "nextSteps", title: "권장 대응 방향", badge: "대응" },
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
    <main className="min-h-screen px-4 py-5 text-slate-900 md:px-8 md:py-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
        <section className="hero-shell overflow-hidden rounded-[30px] border border-white/10">
          <div className="px-5 py-5 md:px-8 md:py-7 lg:px-10">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-white/78">
                  LawVision AI
                </div>
                <div className="mt-1 text-xs text-white/45">AI 기반 법률 사건 분석 서비스</div>
              </div>
              <div className="rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-medium text-white/72">
                사건 입력부터 리포트 초안까지
              </div>
            </div>

            <div className="grid gap-6 pt-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div className="max-w-3xl">
                <div className="inline-flex items-center rounded-full border border-[var(--gold-soft)]/40 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                  사건 브리핑 · 쟁점 정리 · 대응 초안
                </div>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  사건 흐름을 먼저 정리하고
                  <br className="hidden md:block" /> 상담 준비를 더 빠르게
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-white/88">
                  사건 내용을 입력하면 AI가 핵심 쟁점과 대응 방향을 정리합니다.
                </p>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-white/48">지원 분야</div>
                    <div className="mt-2 text-sm font-medium text-white/90">조합분쟁 · 교통사고 · 임대차</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-white/48">출력 결과</div>
                    <div className="mt-2 text-sm font-medium text-white/90">브리핑 · 전략 보고서 · 리포트 초안</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-white/48">활용 목적</div>
                    <div className="mt-2 text-sm font-medium text-white/90">초기 상담 · 내부 검토 · 전문가 연결</div>
                  </div>
                </div>
              </div>

              <div className="rounded-[26px] border border-white/12 bg-white/8 p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">서비스 흐름</div>
                    <div className="mt-2 text-lg font-semibold text-white">입력부터 보고서 초안까지</div>
                  </div>
                  <div className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/72">3 Step</div>
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    ["01", "사건 입력", "사건 분야 선택과 핵심 사실관계 입력"],
                    ["02", "AI 분석", "쟁점, 책임 주체, 대응 방향 요약"],
                    ["03", "문서 확인", "브리핑과 전략 보고서 초안 확인"],
                  ].map(([step, title, desc]) => (
                    <div
                      key={step}
                      className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3.5"
                    >
                      <div className="text-[11px] font-semibold tracking-[0.18em] text-[var(--gold-soft)]">
                        {step}
                      </div>
                      <div className="mt-1 text-base font-semibold text-white">{title}</div>
                      <div className="mt-1 text-sm leading-6 text-white/64">{desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-7 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="panel rounded-[30px] p-6 md:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">사건 입력</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">초기 분석 요청</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  샘플 사건을 선택하거나 직접 입력해 분석 흐름을 시연할 수 있습니다.
                </p>
              </div>
              <div className="soft-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-600">
                무료 미리보기
              </div>
            </div>

            <div className="mt-6 space-y-7">
              <div>
                <div className="mb-3 text-sm font-semibold text-slate-900">샘플 사건 선택</div>
                <div className="flex flex-wrap gap-3">
                  {presets.map((preset) => {
                    const isSelected = category === preset.category && details === preset.details;

                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className={`rounded-2xl border px-4 py-3 text-sm font-medium leading-5 transition md:px-5 ${
                          isSelected
                            ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)] shadow-sm"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-6">
                <label className="block">
                  <span className="mb-2.5 block text-sm font-semibold text-slate-900">사건 분야 선택</span>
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
                  <span className="mb-2.5 block text-sm font-semibold text-slate-900">사건 내용 입력</span>
                  <textarea
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    rows={10}
                    placeholder="사건 경위, 상대방 주장, 현재 고민 중인 부분을 입력해 주세요."
                    className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
                  />
                </label>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">AI 초기 분석 실행</div>
                    <div className="mt-1 text-sm leading-6 text-slate-600">
                      더미 데이터 기반으로 미리보기 결과를 생성합니다.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isLoading || !details.trim()}
                    className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand)] px-6 py-3.5 text-base font-semibold text-white shadow-[0_14px_28px_rgba(16,40,69,0.22)] transition hover:bg-[#0b223d] disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"
                  >
                    {isLoading ? "AI가 사건을 분석하고 있습니다..." : "분석 시작"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div ref={resultRef} className="space-y-6">
            <section className={`panel rounded-[30px] p-6 md:p-7 ${result ? "fade-up" : ""}`}>
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="inline-flex items-center rounded-full bg-[var(--brand-soft)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
                    무료 미리보기 결과
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold text-slate-950">초기 분석 결과</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    사건 핵심 흐름과 검토 포인트를 먼저 확인할 수 있습니다.
                  </p>
                </div>
                <div className="soft-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-600">
                  {result ? "분석 완료" : isLoading ? "분석 중" : "대기 중"}
                </div>
              </div>

              {result ? (
                <>
                  <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">요약 판단</div>
                        <div className="mt-1 text-sm leading-6 text-slate-600">{result.lead}</div>
                      </div>
                      <div className="flex flex-wrap gap-3">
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
                          상세 전략 보고서 보기
                        </button>
                        <button
                          type="button"
                          className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                        >
                          전문가 검토 연결
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {cards.map((card) => (
                      <article
                        key={card.key}
                        className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_10px_26px_rgba(15,23,42,0.05)]"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="text-[17px] font-semibold text-slate-950">{card.title}</h3>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                            {card.badge}
                          </span>
                        </div>
                        {renderCardContent(card.key)}
                      </article>
                    ))}
                  </div>
                </>
              ) : isLoading ? (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="animate-pulse rounded-[24px] border border-slate-200 bg-white p-5">
                      <div className="h-4 w-28 rounded bg-slate-200" />
                      <div className="mt-4 space-y-3">
                        <div className="h-3 rounded bg-slate-200" />
                        <div className="h-3 rounded bg-slate-200" />
                        <div className="h-3 w-4/5 rounded bg-slate-200" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-[24px] border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center text-sm leading-6 text-slate-500">
                  분석 전에는 결과 카드와 문서형 보고서가 표시되지 않습니다. 사건 정보를 입력한 뒤 분석을 시작해 주세요.
                </div>
              )}
            </section>

            {result ? (
              <section className="grid gap-6 lg:grid-cols-2 fade-up">
                <article className="panel rounded-[30px] p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">AI 사건 브리핑</div>
                      <h3 className="mt-3 text-2xl font-semibold text-slate-950">사건 브리핑 초안</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{result.briefingSubtitle}</p>
                    </div>
                    <div className="soft-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-600">
                      요약 문서
                    </div>
                  </div>

                  <div className="mt-6 space-y-6">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">핵심 브리핑</div>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{result.briefingBody}</p>
                    </div>
                    <div className="legal-divider" />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">우선 확인 포인트</div>
                      <p className="mt-3 text-sm leading-7 text-slate-700">
                        사건 시점, 상대방 주장, 확보 가능한 자료를 먼저 구조화하면 이후 상담과 보고서 설명 흐름이 더 명확해집니다.
                      </p>
                    </div>
                  </div>
                </article>

                <article className="panel rounded-[30px] p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">AI 소송 전략 보고서</div>
                      <h3 className="mt-3 text-2xl font-semibold text-slate-950">전략 보고서 초안</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{result.strategySubtitle}</p>
                    </div>
                    <div className="soft-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-600">
                      전략 초안
                    </div>
                  </div>

                  <div className="mt-6 space-y-6">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">전략 방향</div>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{result.strategyBody}</p>
                    </div>
                    <div className="legal-divider" />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">확장 서비스 연결</div>
                      <p className="mt-3 text-sm leading-7 text-slate-700">
                        실제 서비스에서는 이 영역이 전문가 검토, 추가 문서 작성, 상세 전략 보고서 확장 흐름으로 연결됩니다.
                      </p>
                    </div>
                  </div>
                </article>
              </section>
            ) : null}
          </div>
        </section>

        {result ? (
          <section className="panel rounded-[30px] p-4 md:p-6 fade-up">
            <div className="rounded-[26px] border border-slate-200 bg-white p-6 md:p-8">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">상담용 리포트 프리뷰</div>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-950">AI 분석 리포트 초안</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    분석 결과를 상담용 문서 형식으로 정리한 리포트 초안입니다.
                  </p>
                </div>
                <div className="soft-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-600">
                  문서 미리보기
                </div>
              </div>

              <div className="pdf-grid mt-6 rounded-[24px] border border-slate-200 p-4 md:p-8">
                <div className="document-paper mx-auto max-w-4xl rounded-[24px] bg-white px-6 py-8 shadow-[0_22px_50px_rgba(15,23,42,0.08)] md:px-10 md:py-10">
                  <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-2xl">
                      <div className="text-sm font-semibold text-slate-500">LawVision AI 분석 리포트</div>
                      <div className="mt-2 text-2xl font-semibold text-slate-950">{category} 사건 분석 요약</div>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        사건 개요와 핵심 법적 쟁점, 참고 분석과 권장 대응 방향을 한 페이지 문서 형식으로 정리했습니다.
                      </p>
                    </div>
                    <div className="rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-600">
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between gap-5">
                          <span>문서 상태</span>
                          <span className="font-medium text-slate-900">초안</span>
                        </div>
                        <div className="flex items-center justify-between gap-5">
                          <span>분석 유형</span>
                          <span className="font-medium text-slate-900">{category}</span>
                        </div>
                        <div className="flex items-center justify-between gap-5">
                          <span>출력 결과</span>
                          <span className="font-medium text-slate-900">요약 리포트</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
                      <div className="text-xs font-semibold tracking-[0.04em] text-slate-500">1. 사건 개요</div>
                      <h3 className="mt-2 text-base font-semibold text-slate-900">사건 개요</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{result.reportOverview}</p>
                    </div>

                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
                      <div className="text-xs font-semibold tracking-[0.04em] text-slate-500">2. 핵심 법적 쟁점</div>
                      <h3 className="mt-2 text-base font-semibold text-slate-900">핵심 법적 쟁점</h3>
                      <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
                        {result.issues.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
                      <div className="text-xs font-semibold tracking-[0.04em] text-slate-500">3. 참고 분석</div>
                      <h3 className="mt-2 text-base font-semibold text-slate-900">참고 분석</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{result.reference}</p>
                    </div>

                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
                      <div className="text-xs font-semibold tracking-[0.04em] text-slate-500">4. 안내 문구</div>
                      <h3 className="mt-2 text-base font-semibold text-slate-900">안내 문구</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-700">{result.reportGuide}</p>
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
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-medium leading-6 text-amber-900">
          본 결과는 AI 기반 참고 분석이며, 최종 법률 자문은 전문가 검토가 필요합니다.
        </section>
      </div>
    </main>
  );
}
