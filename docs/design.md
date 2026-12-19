# 경기장 모델 설계

## 데이터 계약

아래는 구현할 TypeScript 인터페이스의 기준이다. 모든 길이는 m, 각도는 도 단위다. 원점은 피치 중앙, X는 골대 간 방향, Y는 위, Z는 그와 직각인 옆줄 관중석 방향이다.

```ts
type Vec3 = [number, number, number]

interface Seat {
  id: string
  stadiumId: string
  section: string
  row: number
  seat: number
  position: Vec3 // 착석한 관객의 눈 위치
  yaw: number // 좌석이 등진 방향의 Y축 회전각(라디안)
  lookAt: Vec3
  fov: number // 수직 시야각
}

interface Obstacle {
  id: string
  kind: 'rail' | 'pillar' | 'scoreboard'
  center: Vec3
  size: Vec3 // 축에 정렬된 박스의 전체 폭, 높이, 깊이
}

/** 첫 열의 눈 위치가 지나는 평면 곡선이다. */
type PlanSpec =
  | { kind: 'ellipse'; radiusX: number; radiusZ: number }
  | { kind: 'roundedRect'; halfX: number; halfZ: number; cornerRadius: number }
  | { kind: 'chamferedRect'; halfX: number; halfZ: number; chamfer: number } // 45°로 자른 팔각형

/** 모든 열의 좌석 수가 같거나, 간격을 지키며 열 길이에 맞춰 늘어난다. */
type SeatingSpec =
  | { kind: 'fixed'; seatsPerRow: number }
  | { kind: 'pitch'; pitch: number }

/** 같은 단면을 쓰는 관중석 한 덩어리다. 층이나 한쪽 스탠드를 나타낸다. */
interface TierSpec {
  id: string
  plan: PlanSpec
  // 바퀴 단위 구간이다. 0은 +Z, 0.25는 +X, 0.5는 -Z, 0.75는 -X 변의 가운데다.
  arc: { from: number; to: number }
  sections: string[] // from에서 to로 가는 순서의 구역 이름. 경기장 안에서 겹치지 않는다.
  sectionFill: number // 구역 폭에서 좌석이 차지하는 비율. 나머지는 통로다.
  seating: SeatingSpec // 한 구역, 한 열의 좌석 수를 정한다.
  rows: number
  rowDepth: number
  baseHeight: number // 첫 열 바닥 높이
  rise: number
  eyeHeight: number
  underside: 'ground' | 'slab' // 지면까지 채우거나 떠 있는 판으로 만든다.
}

/** 실내는 코트와 관중석을 나눠 천장에서 비춘다. 시간과 날씨의 영향을 받지 않는다. */
interface IndoorLighting {
  seatingLux: number // 관중석 구역의 평균 수평조도
  grid: { length: number; width: number; height: number } // 조명을 다는 천장 그리드의 X, Z 폭과 높이
}

/** 경기용 조명이다. 여러 등기구를 대표 광원 1~4개로 묶는다. */
interface MatchLighting {
  indoor: IndoorLighting | null // 실외는 null
  horizontalLux: number // 경기면 평균 수평조도
  fixtureCount: number | null // 등기구 수. 추정일 수 있으며 미상이면 null
  lights: Array<{ position: Vec3; weight: number }> // weight는 상대 출력
  note: string // 조명 값의 근거를 화면에 알리는 문장
}

/** 전광판 박스의 네 옆면에 붙는 화면이다. 표시 전용이며 시야 판정에는 쓰지 않는다. */
interface ScreenSpec {
  obstacleId: string
  side: { width: number; height: number } // ±Z를 향하는 두 면
  end: { width: number; height: number } // ±X를 향하는 두 면
}

interface StadiumSpec {
  id: string
  name: string
  note: string // 모델의 근거와 한계를 화면에 알리는 문장
  research: string | null // 값의 근거를 적은 조사 문서의 저장소 경로. 가상 경기장은 null
  sport: 'football' | 'basketball'
  field: { length: number; width: number }
  goalLabels: { plusX: string; minusX: string } // 실제 방위에 맞춘 골대 이름
  northTurn: number // 북쪽의 turn. 해의 방향을 정한다.
  lighting: MatchLighting
  tiers: TierSpec[]
  defaultFov: number
  screens?: ScreenSpec
  obstacles: Obstacle[]
}

interface StadiumSource {
  list(): Array<{ id: string; name: string }>
  load(id: string): Promise<{ spec: StadiumSpec; seats: Seat[] }>
}

interface SeatPhotoSource {
  list(seatId: string): Promise<Array<{ url: string; caption: string }>>
}
```

