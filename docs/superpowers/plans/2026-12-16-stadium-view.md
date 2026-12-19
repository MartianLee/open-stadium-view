# Open Stadium View 작업 큐

위에서 아래로 진행한다. 앞선 티켓이 다음 티켓의 선행 조건이다. 한 번에 한 줄만 처리하고 검증 성공 시 [x]로 표시한다. 파일 경로는 루트 기준이다. 버그 수정은 해당 티켓 범위에서만 한다. [설계](../../design.md)의 관련 절만 읽는다.

## 중단 메모

없음.

## 실행 환경

- [x] T01 루트 package.json을 만들고 npm으로 react react-dom three를 설치한다. 개발 의존성은 vite @vitejs/plugin-react typescript @types/react @types/react-dom @types/three vitest다. package-lock.json 생성과 npm ls --depth=0 성공을 확인한다.
- [x] T02 tsconfig.json에 strict와 React JSX를 설정하고 vite.config.ts에 React 플러그인을 등록한다. package.json에 dev=vite, test=vitest run, build=tsc --noEmit && vite build를 등록한다. npm run과 npx vite --version으로 확인한다.
- [x] T03 index.html, src/main.tsx, src/App.tsx로 제목만 있는 페이지를 만든다. npm run build 성공과 npm run dev에서 제목 표시를 확인한다.

## 좌석 데이터

- [x] T04 src/domain/types.ts에 설계의 데이터 계약을 그대로 내보낸다. npx tsc --noEmit 성공을 확인한다.
- [x] T05 src/data/oval.ts에 StadiumSpec 타입의 oval 시드를 정의한다. tests/oval.test.ts에서 필드 크기, 구역 수, P1과 R1 중심 및 크기를 고정값과 비교하고 npm test -- tests/oval.test.ts로 검증한다.
- [x] T06 tests/seats.test.ts에 총 1408개와 ID 유일성 테스트를 먼저 추가한다. src/domain/generateSeats.ts에서 generateSeats(spec)으로 모든 Seat 필드를 설계 공식대로 생성한다. npm test -- tests/seats.test.ts 통과를 확인한다.
- [x] T07 tests/seats.test.ts에서 oval-A-1-6 위치 [0,2.2,54], 다음 열 높이 차 0.4, 2열짜리 시드에서 352석과 첫 열 ID 보존을 검사한다. 근사 비교를 쓰고 npm test -- tests/seats.test.ts를 통과시킨다.
- [x] T08 src/data/localStadium.ts에 StadiumSource를 구현한다. tests/source.test.ts에서 oval 로드 시 1408석 반환과 미등록 ID 거부를 npm test -- tests/source.test.ts로 확인한다.

## 조감과 클릭

- [x] T09 src/scene/viewer.ts에 렌더러, 조감 카메라, 조명, 생성과 해제를 구현하고 src/App.tsx에 마운트한다. 개발 모드에서 캔버스가 한 개만 남는지 확인한다.
- [x] T10 viewer.ts에 OrbitControls와 컨테이너 리사이즈 처리를 붙인다. 해제 시 관찰자와 컨트롤을 정리한다. npm run build와 창 크기 변경 시 캔버스 크기 갱신을 확인한다.
- [x] T11 src/App.tsx에서 로컬 공급자를 호출하고 src/scene/createStadium.ts에서 필드 크기에 맞는 피치와 중앙선을 그린다. 조감에서 피치 전체가 보이고 회전·확대되는지 확인한다.
- [x] T12 src/scene/createStadium.ts에 양쪽 골대와 중앙 원을 추가한다. 골대 중심 X가 ±52.5이고 중앙 원이 원점에 있는지 확인한다.
- [x] T13 src/scene/seats.ts에서 좌석별 눈 아래에 InstancedMesh를 배치하고 instanceId 순서로 ID 배열을 반환한다. createStadium.ts에 연결하고 메시 수 1408과 첫 ID oval-A-1-1을 확인한다.
- [x] T14 src/scene/pickSeat.ts에 캔버스 기준 포인터 정규화와 좌석 레이캐스트를 구현한다. viewer.ts에서 App.tsx로 ID를 전달해 화면에 표시한다. 확대 후 서로 다른 두 좌석 클릭 시 ID가 달라지는지 확인한다.
- [x] T15 viewer.ts에서 드래그와 클릭을 구분한다. 회전 드래그와 빈 공간 클릭 시 선택 ID가 유지되고 정상 클릭은 동작하는지 확인한다.

