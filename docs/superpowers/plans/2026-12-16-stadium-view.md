# Open Stadium View 작업 큐

위에서 아래로 진행한다. 앞선 티켓이 다음 티켓의 선행 조건이다. 한 번에 한 줄만 처리하고 검증 성공 시 [x]로 표시한다. 파일 경로는 루트 기준이다. 버그 수정은 해당 티켓 범위에서만 한다. [설계](../../design.md)의 관련 절만 읽는다.

## 중단 메모

T01 시작 전 Claude Code 인증 단계에서 중단됐다. 앱 파일 변경 없음. Node와 npm 실행 확인. claude auth status에서 loggedIn이 false였다. 로그인 후 프로젝트 루트에서 node scripts/next.mjs --run으로 T01을 재시도한다. 성공하면 이 메모를 지운다.

## 실행 환경

- [ ] T01 루트 package.json을 만들고 npm으로 react react-dom three를 설치한다. 개발 의존성은 vite @vitejs/plugin-react typescript @types/react @types/react-dom @types/three vitest다. package-lock.json 생성과 npm ls --depth=0 성공을 확인한다.
- [ ] T02 tsconfig.json에 strict와 React JSX를 설정하고 vite.config.ts에 React 플러그인을 등록한다. package.json에 dev=vite, test=vitest run, build=tsc --noEmit && vite build를 등록한다. npm run과 npx vite --version으로 확인한다.
- [ ] T03 index.html, src/main.tsx, src/App.tsx로 제목만 있는 페이지를 만든다. npm run build 성공과 npm run dev에서 제목 표시를 확인한다.

## 좌석 데이터

- [ ] T04 src/domain/types.ts에 설계의 데이터 계약을 그대로 내보낸다. npx tsc --noEmit 성공을 확인한다.
- [ ] T05 src/data/oval.ts에 StadiumSpec 타입의 oval 시드를 정의한다. tests/oval.test.ts에서 필드 크기, 구역 수, P1과 R1 중심 및 크기를 고정값과 비교하고 npm test -- tests/oval.test.ts로 검증한다.
- [ ] T06 tests/seats.test.ts에 총 1408개와 ID 유일성 테스트를 먼저 추가한다. src/domain/generateSeats.ts에서 generateSeats(spec)으로 모든 Seat 필드를 설계 공식대로 생성한다. npm test -- tests/seats.test.ts 통과를 확인한다.
- [ ] T07 tests/seats.test.ts에서 oval-A-1-6 위치 [0,2.2,54], 다음 열 높이 차 0.4, 2열짜리 시드에서 352석과 첫 열 ID 보존을 검사한다. 근사 비교를 쓰고 npm test -- tests/seats.test.ts를 통과시킨다.
- [ ] T08 src/data/localStadium.ts에 StadiumSource를 구현한다. tests/source.test.ts에서 oval 로드 시 1408석 반환과 미등록 ID 거부를 npm test -- tests/source.test.ts로 확인한다.

## 조감과 클릭

- [ ] T09 src/scene/viewer.ts에 렌더러, 조감 카메라, 조명, 생성과 해제를 구현하고 src/App.tsx에 마운트한다. 개발 모드에서 캔버스가 한 개만 남는지 확인한다.
- [ ] T10 viewer.ts에 OrbitControls와 컨테이너 리사이즈 처리를 붙인다. 해제 시 관찰자와 컨트롤을 정리한다. npm run build와 창 크기 변경 시 캔버스 크기 갱신을 확인한다.
- [ ] T11 src/App.tsx에서 로컬 공급자를 호출하고 src/scene/createStadium.ts에서 필드 크기에 맞는 피치와 중앙선을 그린다. 조감에서 피치 전체가 보이고 회전·확대되는지 확인한다.
- [ ] T12 src/scene/createStadium.ts에 양쪽 골대와 중앙 원을 추가한다. 골대 중심 X가 ±52.5이고 중앙 원이 원점에 있는지 확인한다.
- [ ] T13 src/scene/seats.ts에서 좌석별 눈 아래에 InstancedMesh를 배치하고 instanceId 순서로 ID 배열을 반환한다. createStadium.ts에 연결하고 메시 수 1408과 첫 ID oval-A-1-1을 확인한다.
- [ ] T14 src/scene/pickSeat.ts에 캔버스 기준 포인터 정규화와 좌석 레이캐스트를 구현한다. viewer.ts에서 App.tsx로 ID를 전달해 화면에 표시한다. 확대 후 서로 다른 두 좌석 클릭 시 ID가 달라지는지 확인한다.
- [ ] T15 viewer.ts에서 드래그와 클릭을 구분한다. 회전 드래그와 빈 공간 클릭 시 선택 ID가 유지되고 정상 클릭은 동작하는지 확인한다.