로컬 공급자는 시드를 읽고 좌석을 생성한다. 향후 API도 동일한 반환 형식을 사용한다. 사진은 인터페이스만 두고 좌석 ID로 연결한다.

## 평면 곡선과 층

- 관중석은 `TierSpec`의 목록이다. 층마다, 또는 좌우 구조가 다르면 스탠드마다 하나씩 둔다.
- 위치는 바퀴 단위 `turn`으로 나타낸다. 0은 +Z, 0.25는 +X, 0.5는 -Z, 0.75는 -X 변의 가운데다. `arc`가 한 바퀴보다 짧으면 양 끝이 막힌 스탠드가 된다.
- 타원은 각도를 균등하게 나누고, 둥근 사각형과 팔각형은 첫 열 둘레의 길이를 균등하게 나눈다. 뒷열은 첫 열을 바깥으로 평행하게 옮긴 곡선이다.
- `seating`이 `fixed`이면 모든 열의 좌석 수가 같다. 구역 수 N, 구역 번호 i(0부터), 열당 좌석 수 M, 좌석 s(1부터)에 대해 turn = from + (to − from) × (i + 0.5 + sectionFill × (s − (M+1)/2) / M) / N 이다.
- `seating`이 `pitch`이면 그 열의 구역 길이 × sectionFill 안에 간격을 지키며 들어가는 만큼 좌석을 놓는다. 뒷열이 길어지면 좌석도 늘어난다.
- `underside`가 `ground`면 지면까지 채우고, `slab`이면 아래층 위에 떠 있는 판으로 만든다.
- 농구의 골대 타겟은 림 중심이다. 높이는 3.048, 엔드라인에서 1.6002 안쪽이다.

## 실제 경기장 모델

공개 자료의 수치와 추정치로 만든 단순 모델이다. 값의 출처와 확인·계산·추정 구분은 `docs/venues/`에 경기장별로 기록한다. 예매처 좌석배치도, 좌석 사진, 비공개 도면은 쓰지 않는다. 화면의 `note`로 근사 모델임을 알린다. 모든 모델은 `tests/describeVenue.ts`의 공통 검사를 통과해야 한다.

## 가상 경기장 시드와 좌표 생성

- 경기장 ID는 `oval`, 피치는 105 × 68, 기본 FOV는 60°다.
- 첫 열 반지름은 X 80, Z 54다. A부터 P까지 16구역, 각 8열, 열당 11석으로 총 1,408석이다. 열 깊이 0.85, 첫 바닥 높이 1, 열 단차 0.4, 눈높이 1.2를 사용한다.
- 기둥 `P1`의 중심은 [0, 3, 50], 크기는 [0.6, 6, 0.6]이다. 난간 상단 바 `R1`의 중심은 [0, 2.1, 52], 크기는 [16, 0.08, 0.08]이다.
- 구역 인덱스 i는 0부터, 열 r과 좌석 s는 1부터 시작한다. 구역 수 N, 열당 좌석 수 M에 대해 θ = 2π × (i + 0.9 × (s − (M+1)/2) / M) / N 이다. 구역 사이에는 통로를 남긴다.
- d = (r−1) × rowDepth, 위치는 [(radiusX+d)sinθ, baseHeight+(r−1)rise+eyeHeight, (radiusZ+d)cosθ]다. 좌석 메시는 눈보다 낮게 배치한다.
- ID는 `stadiumId-section-row-seat` 형식이다. 예를 들어 `oval-A-1-6`의 눈 위치는 [0, 2.2, 54]다. 기본 lookAt은 [0, 0, 0]이다.

## 선택과 카메라

조감에서는 피치와 전체 스탠드가 화면에 들어오도록 카메라를 맞춘다. 회전과 확대를 허용한다. 캔버스 기준 포인터 좌표를 정규화하고 좌석 InstancedMesh의 instanceId를 좌석 ID로 변환한다. 드래그가 끝날 때 클릭으로 처리하지 않는다. 관중석, 난간, 기둥, 골대 뒤의 좌석은 고르지 않지만, 조감에서 비쳐 보이는 전광판 뒤의 좌석은 고를 수 있다. 구역·열·번호 폼의 ‘시야 보기’도 같은 선택 함수를 호출한다.