## 첫 번째 시연 지점

- [x] T16 src/scene/camera.ts에 좌석 진입 함수를 만들고 viewer.ts에 연결한다. 조감 위치와 타겟을 저장하고 컨트롤을 끈 뒤 선택한 눈 위치에서 중앙을 보게 한다. 클릭 시 카메라 위치와 Seat.position이 일치하는지 확인한다.
- [x] T17 src/ui/SeatPanel.tsx에 구역·열·번호와 전체 보기 버튼을 만든다. App.tsx와 camera.ts를 연결해 조감 위치, 타겟, FOV와 컨트롤을 복원한다. 회전 후 진입과 복귀를 두 번 확인한다.
- [x] T18 src/ui/SeatPicker.tsx에 구역·열·번호 선택과 시야 보기 버튼을 추가한다. App.tsx에서 클릭과 동일한 선택 함수를 사용한다. A-1-6에서 E-1-6으로 직접 이동 후 최초 조감으로 복귀하는지 확인한다.

## 시야 방해 판정

- [x] T19 src/scene/obstacles.ts에서 시드의 박스를 메시로 만들고 ID를 기록한다. createStadium.ts에 붙여 검사에 재사용할 배열을 노출한다. A-1-6에서 P1과 R1이 보이는지 확인한다.
- [x] T20 src/domain/targets.ts에 중앙과 양 골대 타겟을 정의한다. tests/targets.test.ts에서 중앙 [0,0,0]과 양 골대 [±52.5,1.22,0]을 npm test -- tests/targets.test.ts로 확인한다.
- [x] T21 tests/visibility.test.ts에 선분 앞쪽의 두 박스 중 가까운 것만 반환하고 타겟 뒤 박스만 있으면 null인 테스트를 먼저 쓴다. src/scene/visibility.ts에 단일 타겟 Raycaster 검사를 구현하고 npm test -- tests/visibility.test.ts를 통과시킨다.
- [x] T22 tests/visibility.test.ts에 아래 표의 세 좌석을 먼저 추가한다. visibility.ts에 세 타겟별 첫 장애물 ID를 반환하는 함수를 추가한다. 실제 시드 메시를 사용해 npm test -- tests/visibility.test.ts로 검증한다.
- [x] T23 viewer.ts에서 선택 시 장면의 장애물로 검사한다. App.tsx와 SeatPanel.tsx에 판정, 가려진 타겟, 장애물명, 세 지점 기준 추정 문구를 표시한다. 아래 표 순서대로 전환해 이전 메모가 남지 않는지 확인한다.

| 좌석 | 중앙 첫 교차 | 양 골대 | 표시 |
|---|---|---|---|
| oval-A-1-6 | R1 난간 | 모두 열림 | 일부 시야 방해 |
| oval-A-8-6 | P1 기둥 | 모두 열림 | 일부 시야 방해 |
| oval-E-1-6 | 없음 | 모두 열림 | 방해 없음 |

## 시야 조절과 관중석

- [x] T24 SeatPanel.tsx와 camera.ts를 연결해 중앙·양 골대 시선 버튼을 제공한다. 세 방향에서 위치와 판정은 고정되고 시선만 바뀌는지 확인한다.
- [x] T25 SeatPanel.tsx와 camera.ts에 수직 FOV 35~90° 슬라이더와 투영 갱신을 추가한다. 최초 60°, 양 끝에서 판정 유지, 복귀 시 조감 FOV 복원을 확인한다.
- [x] T26 src/scene/stands.ts에서 열별 바닥 높이에 맞춰 계단식 관중석을 만들고 createStadium.ts에 연결한다. 앞열과 뒷열에서 바닥이 좌석이나 눈을 덮지 않는지 확인한다.
- [x] T27 viewer.ts에서 렌더 루프, 이벤트, 메시 geometry와 material 해제를 점검하고 누락을 보완한다. 개발 모드 재마운트와 창 크기 변경 후 캔버스 한 개, 클릭 위치 일치, 콘솔 오류 없음을 확인한다.

