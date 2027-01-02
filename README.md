# 개발 허브

수업용 게임, 학습 자료, 교사 연수 자료를 한곳에서 찾는 페이지입니다. 과목과 학년으로 골라 볼 수 있습니다.

- 허브: https://emelmusekor.github.io/
- 학생용 영어 게임 모음: https://emelmusekor.github.io/play/

## 파일

| 파일 | 내용 |
|---|---|
| `sites.json` | 카드 목록 |
| `shots/` | 카드에 들어가는 대표 화면(960×540 webp) |
| `index.html` | 화면, 찾기, 거르기 |
| `training/` | 날짜별 연수 자료 |
| `ai-thinking-model/` | AI교육 2.0 사고력 체계 3D 화면 |

## 카드 더하기

1. 대표 화면을 960×540 webp로 저장해 `shots/<이름>.webp`에 넣습니다.
2. `sites.json`에 항목을 더합니다.

```json
{
  "id": "word-run",
  "title": "낱말 달리기",
  "line": "달리며 맞는 낱말을 고르는 게임",
  "grade": "4·6학년",
  "subject": "영어",
  "type": "game",
  "url": "https://emelmusekor.github.io/word-run/",
  "img": "shots/word-run.webp",
  "group": "영어 게임"
}
```

3. main 브랜치에 올리면 몇 분 안에 허브에 보입니다.

| 항목 | 적는 법 |
|---|---|
| `grade` | `초4`, `4·6학년`, `초5~중`, `초~고`, `고등~성인`, `교사`, `누구나`. 이 글자로 학년 단추에 들어갑니다 |
| `subject` | `영어`, `국어`, `수학`, `과학`, `사회`, `안전`, `코딩/AI`, `기타` |
| `group` | `수업 게임`, `영어 게임`(4·6학년 게임 묶음), `게임`, `교육용 웹앱`, `자료 사이트`, `연수 자료`, `생활` |
| `line` | 두 줄 안에 들어가게 36자까지 |
| `tags` | 화면에는 안 나오고 찾기에만 쓰는 낱말(없어도 됩니다) |
| `more` | 카드에 붙이는 다른 주소. `[["선생님 화면", "https://..."]]` (없어도 됩니다) |
| `featured` | `true`이면 맨 위 대표 자리에 나옵니다. 네 개까지 |

묶음 안의 차례는 `sites.json`에 적힌 차례입니다. 주소에 `?grade=5·6학년&subject=과학`을 붙이면 고른 상태로 열립니다.

로컬에서 볼 때는 폴더에서 `python -m http.server 8000`을 실행하고 `http://localhost:8000`으로 들어갑니다.