폼의 ‘지도에서 구역 고르기’는 위에서 본 구역 지도를 연다. 도형은 `src/domain/sectionMap.ts`가 좌석과 같은 평면 곡선으로 만들고 UI는 그리기만 한다. 오른쪽이 +X, 아래쪽이 +Z라 조감과 방향이 같다. 층이 겹쳐 보이는 곳은 위층을 위에 그린다. 구역을 누르면 폼의 구역이 바뀌고, 그 구역에 없는 열이나 번호는 가장 가까운 값으로 조정된다. 보고 있는 좌석은 ‘시야 보기’를 누를 때까지 그대로다. 예매처의 배치도는 쓰지 않으며 판매 여부를 나타내지 않는다.

선택 시 조감 카메라 위치와 컨트롤 타겟을 저장하고 OrbitControls를 끈다. 카메라를 position에 놓고 lookAt을 적용한다. 중앙과 양 골대 사이에서 시선을 바꿀 수 있다. 축구는 골대 중앙 [±length/2, 1.22, 0], 농구는 림 중심 [±(length/2 − 1.6002), 3.048, 0]을 본다. FOV는 35~90°로 조절하고 투영 행렬을 갱신한다. 전체 보기로 복귀하면 조감의 카메라와 컨트롤을 복원한다.

## 주소와 공유

화면 상태를 주소에 담아 같은 좌석을 다시 열 수 있게 한다. 주소는 `?stadium=oval&seat=oval-A-1-6&time=night&weather=rain` 형식이다.

- `seat`은 좌석 ID 그대로다. `stadium`이 없으면 좌석 ID의 앞부분으로 경기장을 찾는다. `time`은 day·evening·night, `weather`는 clear·cloudy·rain·fog이며 기본값은 생략한다.
- 경기장이나 좌석이 바뀌면 방문 기록을 남기고, 시간과 날씨만 바뀌면 지금 기록을 고친다.
- 없는 좌석이나 경기장은 비슷한 것으로 바꾸지 않고 찾지 못했다고 알린다.
- 시선, 시야각, 전광판 구도, 무작위인 선수 배치는 담지 않는다. 판정은 이 값들과 상관없다.
- ‘결과 복사’는 `SeatReport`를 글로 바꿔 판정, 거리, 한계, 조사 문서, 주소를 함께 클립보드에 넣는다. 외부로 보내지 않는다.

`scripts/seat.mjs`는 같은 데이터와 `inspectSeat`로 브라우저 없이 보고서를 만든다. 앱의 TypeScript를 그대로 쓰려고 Vite로 불러오며 포트는 열지 않는다.

## 선수 모형

좌석에서 거리와 크기를 가늠하기 위한 표시 전용 모형이다. 키 1.80, 폭 0.50, 깊이 0.30은 가정값이며 실제 인물이나 구단을 나타내지 않는다. 축구는 팀당 11명, 농구는 팀당 5명을 1m 격자에서 겹치지 않게 무작위로 뽑는다. 배치는 `StadiumSpec`의 `sport`와 `field`, 정수 시드로 정해지고 데이터 계약에는 저장하지 않는다. 시드는 장면을 만들 때 한 번 뽑으므로 좌석, 시선, 시야각을 바꿔도 배치가 유지되고 경기장을 다시 열면 바뀐다. 시야 판정의 장애물과 좌석 선택의 가림 대상에는 넣지 않는다.

## 경기 시간과 날씨

같은 좌석을 다른 조건에서 비교하기 위한 표시다. 시간은 낮·저녁·밤, 날씨는 맑음·흐림·비·안개이고 기본은 낮·맑음이다. 밝기와 해의 고도는 모두 화면 비교용 가정값이다.

| 시간 | 해의 방향 | 해 | 하늘 | 경기 조명 출력 |
|---|---|---|---|---|
| 낮 | 남쪽 50° | 2 | 2 | 0% |
| 저녁 | 서쪽 10° | 0.6 | 0.8 | 50% |
| 밤 | 없음 | 0 | 0.25 | 100% |

