import { apps } from "@/lib/apps";
import { getCustomTerms } from "@/lib/termsContent";
import TermsClient from "./TermsClient";

// Next.js 라우트 페이지가 실제로 있는 앱(terms 설정 또는 customTerms 보유)만 정적 생성한다.
// savvy·sseukgarim은 termsHref로 public/의 정적 HTML을 서빙하므로 여기서 제외한다.
export function generateStaticParams() {
  return apps
    .filter((app) => app.terms || getCustomTerms(app.id))
    .map((app) => ({ id: app.id }));
}

export default function TermsPage() {
  return <TermsClient />;
}
