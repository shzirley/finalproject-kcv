import { getGradeData, type GradeData } from "../utils/gradeData";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8787").replace(/\/$/, "");

interface CreateScanResponse {
  id: string;
}

interface ScanJobResponse {
  domain: string;
  status: "queued" | "running" | "completed" | "failed";
  result?: {
    grade: "A" | "B" | "C" | "F";
    score: number;
    riskLevel: string;
    indicators?: Array<{
      name: string;
      status: "pass" | "warn" | "fail";
      note?: string;
    }>;
    recommendations?: Array<{
      priority: "high" | "medium" | "low";
      title: string;
      owasp: string;
    }>;
  };
}

function normalizeDomain(input: string) {
  const withoutProtocol = input.replace(/^https?:\/\//i, "");
  return withoutProtocol.replace(/\/.*$/, "").toLowerCase();
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function mapRiskColor(risk: string) {
  if (/low/i.test(risk)) return "#4ADE80";
  if (/medium/i.test(risk)) return "#FACC15";
  if (/high/i.test(risk)) return "#F87171";
  return "#888884";
}

function mapPriority(priority: "high" | "medium" | "low") {
  if (priority === "high") return "kritis";
  if (priority === "medium") return "sedang";
  return "rendah";
}

function toGradeData(job: ScanJobResponse): GradeData {
  const fallback = getGradeData(job.domain);
  const result = job.result;
  if (!result) return fallback;

  const headersPassed = `${(result.indicators || []).filter((i) => i.status === "pass").length} / ${
    result.indicators?.length || 10
  }`;

  return {
    ...fallback,
    grade: result.grade,
    score: result.score,
    headersPassed,
    riskLevel: result.riskLevel,
    riskColor: mapRiskColor(result.riskLevel),
    indicators:
      result.indicators?.map((indicator) => ({
        name: indicator.name,
        description: indicator.note || "Hasil evaluasi sementara dari backend.",
        status: indicator.status,
        statusText:
          indicator.status === "pass" ? "Ada & aktif" : indicator.status === "warn" ? "Perlu perbaikan" : "Tidak ada",
      })) || fallback.indicators,
    recommendations:
      result.recommendations?.map((rec) => ({
        priority: mapPriority(rec.priority),
        title: rec.title,
        owasp: rec.owasp,
        explanation: "Rekomendasi awal dari pipeline backend. Detail akan diperbarui saat model final terpasang.",
      })) || fallback.recommendations,
  };
}

export async function runScanWithFallback(rawDomain: string): Promise<GradeData> {
  const domain = normalizeDomain(rawDomain);

  try {
    const createRes = await fetch(`${API_BASE_URL}/api/v1/scans`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain }),
    });

    if (!createRes.ok) {
      throw new Error(`Create scan failed with status ${createRes.status}`);
    }

    const createData = (await createRes.json()) as CreateScanResponse;
    const timeoutMs = 30000;
    const startedAt = Date.now();

    while (Date.now() - startedAt < timeoutMs) {
      await sleep(1500);
      const statusRes = await fetch(`${API_BASE_URL}/api/v1/scans/${createData.id}`);
      if (!statusRes.ok) {
        throw new Error(`Scan status failed with status ${statusRes.status}`);
      }

      const job = (await statusRes.json()) as ScanJobResponse;

      if (job.status === "completed") {
        return toGradeData(job);
      }

      if (job.status === "failed") {
        throw new Error("Scan job failed");
      }
    }

    throw new Error("Scan timed out");
  } catch {
    return getGradeData(domain);
  }
}