- 해의 방향은 `northTurn`으로 정한다. 흐림·비·안개는 해의 세기에 0.35·0.2·0.15를 곱한다.
- 경기 조명은 `lighting`의 대표 광원을 쓴다. 경기면을 5 × 5로 나눈 칸의 중심에서 weight × 높이 ÷ 거리³을 광원별로 더하고, 그 평균을 K라 한다. 광원의 세기는 horizontalLux × weight ÷ K × 출력 × (2 ÷ 1500)이다. 경기 조명만 보면 경기장끼리의 조도 비는 평균 조도의 비와 같고, 1500 lux가 세기 2다. 화면의 밝기에는 하늘빛과 재질도 더해지므로 같은 비가 되지는 않는다.
- 실내 경기장은 `lighting.indoor`가 있으며 시간과 날씨에 상관없이 두 구역으로 비춘다. 코트 구역은 대표 광원을 천장 그리드에 달아 위 식으로 계산한다. 관중석 구역은 천장 전체에 퍼진 빛으로 보고, 해 없이 하늘의 세기를 seatingLux × (2 ÷ 1500)으로 둔다. 이 빛은 코트에도 닿는다. 천장의 등 배열은 빛을 내지 않는 표시이며, 조감에서는 코트를 가리지 않게 숨긴다.
- 경기 조명은 거리 제곱에 반비례하는 SpotLight다. 경기면 네 모서리까지 온전히 비추고 그 바깥은 어두워진다. 광원 자리에는 표시용 구를 둔다. 그림자는 계산하지 않아 지붕이나 관중석이 해를 막지 않는다.
- 흐림·비·안개는 배경을 회색으로 35·50·65% 섞는다. 비와 안개는 배경색 안개의 밀도 d를 0.004, 0.01로 둔다. 시선 방향으로 잰 깊이 r에서 남는 대비는 exp(−(d × r)²)이며, 화면 중앙의 100m에서 비는 약 85%, 안개는 약 37%다. 화면 가장자리는 같은 거리라도 깊이가 짧아 조금 더 또렷하다. 실제 기상 가시거리를 재현한 값이 아니다.
- 안개는 좌석 시점에서만 켠다. 조감은 멀리서 보므로 켜면 좌석을 고를 수 없다.
- 비는 경기면 위에만 내린다. 시스템에서 움직임 줄이기를 켜면 멈춘 빗줄기를 보여 준다.
- 시간과 날씨는 시야 판정과 좌석 선택에 영향을 주지 않는다.

## 전광판 화면

`screens`가 있는 경기장은 해당 장애물 박스의 네 옆면 중앙에 선수 모형의 정지 이미지를 띄운다. 표시 전용이며 판정과 좌석 선택의 가림 대상에 넣지 않는다. 화면은 좌석 시점에서만 보이고, 전광판이 비치는 조감에서는 숨긴다. 이미지는 장면을 만들 때 별도 장면에서 패널 비율 두 가지와 구도 두 가지, 네 장을 한 번만 찍고, WebGL 컨텍스트가 복구되면 다시 찍는다. 재질은 조명과 안개의 영향을 받지 않는다.

구도는 둘 다 가정이다.

| 구도 | 화면에 담는 부위 | 화면 높이에서 차지하는 비율 |
|---|---|---|
| 전신 | 발끝부터 정수리까지 1.8 | 80%, 위아래 여백 10%씩 |
| 근접 | 높이 0.8에서 자른 상반신 1.0 | 90%, 위 여백 10% |

좌석의 기준 면은 화면 중심에서 눈으로 가는 방향과 바깥 법선이 가장 가까운 면이다. 보이는 각도는 눈에서 그 부위의 아래 끝과 정수리로 가는 두 벡터 a, b에 대해 atan2(|a × b|, a · b)이며, 비스듬히 올려다볼 때 줄어드는 크기까지 반영한다. 비교 대상은 코트 중앙 [0, 0, 0]에 선 1.8 선수의 같은 부위다. 무작위로 선 선수의 위치와 현재 시선, FOV는 이 값에 영향을 주지 않는다. 계산은 `src/domain/scoreboard.ts`가 맡고 UI는 결과만 표시한다.

## 시야 검사

좌석 선택 시 눈 위치에서 세 타겟까지 각각 정규화된 방향으로 Raycaster를 쏜다. near는 0.001, far는 타겟 거리에서 0.001을 뺀 값이다. 장면의 월드 행렬을 먼저 갱신하고 장애물 메시만 검사한다. 각 타겟의 첫 교차 장애물 ID를 기록한다.

결과는 `SeatReport` 하나로 만들고 화면, 상태 알림, 복사하는 글, 명령줄이 함께 쓴다.

| 판정 | 조건 |
|---|---|
| `blocked` 일부 시야 방해 | 한 곳이라도 가린다. 가려진 타겟과 장애물명을 표시한다. |
| `clear` 방해 없음 | 검사한 장애물이 있고 모두 열려 있다. 검사한 장애물 수를 표시한다. |
| `no-obstacles` 판정할 장애물 없음 | 모델에 장애물이 없다. 가리는 것이 없다는 뜻이 아니다. |

판정을 전하는 문장에는 언제나 추정임을 함께 적는다. 현재 시선과 FOV는 판정에 영향을 주지 않는다. 선수, 관중, 실제 시설물의 가시성은 보장하지 않는다.
