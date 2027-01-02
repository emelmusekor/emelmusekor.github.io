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
  "group": "수업 게임"
}
```

3. main 브랜치에 올리면 몇 분 안에 허브에 보입니다.

로컬에서 볼 때는 폴더에서 `python -m http.server 8000`을 실행하고 `http://localhost:8000`으로 들어갑니다.
