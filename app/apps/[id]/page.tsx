import { apps } from "@/lib/apps";
import AppDetailClient from "./AppDetailClient";

// Cloudflare 정적 export(output: 'export')에서 /apps/[id] 경로를 미리 렌더하기 위해 필요.
// Vercel 빌드에서도 동일하게 프리렌더만 하고, 알 수 없는 id는 기존처럼 클라이언트에서 처리한다.
export function generateStaticParams() {
  return apps.map((app) => ({ id: app.id }));
}

export default function AppDetailPage() {
  return <AppDetailClient />;
}
