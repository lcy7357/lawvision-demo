"use client";

import { useState } from "react";
import Link from "next/link";
import { presets, caseData } from "../lib/case-data";
import { classifyUpload, summarizeUpload } from "../lib/upload-utils";

export default function Home() {
  const [category, setCategory] = useState("조합분쟁");
  const [details, setDetails] = useState(presets[0].details);
  const [uploads, setUploads] = useState([]);

  const applyPreset = (preset) => {
    setCategory(preset.category);
    setDetails(preset.details);
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []).map((file) => ({
      name: file.name,
      kind: classifyUpload(file.name),
      summary: summarizeUpload(file.name),
    }));

    setUploads(files);
    window.localStorage.setItem("lawvision-demo-uploads", JSON.stringify(files));
  };

  return (
    <main className="min-h-screen px-4 py-5 text-slate-900 md:px-8 md:py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-7">
        <section className="hero-shell rounded-[30px] border border-white/10 px-5 py-6 text-white md:px-8 lg:px-10">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.16em] text-white/78">LawVision AI</div>
              <div className="mt-1 text-xs text-white/45">첨부자료 기반 법률 사건 분석 서비스</div>
            </div>
            <div className="rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs text-white/72">입력 · 분석 · 대시보드</div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex rounded-full border border-[var(--gold-soft)]/40 bg-white/6 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[var(--gold-soft)]">사건 요약 · 첨부자료 추출 · 전략 정리</div>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">문서와 영상을 넣으면 사건 구조가 먼저 정리됩니다</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/88">입력 화면은 간결하게 두고, 결과는 별도 대시보드에서 보여주는 구조입니다.</p>
            </div>
            <div className="space-y-3">
              {[["지원 분야", "조합분쟁 · 교통사고 · 임대차"], ["입력 자료", "사건 설명 · PDF · 영상 요약"], ["출력 결과", "브리핑 · 전략 보고서 · 리포트 초안"]].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3.5">
                  <div className="text-xs font-semibold tracking-[0.14em] text-white/50">{label}</div>
                  <div className="mt-2 text-sm font-medium text-white/90">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel rounded-[30px] p-6 md:p-7">
            <div className="border-b border-slate-200 pb-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">사건 입력</div>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">초기 분석 요청</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">샘플 사건을 선택한 뒤 대시보드로 이동해 결과 화면을 바로 확인할 수 있습니다.</p>
            </div>
            <div className="mt-6 space-y-6">
              <div>
                <div className="mb-3 text-sm font-semibold text-slate-900">샘플 사건 선택</div>
                <div className="flex flex-wrap gap-3">
                  {presets.map((preset) => {
                    const selected = category === preset.category && details === preset.details;
                    return (
                      <button key={preset.label} type="button" onClick={() => applyPreset(preset)} className={`rounded-2xl border px-4 py-3 text-sm font-medium ${selected ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]" : "border-slate-200 bg-white text-slate-700"}`}>
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                <p className="microcopy mt-3">예시 사건을 선택하면 입력 예시를 바로 확인할 수 있습니다.</p>
              </div>
              <label className="block">
                <span className="mb-2.5 block text-sm font-semibold text-slate-900">사건 분야 선택</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none">
                  {Object.keys(caseData).map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-2.5 block text-sm font-semibold text-slate-900">사건 내용 입력</span>
                <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={10} className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 outline-none" />
                <p className="microcopy mt-3">상황을 구체적으로 작성할수록 분석 결과가 더 정확해집니다.</p>
              </label>
                            <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-4">
                <div className="mb-3 text-sm font-semibold text-slate-900">첨부자료 업로드</div>
                <label className="flex cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-medium text-slate-700 transition hover:border-slate-400">
                  <input type="file" multiple className="hidden" onChange={handleFileChange} />
                  PDF, 영상, 소견서 파일 선택
                </label>
                <p className="microcopy mt-3">파일을 넣으면 종류를 자동으로 구분해 대시보드 첨부자료 분석에 반영합니다.</p>
                {uploads.length > 0 ? (
                  <div className="mt-4 space-y-2">
                    {uploads.map((file) => (
                      <div key={file.name} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                        <div className="text-sm font-medium text-slate-900">{file.name}</div>
                        <div className="microcopy mt-1">{file.kind}</div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div><Link href="/dashboard" className="inline-flex w-full items-center justify-center rounded-2xl bg-[var(--brand)] px-6 py-3.5 text-base font-semibold text-white shadow-[0_14px_28px_rgba(16,40,69,0.22)]">
                대시보드 보기
              </Link>
              <p className="microcopy -mt-2">입력한 사건을 기준으로 핵심 쟁점과 대응 방향을 정리합니다.</p>
            </div>
          </div>

          <div className="panel rounded-[30px] p-6 md:p-7">
            <div className="border-b border-slate-200 pb-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">결과 구조</div>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">대시보드에 표시되는 정보</h2>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[["사건 헤더", "사건명, 유형, 상태, 피해 규모 요약"], ["AI 핵심 분석", "쟁점, 책임 주체, 대응 방향 카드"], ["첨부자료 기반 추출", "PDF·영상별 추출 결과 목록"], ["사건 구조 보기", "노드맵 대신 계층형 구조 요약"]].map(([title, desc]) => (
                <div key={title} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <div className="text-sm font-semibold text-slate-950">{title}</div>
                  <div className="mt-2 text-sm leading-6 text-slate-700">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}