## 첫 번째 시연 지점

- [ ] T16 src/scene/camera.ts에 좌석 진입 함수를 만들고 viewer.ts에 연결한다. 조감 위치와 타겟을 저장하고 컨트롤을 끈 뒤 선택한 눈 위치에서 중앙을 보게 한다. 클릭 시 카메라 위치와 Seat.position이 일치하는지 확인한다.
- [ ] T17 src/ui/SeatPanel.tsx에 구역·열·번호와 전체 보기 버튼을 만든다. App.tsx와 camera.ts를 연결해 조감 위치, 타겟, FOV와 컨트롤을 복원한다. 회전 후 진입과 복귀를 두 번 확인한다.
- [ ] T18 src/ui/SeatPicker.tsx에 구역·열·번호 선택과 시야 보기 버튼을 추가한다. App.tsx에서 클릭과 동일한 선택 함수를 사용한다. A-1-6에서 E-1-6으로 직접 이동 후 최초 조감으로 복귀하는지 확인한다.

## 시야 방해 판정

- [ ] T19 src/scene/obstacles.ts에서 시드의 박스를 메시로 만들고 ID를 기록한다. createStadium.ts에 붙여 검사에 재사용할 배열을 노출한다. A-1-6에서 P1과 R1이 보이는지 확인한다.
- [ ] T20 src/domain/targets.ts에 중앙과 양 골대 타겟을 정의한다. tests/targets.test.ts에서 중앙 [0,0,0]과 양 골대 [±52.5,1.22,0]을 npm test -- tests/targets.test.ts로 확인한다.
- [ ] T21 tests/visibility.test.ts에 선분 앞쪽의 두 박스 중 가까운 것만 반환하고 타겟 뒤 박스만 있으면 null인 테스트를 먼저 쓴다. src/scene/visibility.ts에 단일 타겟 Raycaster 검사를 구현하고 npm test -- tests/visibility.test.ts를 통과시킨다.
- [ ] T22 tests/visibility.test.ts에 아래 표의 세 좌석을 먼저 추가한다. visibility.ts에 세 타겟별 첫 장애물 ID를 반환하는 함수를 추가한다. 실제 시드 메시를 사용해 npm test -- tests/visibility.test.ts로 검증한다.
- [ ] T23 viewer.ts에서 선택 시 장면의 장애물로 검사한다. App.tsx와 SeatPanel.tsx에 판정, 가려진 타겟, 장애물명, 세 지점 기준 추정 문구를 표시한다. 아래 표 순서대로 전환해 이전 메모가 남지 않는지 확인한다.

| 좌석 | 중앙 첫 교차 | 양 골대 | 표시 |
|---|---|---|---|
| oval-A-1-6 | R1 난간 | 모두 열림 | 일부 시야 방해 |
| oval-A-8-6 | P1 기둥 | 모두 열림 | 일부 시야 방해 |
| oval-E-1-6 | 없음 | 모두 열림 | 방해 없음 |

## 시야 조절과 관중석

- [ ] T24 SeatPanel.tsx와 camera.ts를 연결해 중앙·양 골대 시선 버튼을 제공한다. 세 방향에서 위치와 판정은 고정되고 시선만 바뀌는지 확인한다.
- [ ] T25 SeatPanel.tsx와 camera.ts에 수직 FOV 35~90° 슬라이더와 투영 갱신을 추가한다. 최초 60°, 양 끝에서 판정 유지, 복귀 시 조감 FOV 복원을 확인한다.
- [ ] T26 src/scene/stands.ts에서 열별 바닥 높이에 맞춰 계단식 관중석을 만들고 createStadium.ts에 연결한다. 앞열과 뒷열에서 바닥이 좌석이나 눈을 덮지 않는지 확인한다.
- [ ] T27 viewer.ts에서 렌더 루프, 이벤트, 메시 geometry와 material 해제를 점검하고 누락을 보완한다. 개발 모드 재마운트와 창 크기 변경 후 캔버스 한 개, 클릭 위치 일치, 콘솔 오류 없음을 확인한다.

## 최종 검증

- [ ] T28 npm ci && npm test && npm run build를 실행하고 테스트 수와 빌드 결과를 이 줄 끝에 기록한다.
- [ ] T29 npm run dev에서 클릭 → 1인칭 → 판정 → 복귀를 세 번 수행한다. 폼으로 표의 세 좌석과 FOV 양 끝을 확인하고 사용한 브라우저와 결과를 이 줄 끝에 기록한다.
- [ ] T30 README.md의 준비 단계 안내를 실제 설치·실행법, 세 좌석 재현법, 판정 한계로 교체한다. 명령을 package.json과 대조하고 문서 링크를 확인한다.
