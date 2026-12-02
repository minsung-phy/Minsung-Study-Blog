# Minsung’s Study Blog

Minsung의 공부 블로그입니다. 공부하며 배운 것을 기록합니다.

## 로컬에서 보기

이 디렉터리에서 아래 명령을 실행한 뒤 <http://localhost:8000>에 접속합니다.

```sh
python3 -m http.server 8000
```

## 구조

```
index.html                         홈
assets/site.css                    공통 디자인 (밝은/어두운 테마)
assets/site.js                     왼쪽 메뉴, 오른쪽 목차, 경로 표시, 이전/다음 글, 다크 모드
wasm-model-checking/
  index.html                       Wasm 모델 체킹 벤치마크
  raft/index.html                  Raft
  raft/basics/index.html, ch1–5    Raft 기본 개념 (CH1–CH5)
  raft/willemt-raft/index.html     willemt/raft와 Maude 연결
  raft/willemt-raft/willemt-log.html   willemt-log.c 읽기
```

## 글 추가하기

1. 기존 글 하나(예: `wasm-model-checking/raft/basics/ch1.html`)를 복사해 새 위치에 둡니다.
2. `<html>`의 `data-root`를 사이트 맨 위까지의 상대 경로로(`../` 개수), `data-page`를 새 id로 바꿉니다.
   `site.css`, `site.js` 경로도 같은 깊이로 맞춥니다.
3. `<header class="page-head">`의 제목과 설명, `<article class="prose">` 안의 본문을 바꿉니다.
   본문의 `h2`, `h3`가 오른쪽 목차가 됩니다.
4. `assets/site.js` 맨 위 `TREE`에 `{ id, title, href, status }` 한 줄을 넣습니다.
   메뉴, 경로 표시, 상위 페이지의 카드, 이전/다음 글이 자동으로 갱신됩니다.
   `status`는 `"done"`(정리 완료) 또는 `"wip"`(작성 중)입니다.

본문에서 쓸 수 있는 상자:

```html
<div class="callout key"><span class="callout-title">핵심</span><p>…</p></div>   <!-- note / key / warn -->
<ol class="steps"><li><strong>단계 제목</strong>설명</li></ol>
```

## GitHub Pages

빌드 과정이 필요 없습니다. Pages에서 배포할 브랜치의 루트(`/ (root)`)를 소스로 선택하면 됩니다.
사이트 내부 링크는 모두 상대 경로라서 프로젝트 하위 경로에서도 동작합니다.