## 최종 검증

- [x] T28 npm ci && npm test && npm run build를 실행하고 테스트 수와 빌드 결과를 이 줄 끝에 기록한다. 결과(2026-12-18): npm ci 성공, 테스트 파일 8개의 36개 테스트 통과, 빌드 성공(JS 787 kB, 500 kB 초과 경고 있음).
- [x] T29 npm run dev에서 클릭 → 1인칭 → 판정 → 복귀를 세 번 수행한다. 폼으로 표의 세 좌석과 FOV 양 끝을 확인하고 사용한 브라우저와 결과를 이 줄 끝에 기록한다. 결과(2026-12-18): Claude 데스크톱 앱 내장 브라우저(Chrome 156)에서 클릭 왕복 3회, 표의 세 좌석, FOV 35°와 90° 모두 기준과 일치. 콘솔 오류 없음.
- [x] T30 README.md의 준비 단계 안내를 실제 설치·실행법, 세 좌석 재현법, 판정 한계로 교체한다. 명령을 package.json과 대조하고 문서 링크를 확인한다.

## 시야 비교용 선수 모형

- [x] T31 tests/players.test.ts에 다섯 경기장의 인원·경계·간격·골대 회피·동일 시드 재현 검사를 먼저 작성하고 실패를 확인한 뒤 src/domain/players.ts를 만든다. StadiumSpec의 sport와 field를 받아 축구는 팀당 11명, 농구는 팀당 5명을 배치한다. 원점 기준 1m 간격 XZ 격자에서 양 끝선으로부터 축구 0.5m, 농구 2.5m 이상, 양 옆줄로부터 0.5m 이상 떨어진 후보를 정수 시드 기반 난수로 섞어 중복 없이 뽑는다. 발밑 Y는 0, 선수 중심 간 거리는 1m 이상으로 하고, 몸 방향(Y축 회전)도 같은 난수로 정한다. 시드 1과 2의 배치가 다르고 같은 시드로는 동일한지 npm test로 확인한다.
- [x] T32 src/scene/players.ts를 만들고 createStadium.ts에 연결한다. 두 종목 모두 가정값으로 키 1.80m, 전체 폭 0.50m, 깊이 0.30m인 직립 모형을 만든다. 머리는 지름 0.24m 구, 몸통은 0.50×0.76×0.30m 박스, 두 다리는 각각 0.18×0.80×0.22m 박스로 하고 몸통 색은 빨강과 파랑으로 팀을 구분한다. 실제 인물·구단·등번호는 쓰지 않는다. 경기장 장면 생성 시 난수 시드를 한 번 뽑고 좌석 변경·시선 전환·FOV 조절·조감 복귀 시 배치를 유지한다. tests/scene.test.ts에 모형 수·치수·접지 검사를 먼저 추가하고 npm test로 확인한다.
- [x] T33 docs/design.md의 데이터 계약과 시야 검사 절에 선수는 기존 StadiumSpec에서 생성하는 표시 전용 모형이며 저장 데이터·장애물·좌석 선택 대상에 포함하지 않음을 명시한다. tests/scene.test.ts와 tests/visibility.test.ts에 선수가 광선 위에 있어도 세 타겟 판정과 좌석 선택 결과가 같은 검사를 먼저 추가하고 createStadium.ts에서 선수를 obstacleMeshes와 pickOccluders 양쪽에서 제외한다. viewer.ts의 dispose에서 선수의 InstancedMesh, geometry, material이 해제되는지 확인한다. SeatPanel.tsx와 README.md의 판정 한계에 선수 모형의 키 1.8m는 가정이며 판정에 넣지 않는다고 알린다. npm test && npm run build를 실행한다.
- [x] T34 npm run dev에서 가상 타원 경기장·서울월드컵경기장·대구iM뱅크파크·알리안츠 아레나·체이스 센터를 차례로 연다. 각각 조감에서 두 팀 인원과 경계·골대 겹침 없음을 확인하고 앞열과 뒷열에서 같은 선수의 크기와 거리를 비교한다. 좌석 클릭·폼 선택·시선 전환·FOV 35°와 90°·조감 복귀 후 배치와 기존 판정이 유지되고 경기장을 바꿨다가 돌아오면 새로 배치되는지 확인한다. 다섯 경기장을 두 차례 순회해 이전 선수 잔상·중복·콘솔 오류가 없는지 확인하고 브라우저와 결과를 이 줄 끝에 기록한다. 결과(2026-12-18): Claude 데스크톱 앱 내장 브라우저에서 다섯 경기장을 두 차례 순회. 인원(축구 22, 농구 10), 조작 중 배치와 판정 유지, 재진입 시 새 배치, 이전 선수 메시 해제, 캔버스 한 개, 오류 없음. 테스트 141개와 빌드 통과.

