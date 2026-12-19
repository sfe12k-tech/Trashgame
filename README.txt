도트 방치형 수집 게임 - 웹앱(PWA) 설치 안내
==========================================

이 폴더를 통째로 무료 호스팅(GitHub Pages)에 올리면,
지인들이 주소를 열어 "홈 화면에 추가"만 하면 앱처럼 쓸 수 있습니다.
(아이폰·안드로이드 모두, 전체 화면, 인터넷 없이도 실행)


1. GitHub에 올리기 (처음 한 번)
--------------------------------
1) https://github.com 에서 회원가입 후 로그인
2) 오른쪽 위 [+] → [New repository]
   - Repository name: 원하는 영어 이름 (예: dotgame)
   - [Public] 선택 → [Create repository]
3) 만들어진 화면에서 "uploading an existing file" 링크 클릭
4) 이 폴더 안의 파일과 폴더를 전부 끌어다 놓기
   (index.html, manifest.webmanifest, sw.js, fonts 폴더, icons 폴더)
   → 아래 [Commit changes] 클릭
5) 저장소 위쪽 [Settings] → 왼쪽 메뉴 [Pages]
   - Source: [Deploy from a branch]
   - Branch: [main] / [/(root)] → [Save]
6) 1~2분 뒤 같은 화면 위쪽에 주소가 나옵니다.
   예: https://내아이디.github.io/dotgame/
   이 주소를 지인들에게 보내면 됩니다.


2. 지인 폰에 설치하기
--------------------
- 아이폰: 반드시 Safari로 주소 열기 → 아래 공유 버튼(네모에 화살표)
          → [홈 화면에 추가] → [추가]
- 안드로이드: Chrome으로 주소 열기 → 오른쪽 위 메뉴(점 3개)
          → [앱 설치] 또는 [홈 화면에 추가]

* 아이폰은 Safari 탭과 홈 화면 앱의 저장 공간이 따로입니다.
  처음부터 홈 화면에 추가한 앱으로 시작하세요.
* 진행 상황은 각자 기기에만 저장됩니다. 앱을 지우거나 브라우저 데이터를
  지우면 진행이 사라집니다.


3. 업데이트할 때
---------------
1) Claude가 고쳐 준 index.html 받기
2) sw.js 파일 맨 위의 VERSION = 'v1' 숫자를 하나 올리기 (v2, v3 ...)
   (Claude에게 업데이트 파일을 달라고 하면 이것까지 해서 줍니다)
3) GitHub 저장소 → [Add file] → [Upload files] → 바뀐 파일 끌어다 놓기
   → [Commit changes]
4) 1~2분 뒤, 지인들이 인터넷이 연결된 상태로 앱을 다시 열면 새 버전이 적용됩니다.
   (바로 안 바뀌면 앱을 완전히 껐다가 한 번 더 열기)
   진행 상황은 그대로 이어집니다.


폰트: 갈무리(Galmuri) - SIL Open Font License 1.1 (fonts/LICENSE-Galmuri-OFL.md)
