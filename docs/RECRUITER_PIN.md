# Recruiter PIN 설정 가이드 (Vercel Serverless)

`kidariseok.github.io`는 공개 GitHub 저장소이므로, 실제 PIN과 영업비밀 심층 데이터는 저장소에 커밋하지 않고 **Vercel 환경변수**에만 등록합니다.

## 1. 구조
- 프론트엔드(`index.html`): 사용자가 PIN을 입력하면 `POST /api/unlock`으로 검증 요청 (`kidariseok.github.io` 도메인에서는 `https://jinseok-portfolio.vercel.app/api/unlock` 자동 호출).
- 서버 함수(`api/unlock.js`): 환경변수의 PIN과 상수 시간(`timingSafeEqual`)으로 비교한 뒤 일치할 때만 비공개 심층 JSON을 반환.
- 로컬 원본 파일(`private/recruiter-payload.local.json`): `.gitignore` 처리되어 Git에 올라가지 않음.

## 2. Vercel 환경변수 등록 방법 (최초 1회 · 내용 수정 시)

1. 로컬 터미널에서 비공개 JSON을 Base64 한 줄로 변환합니다.
   ```bash
   base64 < private/recruiter-payload.local.json | tr -d '\n' | pbcopy
   ```
2. Vercel 대시보드 → 프로젝트(`jinseok-portfolio`) → **Settings → Environment Variables**에서 아래 2개를 Production/Preview에 추가합니다.
   - `PORTFOLIO_RECRUITER_PINS`: 사용할 PIN (콤마로 여러 개 등록 가능, 예: 회사별 개별 코드 발급 가능)
   - `PORTFOLIO_PRIVATE_PAYLOAD_B64`: 1번에서 복사한 Base64 문자열
3. 저장 후 재배포(Redeploy)하면 즉시 적용됩니다.

## 3. 로컬에서 테스트하기
```bash
PORTFOLIO_RECRUITER_PINS=원하는임시코드 node tools/dev-server.mjs
```
브라우저에서 `http://127.0.0.1:8000/#side`를 열어 PIN 모달 동작을 확인할 수 있습니다.