## 경기 시간과 날씨에 따른 좌석 시야

- [x] T35 docs/venues/의 네 경기장 문서에 경기용 조명 절을 추가한다. 운영사·설계사·조명 제조사·공공기관의 공개 자료에서 투광등 위치와 경기면 기준 높이, 등기구 수, 평균 수평조도(lux)를 조사하고 출처 URL·적용 시기·확인·계산·추정을 항목별로 기록한다. 알리안츠의 기존 조명 높이 근거를 재검토하고 서울의 지붕 지지 마스트를 조명탑으로 간주하지 않는다. 위치·높이가 미확인이면 기존 지붕 안쪽 또는 실내 트러스 하부 추정치로 대표 광원 좌표를 정하고, 조도는 축구는 FIFA, 농구는 FIBA의 공개 경기 조명 지침에서 해당 종목 국제경기 평균 수평조도 기준을 찾아 출처와 등급을 적어 대체한다. 등기구 수 미확인은 미상으로 남긴다. 네 문서의 채택값·계산식·추정 사유와 출처 링크를 대조한다.
- [x] T36 docs/design.md와 src/domain/types.ts의 StadiumSpec에 lighting을 추가한다. 실내 여부 indoor, 평균 수평조도 horizontalLux, 실제 등기구 수 fixtureCount(미상은 null), 대표 광원 목록 lights(위치 Vec3와 상대 출력 weight), 추정 항목을 알리는 note를 둔다. 해의 방향을 정하도록 북쪽의 turn 값 northTurn도 추가한다(네 실제 경기장은 +X인 0.25, 가상 타원은 -Z인 0.5). tests/source.test.ts에 다섯 경기장의 양수 조도·높이·가중치, 1~4개 광원, 실내 구분 검사를 먼저 추가하고 src/data/의 다섯 시드에 채운다. 실제 경기장은 T35의 설치 구역을 최대 네 묶음으로 나눠 각 중심에 놓고 등기구 수 비율로 가중치를 정하되 분포 미상은 균등하게 둔다. 가상 타원은 [±60, 30, ±40] 네 곳, 균등 출력, 1500 lux로 가정한다. npm test && npm run build로 확인한다.
- [x] T37 tests/environment.test.ts에 시간·날씨 조합, 실내 고정, 방위별 태양 위치, 광원 거리·높이·가중치에 따른 조도 계산 검사를 먼저 작성하고 src/domain/environment.ts와 docs/design.md에 계산 규칙을 추가한다. 낮·저녁·밤과 맑음·흐림·비·안개를 두고 기본은 낮·맑음이다. 태양은 northTurn 기준으로 낮에는 남쪽 고도 50°, 저녁에는 서쪽 고도 10°로 가정하고 밤은 소등하며 태양 세기는 2·0.6·0, 반구광은 2·0.8·0.25, 경기 조명 출력은 0·50·100%로 한다. 경기면을 가로세로 5등분한 25칸 중심에서 각 광원의 weight × 높이 ÷ 거리³을 합한 값의 평균을 K라 두고, 광원별 세기를 horizontalLux × weight ÷ K × 출력 비율 × (2/1500)으로 정한다. 실내는 항상 태양 없이 반구광 0.25와 경기 조명 100%를 쓴다. npm test로 정규화 전 평균 조도와 출력 비율, 가중치 전체를 같은 배수로 바꿔도 결과가 같음을 확인한다.
- [x] T38 src/scene/environment.ts를 만들고 viewer.ts의 고정 배경과 조명을 교체해 setEnvironment로 갱신한다. 배경은 낮 #bfd4e6, 저녁 #d68b70, 밤 #10182c, 실내 #202632로 하고 반구광 1개·태양광 1개·거리 감쇠 지수 2인 SpotLight 최대 4개를 재사용한다. SpotLight는 피치 네 모서리 방향의 평균을 겨냥하고 원뿔은 피치 네 모서리가 반그림자 안쪽에 들어오는 각도로 정해, 조명 바로 아래 관중석이 과하게 밝아지지 않게 한다. 켜진 광원 위치에는 조명을 받지 않는 밝은 표시 메시를 둔다. 그림자와 톤 매핑은 끄고 노출은 1로 고정한다. 맑음·흐림·비·안개 순으로 태양 세기에 1·0.35·0.2·0.15를 곱하고 배경을 회색 #87929c(밤에는 #3a424c) 쪽으로 0·35·50·65% 섞는다. 비와 안개는 배경색 FogExp2의 밀도를 각각 0.004/m와 0.01/m로 두고 나머지와 실내는 제거한다. 조감에서는 좌석을 고를 수 있도록 안개를 끄고 좌석 시점에서만 켠다. 비는 지붕이 없는 피치 위에만 떨어지는 빗줄기를 선분으로 함께 그린다. docs/design.md에 거리별 대비 감소식과 수치가 시각 비교용 가정임을 기록한다. tests/scene.test.ts와 tests/visibility.test.ts에 조건 전환 전후 광원 수·안개 해제·좌석 선택·세 타겟 판정 불변 검사를 먼저 추가한다. dispose에서 환경 광원을 장면에서 제거하고 기존 메시·인스턴스·재질 해제를 유지한다. npm test && npm run build로 확인한다.
- [x] T39 src/App.tsx에 시간과 날씨 상태를 두고 src/ui/EnvironmentPicker.tsx와 src/styles.css로 경기장 선택 아래, 좌석 폼 위에 이름표가 있는 두 선택 상자를 만든다. 조감과 좌석 시점 모두에서 선택할 수 있게 하고 별도 effect에서 기존 viewer의 setEnvironment만 호출한다. 좌석·시선·FOV·조감 전환과 경기장 변경에도 조건을 유지하고 체이스 센터에서는 두 선택을 비활성화해 ‘실내 경기 조명 고정’을 표시하며 실외로 돌아오면 이전 선택을 적용한다. lighting.note를 표시하고 SeatPanel.tsx와 README.md에 ‘방해 없음’은 구조물 기준이며 날씨에 따른 대비 저하와 조명은 판정에서 제외한다고 알린다. npm test && npm run build와 npm run dev에서 조건 변경 시 좌석·시선·FOV·선수 배치가 유지되는지 확인한다.
- [x] T40 npm run dev에서 가상 타원 경기장·서울월드컵경기장·대구iM뱅크파크·알리안츠 아레나·체이스 센터를 두 차례 순회한다. 실외 네 곳은 같은 앞열과 뒷열에서 낮·저녁·밤의 배경과 경기면 밝기, 밤의 조명 방향과 선수 구분, 네 날씨의 원거리 대비 차이를 확인한다. 가상 타원에서는 12개 조합 모두 기존 기준 좌석 세 곳의 판정이 같은지 확인한다. 체이스 센터의 실내 고정과 실외 복귀 시 선택 복원, 클릭·폼 선택·시선 전환·FOV 35°와 90°·조감 복귀를 확인한다. 최대 좌석 수 경기장에서 조건을 20회 바꿔 조작 지연·광원 중복·메시 재생성·메모리의 지속 증가·콘솔 오류가 없는지 확인하고 브라우저와 결과를 이 줄 끝에 기록한다. 결과(2026-12-18): Claude 데스크톱 앱 내장 브라우저 1280×720에서 확인. 다섯 경기장의 앞열과 뒷열 야간 화면, 서울 뒷열의 낮·저녁·밤과 네 날씨를 눈으로 비교했고 나머지 조합은 판정과 동작만 검사했다. 타원의 기준 좌석 세 곳은 12개 조합에서 판정이 같고, 체이스 센터 고정과 실외 복귀 시 선택 복원, 시선·FOV·조감·클릭이 정상이다. 알리안츠에서 20회 전환의 최대 지연 44ms, 프레임 중앙값 8.3ms이며, 800회 전환에서 JS 메모리는 68~113MB를 오르내려 계속 늘지 않았다. 캔버스 한 개, 콘솔 오류 없음.

