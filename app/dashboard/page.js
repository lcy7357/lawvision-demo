"use client";

import { useMemo, useState } from "react";
import { caseData } from "../../lib/case-data";

const cards = [
  ["summary", "사건 개요"],
  ["issues", "핵심 법적 쟁점"],
  ["responsibility", "관련 책임 주체"],
  ["nextSteps", "권장 대응 방향"],
];

const tabs = [
  ["overview", "개요", "핵심 분석"],
  ["sources", "첨부자료", "문서·영상"],
  ["strategy", "전략", "브리핑·전략"],
  ["report", "리포트", "문서 프리뷰"],
];

export default function DashboardPage() {
  const [selectedCase, setSelectedCase] = useState("조합분쟁");
  const [tab, setTab] = useState("overview");

  const result = useMemo(() => {
    const base = caseData[selectedCase];
    return {
      ...base,
      reportOverview: `${base.caseName}에 대한 1차 분석 결과입니다. 첨부자료 기반 구조를 바탕으로 사건 흐름과 검토 포인트를 정리했습니다.`,
    };
  }, [selectedCase]);

  const renderList = (items) => (
    <ul className="space-y-2 text-sm leading-6 text-slate-700">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <main className="min-h-screen px-4 py-5 text-slate-900 md:px-8 md:py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-7">
        <section className="panel rounded-[30px] p-6 md:p-7">
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex rounded-full bg-[var(--brand-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand)]">사건 대시보드</div>
              <h1 className="mt-4 text-3xl font-semibold text-slate-950">{result.caseName}</h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">첨부자료 기반 사건 구조를 탭형 대시보드로 정리한 화면입니다.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="soft-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-600">분석 완료</div>
              <select
                value={selectedCase}
                onChange={(e) => setSelectedCase(e.target.value)}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none"
              >
                {Object.keys(caseData).map((key) => (
                  <option key={key} value={key}>{key}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[["사건 유형", result.type], ["현재 상태", result.status], ["피해 현황", result.parties], ["금액 규모", result.amount]].map(([label, value]) => (
              <div key={label} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold tracking-[0.14em] text-slate-500">{label}</div>
                <div className="mt-2 text-sm font-semibold leading-6 text-slate-900">{value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-semibold text-slate-900">요약 판단</div>
            <div className="mt-1 text-sm leading-6 text-slate-600">{result.lead}</div>
          </div>
        </section>

        <section className="panel rounded-[30px] p-4 md:p-5">
          <div className="flex flex-wrap gap-3">
            {tabs.map(([key, label, badge]) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`rounded-2xl px-4 py-3 text-left transition ${
                    active
                      ? "bg-[var(--brand)] text-white shadow-[0_10px_20px_rgba(16,40,69,0.18)]"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <div className="text-sm font-semibold">{label}</div>
                  <div className={`mt-1 text-xs ${active ? "text-white/70" : "text-slate-500"}`}>{badge}</div>
                </button>
              );
            })}
          </div>
        </section>

        {tab === "overview" && (
          <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <article className="panel rounded-[30px] p-6 md:p-7">
              <div className="border-b border-slate-200 pb-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">핵심 분석</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">개요 요약</h2>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {cards.map(([key, title]) => (
                  <article key={key} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_10px_26px_rgba(15,23,42,0.05)]">
                    <h3 className="mb-4 text-[17px] font-semibold text-slate-950">{title}</h3>
                    {Array.isArray(result[key]) ? renderList(result[key]) : <p className="text-sm leading-7 text-slate-700">{result[key]}</p>}
                  </article>
                ))}
              </div>
            </article>

            <article className="panel rounded-[30px] p-6 md:p-7">
              <div className="border-b border-slate-200 pb-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">사건 구조 보기</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">사건 구조 요약</h2>
              </div>
              <div className="mt-6 space-y-4">
                {result.structure.map(([title, desc]) => (
                  <div key={title} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                    <div className="text-sm font-semibold text-slate-950">{title}</div>
                    <div className="mt-2 text-sm leading-6 text-slate-700">{desc}</div>
                  </div>
                ))}
              </div>
            </article>
          </section>
        )}

        {tab === "sources" && (
          <section className="panel rounded-[30px] p-6 md:p-7">
            <div className="border-b border-slate-200 pb-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">첨부자료 기반 추출</div>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">문서·영상 추출 결과</h2>
            </div>
            <div className="mt-6 grid gap-4">
              {result.documents.map(([title, desc]) => (
                <div key={title} className="rounded-[22px] border border-slate-200 bg-white p-4">
                  <div className="text-sm font-semibold text-slate-950">{title}</div>
                  <div className="mt-2 text-sm leading-6 text-slate-700">{desc}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "strategy" && (
          <section className="grid gap-6 lg:grid-cols-2">
            <article className="panel rounded-[30px] p-6 md:p-7">
              <div className="border-b border-slate-200 pb-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">AI 사건 브리핑</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">초기 브리핑</h2>
              </div>
              <div className="mt-6 text-sm leading-7 text-slate-700">
                사건 개요와 첨부자료 흐름을 먼저 정리하고, 설명 내용과 실제 진행 경과 차이를 대조하는 방식으로 브리핑을 구성합니다.
              </div>
            </article>

            <article className="panel rounded-[30px] p-6 md:p-7">
              <div className="border-b border-slate-200 pb-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">AI 소송 전략 보고서</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">전략 방향</h2>
              </div>
              <div className="mt-6 text-sm leading-7 text-slate-700">
                설명의무 위반, 자금 집행 위법성, 손해배상 가능성을 병행 검토하는 구조가 적절합니다. 문서별 핵심 문장을 추출한 뒤 시간축 기준으로 재구성하는 접근이 유효합니다.
              </div>
            </article>
          </section>
        )}

        {tab === "report" && (
          <section className="panel rounded-[30px] p-4 md:p-6">
            <div className="rounded-[26px] border border-slate-200 bg-white p-6 md:p-8">
              <div className="border-b border-slate-200 pb-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">상담용 리포트 프리뷰</div>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">AI 분석 리포트 초안</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{result.reportOverview}</p>
              </div>
              <div className="pdf-grid mt-6 rounded-[24px] border border-slate-200 p-4 md:p-8">
                <div className="document-paper mx-auto max-w-4xl rounded-[24px] bg-white px-6 py-8 shadow-[0_22px_50px_rgba(15,23,42,0.08)] md:px-10 md:py-10">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5"><div className="text-xs font-semibold tracking-[0.04em] text-slate-500">1. 사건 개요</div><p className="mt-3 text-sm leading-7 text-slate-700">{result.summary}</p></div>
                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5"><div className="text-xs font-semibold tracking-[0.04em] text-slate-500">2. 핵심 법적 쟁점</div>{renderList(result.issues)}</div>
                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5"><div className="text-xs font-semibold tracking-[0.04em] text-slate-500">3. 참고 분석</div><p className="mt-3 text-sm leading-7 text-slate-700">{result.responsibility}</p></div>
                    <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5"><div className="text-xs font-semibold tracking-[0.04em] text-slate-500">4. 권장 대응</div>{renderList(result.nextSteps)}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
