# Toolnest: 국내와 국외 수익형 웹툴 포털

순수 HTML, CSS, JavaScript로 만든 정적 웹사이트입니다. 서버, 빌드 과정, 외부 유료 API 없이
GitHub Pages, Cloudflare Pages, Netlify 등에 폴더째 올리면 바로 동작합니다.

## 폴더 구조

```
web_tools_site/
  index.html               한국어 메인 허브 (도구 카드 9종, 검색과 카테고리 필터)
  en/index.html            영어 글로벌 허브 (도구 카드 7종)
  about.html               한국어 사이트 소개
  privacy.html             한국어 개인정보처리방침 (AdSense, 쿠키, 로컬 저장소 안내)
  contact.html             한국어 문의 페이지
  en/about.html            About (English)
  en/privacy.html          Privacy Policy (English)
  en/contact.html          Contact (English)
  sitemap.xml              전체 24개 페이지 사이트맵
  robots.txt               크롤링 허용과 사이트맵 위치
  404.html                 GitHub Pages용 404 페이지
  assets/
    css/style.css          공통 스타일 (라이트/다크 테마, 반응형, 광고 슬롯, 타이머)
    js/common.js           테마 전환, 모바일 메뉴, 허브 검색/필터, 날짜/숫자 유틸
    fonts/                 Pretendard 서브셋 WOFF2 3종 (Regular, SemiBold, Bold, SIL OFL)
    favicon.svg
  ko/                      한국어 도구 9종
    char-counter.html      글자수 세기 & 바이트 계산기
    dday.html              디데이 & 날짜 차이 계산기
    salary.html            연봉 실수령액 계산기
    severance.html         퇴직금 계산기
    loan.html              대출 이자 계산기 (원리금균등, 원금균등, 만기일시 비교)
    age.html               만 나이, 띠와 별자리 계산기
    percent.html           퍼센트, 할인율, 증감률 계산기 (6종)
    bmi.html               BMI & 기초대사량(BMR) 계산기
    area.html              평수, 면적 변환 계산기
  en/                      영어 도구 7종
    word-counter.html      Word, Character & Reading Time Counter
    compound-interest.html Compound Interest & Investment Calculator
    percent-calc.html      Percentage, Discount & Margin Calculator
    date-calc.html         Date Difference & Age Calculator
    bmi-tdee.html          BMI & Daily Calorie (TDEE) Calculator
    pomodoro.html          Pomodoro Focus Timer & Study Tracker
    mortgage.html          Loan & Mortgage Payment Calculator
```

## 배포 방법

### GitHub Pages

1. `web_tools_site/` 폴더 내용을 저장소 루트(또는 `docs/` 폴더)에 올립니다.
2. 저장소 Settings → Pages에서 Branch와 폴더를 선택합니다.
3. 모든 링크가 상대 경로라서 하위 경로(`https://아이디.github.io/저장소명/`)에서도 그대로 동작합니다.
4. `sitemap.xml`과 `robots.txt`의 절대 주소는 배포 도메인 `https://bannieyd-star.github.io/toolnest`로 설정되어 있습니다. 커스텀 도메인을 붙이면 그 주소로 일괄 교체하세요.

### Cloudflare Pages

1. 저장소를 연결하고 Build command는 비워 두고, Output directory를 `web_tools_site`(또는 루트)로 지정합니다.
2. 커스텀 도메인을 연결하면 `sitemap.xml`, `robots.txt`, 각 페이지 `<link rel="canonical">`의 도메인을 실제 주소로 교체합니다.

## 배포 전에 바꿔야 할 자리표시자

| 항목 | 현재 값 | 바꿀 곳 |
| --- | --- | --- |
| 사이트 도메인 | `https://bannieyd-star.github.io/toolnest` (적용 완료) | 모든 HTML의 canonical, og:url, JSON-LD, `sitemap.xml`, `robots.txt` |
| 문의 이메일 | `bannie.yd@gmail.com` | `contact.html`, `privacy.html`, `en/contact.html`, `en/privacy.html` |
| 애드센스 게시자 ID | `ca-pub-1960206630159453` (적용 완료) | 모든 HTML `<head>`의 AdSense 스크립트와 `ads.txt` |
| 사이트 이름 | Toolnest | 원하면 전역 검색 바꾸기 |

도메인 일괄 치환 예시:

```bash
grep -rl "bannieyd-star.github.io/toolnest" web_tools_site | xargs sed -i 's#https://bannieyd-star.github.io/toolnest#https://새도메인#g'
```

## Google AdSense 코드 넣는 방법

1. 모든 HTML `<head>`에 실제 게시자 ID로 활성화된 아래 스크립트가 들어 있습니다.

```html
<meta name="google-adsense-account" content="ca-pub-1960206630159453">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1960206630159453" crossorigin="anonymous"></script>
```

2. 사이트 루트의 `ads.txt`에 `google.com, pub-1960206630159453, DIRECT, f08c47fec0942fa0` 줄이 들어 있습니다.
3. 광고를 넣을 자리에는 아래 형태의 슬롯이 결과 영역 상단과 하단, 허브 하단에 있습니다.

```html
<div class="ad-slot">
  <div class="ad-slot-inner">
    Advertisement
    <span class="ad-slot-sub">광고 영역 (애드센스 코드 삽입 자리)</span>
    <!-- AdSense Slot -->
  </div>
</div>
```

4. `<!-- AdSense Slot -->` 자리에 `<ins class="adsbygoogle" ...>` 코드를 넣고, 슬롯 안의 안내 문구
   (`Advertisement`, `.ad-slot-sub`)는 지운 뒤 필요한 최소 높이만 남깁니다. 또는 `.ad-slot` 자체를
   AdSense `<ins>` 태그로 바꿔도 됩니다.

## 검증

```bash
cd web_tools_site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

프로젝트 상위 `scratch/web_tools_tests/` 폴더에 자동 검증 스크립트가 있습니다.

- `check_static.py`: 금지 문자, 메타 태그, 광고 슬롯, 본문 1,000자 이상, 내부 링크, 사이트맵 검사
- `test_site.py`: Playwright로 27개 페이지 로드, 18개 도구 계산 로직, 검색과 필터, 테마, 모바일 레이아웃을
  346개 항목으로 검증 (로컬 서버 자동 기동)
- `test_new_tools.py`: 블로그 금지어 검사기, 키워드 밀도 체크기, AdSense ID 반영, ads.txt를 141개 항목으로 검증
- `shot_site.py`와 `compose_preview.py`: 데스크톱과 모바일 스크린샷 촬영, `downloads/web_tools_preview.png` 합성

## 참고

- 계산 결과는 모두 참고용이며 각 페이지에 면책 안내가 붙어 있습니다. 세금, 4대보험, 퇴직금, 대출,
  건강 관련 기준은 매년 바뀔 수 있으니 정기적으로 확인해 주세요.
- 연봉 실수령액 계산기는 2025년 공개 요율(국민연금 4.5%, 건강보험 3.545%, 장기요양 12.95%,
  고용보험 0.9%, 2025년 귀속 소득세 누진세율)을 사용합니다.
- 모든 도구는 브라우저에서만 계산하며 입력값을 서버로 보내지 않습니다. 테마, 디데이 목록,
  포모도로 기록만 로컬 저장소에 저장됩니다.