## 전광판 속 선수 크기

- [x] T41 docs/design.md와 src/domain/types.ts의 StadiumSpec에 선택 항목 screens(붙는 장애물 ID, 측면과 끝면의 폭·높이)를 추가하고 src/data/chaseCenter.ts에 확인된 측면 17.49×10.59m와 끝면 8.34×10.59m를 SB-body에 붙인다. tests/scoreboard.test.ts에 네 면의 중심·법선·치수, 좌석별 기준 면, 화면 속 선수 높이와 시각, 코트 중앙 선수의 시각, 화면이 없는 경기장의 빈 목록 검사를 먼저 작성하고 실패를 확인한 뒤 src/domain/scoreboard.ts를 만든다. 화면은 박스 네 옆면의 중앙에서 0.05m 띄운다. 구도는 둘이며 모두 가정이다. 전신은 키 1.8m가 화면 높이의 80%를 채우고 위아래 여백이 같다. 근접은 엉덩이 높이 0.8m에서 잘린 상반신 1.0m가 화면 아래 끝부터 90%를 채운다. 기준 면은 화면 중심에서 눈으로 가는 방향과 바깥 법선이 가장 가까운 면이다. 시각은 눈에서 보이는 부분의 아래 끝과 정수리로 가는 두 벡터 사이의 각이며 코트 중앙에 선 선수의 같은 부위와 비교한다. 정면 좌석의 값은 손으로 세운 삼각비 식과 대조하고 체이스 센터 모든 층의 첫 열과 끝 열에서 화면 속 정수리와 아래 끝이 전광판 박스에 가리지 않는지 npm test로 확인한다.
- [x] T42 tests/scoreboardScene.test.ts에 화면의 위치·방향·재질, 구도별 카메라 범위, 촬영 횟수, 자원 해제 검사를 먼저 작성하고 src/scene/scoreboard.ts를 만들어 viewer.ts에 연결한다. 별도 장면에 createPlayerFigures로 선수 한 명을 세우고 단색 배경과 촬영용 조명을 둔다. 높이가 맞는 직교 카메라로 패널 비율 두 가지와 구도 두 가지를 조합한 정지 이미지 네 장을 장면 생성 시 한 번만 WebGLRenderTarget에 그리고 이전 렌더 타깃을 되돌린다. 텍스처는 작업 색 공간(선형) 그대로 두고 멀리서 거칠어지지 않게 밉맵을 만든다. PlaneGeometry에 조명·안개·톤 매핑을 받지 않는 MeshBasicMaterial을 쓴다. 화면 그룹은 경기장 그룹 밖에서 scene에 붙여 obstacleMeshes와 pickOccluders에 넣지 않는다. 조감에서는 화면을 숨겨 전광판의 불투명도 0.3을 유지하고 좌석 시점에서만 보인다. 촬영용 선수는 촬영 직후, 화면의 geometry·material과 렌더 타깃은 viewer.ts의 dispose에서 해제한다. 화면을 만든 뒤에도 장애물 메시와 세 타겟 판정이 같은지 npm test로 확인하고 npm run build를 실행한다.
- [x] T43 src/ui/ScoreboardSample.tsx를 만들어 SeatPanel.tsx와 App.tsx에 연결한다. 크기는 viewer.ts가 좌석 눈 위치로 계산해 넘기고 UI는 좌표를 계산하지 않는다. 화면이 있는 경기장에서만 전신·근접 전환 버튼, 전광판 보기 버튼, 화면 속 높이(m), 그 좌석에서의 시각(도), 코트 중앙 선수의 같은 부위 시각과 배수를 표시한다. 구도는 App.tsx가 관리해 좌석을 옮겨도 유지한다. 전광판 보기는 기존 rig.lookAt으로 기준 면 중앙을 보게 하고 세 시선 버튼과 눌림 표시를 함께 맞춘다. 판정 타겟은 늘리지 않는다. 구도 비율, 전광판 높이와 깊이가 가정이고 경기 전체를 넓게 잡은 화면에서는 선수가 더 작다는 것을 화면에 알린다. docs/design.md, docs/venues/chase-center.md 5절, README.md에 확인·계산·추정을 나눠 기록하고 바닥석용 안쪽 화면은 모델에 없음을 적는다. npm test && npm run build를 실행한다.
- [x] T44 npm run dev에서 체이스 센터의 측면·끝면·모서리 첫 열과 상단 끝 열을 클릭과 폼으로 선택한다. 전광판 보기로 기준 면이 중앙에 오고 네 면에서 선수가 늘어남·뒤집힘·깜빡임 없이 보이는지, 전신과 근접 전환이 네 면에 함께 적용되고 좌석을 옮겨도 유지되는지 확인한다. 앞뒤 좌석의 시각 수치와 보이는 크기를 비교하고 중앙·양 림·전광판 전환과 FOV 35°·90° 조절 후에도 수치와 세 타겟 판정이 유지되는지 확인한다. 조감 복귀 시 전광판이 기존처럼 비쳐 보이고 좌석 클릭이 되는지 확인한다. 다른 경기장과 체이스 센터를 두 차례 오가며 화면·버튼·수치의 잔상과 콘솔 오류가 없는지 확인하고 브라우저와 결과를 이 줄 끝에 기록한다. 결과(2026-12-18): Claude 데스크톱 앱 내장 브라우저 1280×720에서 확인. 측면 두 면과 끝면 두 면, 모서리, 코트사이드 첫 열, 상단 끝 열에서 선수가 뒤집히거나 늘어나지 않고 실내 조명에서도 화면이 밝다. 구도는 좌석과 경기장을 바꿔도 유지되고, 시선과 FOV 35°·60°·90° 전환 뒤에도 수치와 판정이 같다. 다섯 경기장을 두 차례 오가며 좌석 클릭이 되고 잔상과 새 콘솔 오류가 없다. 깜빡임은 정지 화면으로만 확인했다. 높이 720에서는 패널을 스크롤해야 전광판 항목이 보인다.

