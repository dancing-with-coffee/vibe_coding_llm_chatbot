# 🚀 AI 스터디 멘토 챗봇

프로그래밍 입문자를 위한 웹 기반 AI 스터디 멘토 챗봇입니다. OpenAI API를 활용해 사용자가 학습 중 막히는 질문을 실시간으로 해결하고, 맞춤 학습 플랜과 리마인더를 제공합니다.

## ✨ 주요 기능

- **맞춤 학습 플랜 생성**: 온보딩 설문 기반 개인화된 학습 계획
- **실시간 Q&A 챗**: OpenAI GPT 모델을 활용한 지능형 답변
- **학습 대시보드**: 진도율, 오늘의 학습 주제 등 학습 현황 표시
- **사용자 프로필 관리**: 학습 수준, 목표, 선호 언어 등 개인 정보 관리

## 🛠️ 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-3.5-turbo
- **Deployment**: Vercel (권장)

## 🚀 빠른 시작

### 1. 환경 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 OpenAI API 키를 설정하세요:

```bash
# .env.local
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_APP_NAME="AI 스터디 멘토"
NEXT_PUBLIC_APP_VERSION="1.0.0"
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

## 📱 사용 방법

### 온보딩 과정
1. 이름, 프로그래밍 경험, 선호 언어 등 기본 정보 입력
2. 학습 목표 및 일일 학습 시간 설정
3. 현재 수준 선택 (초급자/중급자)
4. 맞춤형 학습 플랜 생성 완료

### AI 멘토와 대화
- 프로그래밍 관련 질문 자유롭게 질문
- 제안 질문 버튼으로 빠른 시작
- 실시간 AI 답변 및 코드 예제 제공

### 학습 현황 확인
- 대시보드에서 학습 진도율 확인
- 오늘의 학습 주제 및 소요 시간 확인
- 학습 목표 및 진행 상황 파악

## 🔧 프로젝트 구조

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # OpenAI API 엔드포인트
│   ├── globals.css               # 전역 스타일
│   ├── layout.tsx                # 루트 레이아웃
│   └── page.tsx                  # 메인 페이지
├── components/
│   ├── ChatInterface.tsx         # 챗 인터페이스
│   ├── Dashboard.tsx             # 학습 대시보드
│   └── OnboardingForm.tsx       # 온보딩 폼
```

## 🌟 MVP 기능

- [x] 맞춤 학습 플랜 생성 (온보딩 설문 기반)
- [x] 실시간 Q&A 챗 인터페이스 (OpenAI GPT-3.5)
- [x] 학습 대시보드 (진도율, 오늘의 학습)
- [x] 사용자 프로필 관리
- [x] 반응형 디자인

## 🚧 로드맵 기능

- [ ] 퀴즈/테스트 자동 출제 및 채점
- [ ] 학습 진도 세부 리포트 및 약점 분석
- [ ] 음성 입력/TTS 지원
- [ ] 스터디 그룹 매칭
- [ ] 이메일/브라우저 알림 리마인더

## 📊 성공 지표

- 질문 응답 만족도 ≥ 4/5
- 1주 평균 재방문율 ≥ 40%
- 플랜 완료율(주간) ≥ 30%

## 💰 비용 관리

- OpenAI 토큰 사용량 월 $100 이하 유지
- 메시지 길이 제한 및 캐싱으로 비용 최적화

## 🚀 배포

### Vercel 배포 (권장)

1. [Vercel](https://vercel.com)에 GitHub 계정으로 로그인
2. 프로젝트 저장소 연결
3. 환경 변수 설정 (`OPENAI_API_KEY`)
4. 자동 배포 완료

### 수동 배포

```bash
npm run build
npm start
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 지원

프로젝트에 대한 질문이나 제안사항이 있으시면 이슈를 생성해주세요.

---

**AI 스터디 멘토** - 프로그래밍 학습의 새로운 경험을 시작하세요! 🎯
