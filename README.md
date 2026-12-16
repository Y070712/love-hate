# LOVE HATE — HANRORO Digital Single 웹사이트

정적 사이트(HTML/CSS/JS)입니다. 빌드 과정 없이 GitHub Pages에 그대로 올리면 됩니다.

## 파일 구성
```
index.html   화면 구조, 모든 문구, 가사 입력란
style.css    디자인(색·위치·크기), PC/모바일 반응형
script.js    화면 전환(#/주소), 가사 그리기, 모바일 메뉴
assets/images/
  home-portrait.jpg        HOME 사진
  hero-gameover.jpg        GAME OVER ? 배경 사진
  hero-1111.jpg            1111 배경 사진
  gameover-hero-game.png   GAME OVER ? 화면의 'GAME' 글자 그래픽
  gameover-hero-over.png   GAME OVER ? 화면의 'OVER ?' 글자 그래픽
  gameover-stacked.png     가사 화면의 GAME OVER ? 글자 그래픽
  logo-text.png / logo-symbol.png   로고
```

## 화면 주소
| 화면 | 주소 |
|---|---|
| HOME | `#/` |
| GAME OVER ? | `#/game-over` |
| GAME OVER ? 가사 | `#/game-over/lyrics` |
| 1111 | `#/1111` |
| 1111 가사 | `#/1111/lyrics` |

## 수정 방법
- **문구**: `index.html`에서 바로 고치면 됩니다. 빨간 형광펜은 `<mark>…</mark>`로 감싸면 됩니다.
- **가사**: `index.html` 맨 아래 `<script type="text/plain" id="lyrics-…">` 안에 붙여 넣으세요.
  한 줄 = 가사 한 줄 / 빈 줄 = 연 구분 / `---` = 다음 칸(PC에서 4칸).
- **색상**: `style.css` 맨 위 `:root` 변수.
- **사진 교체**: 같은 파일명으로 덮어쓰면 됩니다 (16:9, 가로 2400px 권장).

## 사진에 대해
현재 사진은 디자인 시안 이미지에서 글자를 지우고 잘라낸 것이라, 글자가 있던 자리(특히 1111의 큰 숫자, GAME OVER ? 글자 뒤)는 원본보다 흐릿합니다.
글자 그래픽이 그 위를 덮기 때문에 눈에 잘 띄지는 않지만, 원본 사진(글자 없는 16:9 사진 3장)이 있으면 교체를 권장합니다.