## 실내 조명

- [x] T45 체이스 센터가 어둡다는 사용자 의견에 따라 공개 자료로 조명 방식과 밝기를 다시 조사하고 docs/venues/chase-center.md 4.4절을 고친다. StadiumSpec의 lighting.indoor에 관중석 구역 조도와 천장 그리드를 두고, 코트 구역은 그리드 높이의 대표 광원, 관중석 구역은 천장 전체에서 고르게 내려오는 빛으로 나눈다. 천장에는 빛을 내지 않는 등 배열을 표시하고 조감에서는 숨긴다. tests/source.test.ts, tests/environment.test.ts, tests/scene.test.ts에 구역별 값, 코트 균일도, 배열 범위 검사를 먼저 추가한다. npm test && npm run build와 브라우저로 확인한다. 결과(2026-12-18): Claude 데스크톱 앱 내장 브라우저에서 조감, 하단 첫 열, 하단 뒤, 상단 끝 열을 확인.

## AI 사용 경험

에이전트가 앱의 결과를 정확히 가져다 쓰고, 사람이 그 결과를 같은 화면에서 확인하게 한다. 서버, API 키, 외부 전송, 새 의존성은 쓰지 않는다. 앱 안의 챗봇, MCP 서버, WebMCP, 좌석 점수는 넣지 않는다.

