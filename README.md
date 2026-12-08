# CSN-VaR 하방위험 감시 모형 연구 (GitHub Pages)

**한양대학교 경영대학 Business Informatics Lab (2026-2학기 연구 프로젝트)**  
- **연구 주제**: 보수형 기관 다자산 포트폴리오의 하방위험 감시를 위한 보수수축 Net VaR (CSN-VaR) 모형 연구  
- **지도교수**: 강창모 교수 (재무금융)  
- **연구진**: 김도현 · 남서연 · 엄수민 · 하이담  
- **분석 데이터**: Yahoo Finance 미국 13주 단기국채(`^IRX`) 및 주요 채권·주식 ETF 5종(`SHY`, `IEF`, `LQD`, `SPY`, `EFA`) 일별 총수익률 (2002.08.01 ~ 2026.11.30, 24.3년 6,122영업일, 85/15 보수형 다자산 배분)

---

## 폴더 구성

```text
github_homepage/
├── .nojekyll                         # GitHub Pages 정적 파일 서빙 설정
├── index.html                        # 메인 홈페이지 (6개 카테고리 탭 전환 구조)
├── README.md                         # 저장소 소개 및 배포 안내
├── assets/
│   ├── css/style.css                 # 스타일시트
│   ├── js/main.js                    # 탭 전환, 주차 필터, 결과 뷰 전환, PDF 미리보기, 도표 확대
│   └── figures/                      # 공개 ETF 데이터 기반 고해상도(300 DPI) 도표 6종
│       ├── fig1_public_mechanism_and_timeline.png
│       ├── fig2_public_roc_and_oos_forest.png
│       ├── fig3_public_oos_2003_2014_trajectory.png
│       ├── fig4_public_omega_and_parsimony.png
│       ├── fig5_public_trial_diagnosis.png
│       └── fig6_public_prepeak_and_expected_return.png
└── files/
    ├── CSN_VaR_Public_ETF_Paper.pdf  # 최종 학술논문 PDF (20쪽)
    └── CSN_VaR_Public_ETF_Paper.docx # 최종 학술논문 Word 원본 (OMML 수식 포함)
```

---

## GitHub Pages 배포 방법

1. 새 GitHub 저장소(예: `csn-var-project`)를 생성합니다.
2. 이 `github_homepage` 폴더 안의 파일들을 저장소 루트(`main` 브랜치)에 푸시합니다.
   ```bash
   cd github_homepage
   git init
   git add .
   git commit -m "Initial commit: CSN-VaR project archive"
   git branch -M main
   git remote add origin https://github.com/<계정명>/<저장소명>.git
   git push -u origin main
   ```
3. GitHub 저장소의 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch` (`main` / `/ (root)`)로 지정하면 약 1분 뒤 홈페이지가 배포됩니다.
