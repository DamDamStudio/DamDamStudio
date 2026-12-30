import { apps } from "@/lib/apps";
import { getCustomPrivacy } from "@/lib/privacyContent";
import PrivacyClient from "./PrivacyClient";

// Next.js 라우트 페이지가 실제로 있는 앱(privacy 설정 또는 customPrivacy 보유)만 정적 생성한다.
// savvy·sseukgarim은 privacyHref로 public/의 정적 HTML을 서빙하므로 여기서 제외한다.
export function generateStaticParams() {
  return apps
    .filter((app) => app.privacy || getCustomPrivacy(app.id))
    .map((app) => ({ id: app.id }));
}

export default function PrivacyPage() {
  return <PrivacyClient />;
}