- [x] T46 좌석 하나의 판정을 설명하는 보고서를 만든다. tests/seatReport.test.ts에 기준 좌석 세 곳, 장애물이 없는 서울·대구, 농구 림, 거리 계산, 모든 설명문에 한계가 들어가는지 검사를 먼저 작성한다. src/domain/seatReport.ts에 형식과 설명문을, src/scene/inspectSeat.ts에 기존 장애물 메시와 checkVisibility로 보고서를 만드는 함수를 둔다. 판정은 가림, 방해 없음, 판정할 장애물 없음 셋으로 나눈다. StadiumSpec에 조사 문서 경로 research(가상 경기장은 null)를 추가한다. viewer.ts, App.tsx, SeatPanel.tsx는 이 보고서를 쓰고, 화면과 상태 알림에 검사한 장애물 수와 추정임을 함께 알린다. docs/design.md와 README.md를 고치고 npm test && npm run build로 확인한다.
- [x] T47 좌석 화면을 주소로 열고 공유하게 한다. tests/viewState.test.ts에 왕복 변환, 한글 구역명, 기본값 생략, 좌석 ID만 있는 주소, 잘못된 값 검사를 먼저 작성하고 src/domain/viewState.ts를 만든다. 주소에는 stadium, seat, time, weather를 둔다. App.tsx는 처음 열 때와 뒤로·앞으로 이동할 때 주소를 읽고, 경기장이나 좌석이 바뀌면 방문 기록을 남기며 시간과 날씨만 바뀌면 현재 기록을 고친다. 없는 좌석과 경기장은 다른 것으로 바꾸지 않고 알린다. npm test && npm run build와 브라우저로 확인한다.
- [x] T48 SeatPanel.tsx에 ‘결과 복사’ 버튼을 둔다. 경기장, 좌석, 판정, 거리, 한계, 조사 문서, 좌석 주소를 담은 글을 클립보드에 넣고 결과를 알린다. 클립보드를 쓸 수 없으면 복사할 글을 화면에 보여 준다. 글에는 개인정보나 외부 전송이 없다. npm test && npm run build와 브라우저로 확인한다.
- [ ] T49 scripts/seat.mjs로 브라우저 없이 판정을 조회하게 한다. tests/seatQuery.test.ts에 경기장 목록, 구역 목록, 좌석 여러 개 비교, 없는 ID의 오류 검사를 먼저 작성하고 src/data/seatQuery.ts에 조회를 둔다. 앱과 같은 inspectSeat를 쓰고, 글과 --json 출력, 없는 ID의 종료 코드 1을 지원한다. TypeScript는 설치된 Vite로 불러온다. 명령을 직접 실행해 확인한다.
- [ ] T50 AGENTS.md를 만들어 에이전트가 앱을 조회하는 방법, 결과를 전할 때 지킬 점, 명령, 경기장을 추가하는 순서를 적는다. 작업 규칙은 CLAUDE.md를 가리키고 되풀이하지 않는다. README.md에서 연결하고 적은 명령을 모두 실행해 확인한다.
- [ ] T51 구역을 위에서 본 지도에서 고르게 한다. tests/sectionMap.test.ts에 모든 구역이 한 번씩 나오는지, 좌석이 자기 구역 도형 안에 있는지, 경기 공간과 겹치지 않는지 검사를 먼저 작성하고 src/domain/sectionMap.ts에서 TierSpec의 평면 곡선으로 구역 도형을 만든다. src/ui/SectionMap.tsx는 좌석 폼에서 여는 대화상자에 도형과 이름을 그리고, 누른 구역을 폼에 넣는다. 예매처 좌석배치도의 모양, 번호, 색, 판매 정보는 쓰지 않는다. 키보드로도 고를 수 있게 하고 기존 선택 상자는 그대로 둔다. npm test && npm run build와 브라우저로 확인한다.
- [ ] T52 npm run dev에서 링크로 열기, 새로고침, 뒤로·앞으로, 없는 좌석과 경기장, 결과 복사, 장애물 없는 경기장의 문구, 다섯 경기장의 구역 지도를 확인한다. T40에서 눈으로 보지 못한 실외 네 경기장의 시간과 날씨 12개 조합과, T44에서 정지 화면으로만 본 전광판의 깜빡임도 확인해 이 줄 끝에 기록한다.
