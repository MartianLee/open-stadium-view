# 가상 축구장 설계

## 데이터 계약

아래는 구현할 TypeScript 인터페이스의 기준이다. 모든 길이는 m, 각도는 도 단위다. 원점은 피치 중앙, X는 골대 간 방향, Y는 위, Z는 관중석 A 방향이다.

```ts
type Vec3 = [number, number, number]
interface Seat {
  id: string
  stadiumId: string
  section: string
  row: number
  seat: number
  position: Vec3 // 착석한 관객의 눈 위치
  lookAt: Vec3
  fov: number // 수직 시야각
}
interface Obstacle {
  id: string
  kind: 'rail' | 'pillar'
  center: Vec3
  size: Vec3 // 축에 정렬된 박스의 전체 폭, 높이, 깊이
}
interface StadiumSpec {
  id: string
  field: { length: number, width: number }
  stands: {
    radiusX: number, radiusZ: number, sections: number,
    rows: number, seatsPerRow: number, rowDepth: number,
    baseHeight: number, rise: number, eyeHeight: number
  }
  defaultFov: number
  obstacles: Obstacle[]
}
interface StadiumSource {
  load(id: string): Promise<{ spec: StadiumSpec, seats: Seat[] }>
}
interface SeatPhotoSource {
  list(seatId: string): Promise<Array<{ url: string, caption: string }>>
}
```

로컬 공급자는 시드를 읽고 좌석을 생성한다. 향후 API도 동일한 반환 형식을 사용한다. 사진은 인터페이스만 두고 좌석 ID로 연결한다.

## 첫 시드와 좌표 생성

- 경기장 ID는 `oval`, 피치는 105 × 68, 기본 FOV는 60°다.
- 첫 열 반지름은 X 80, Z 54다. A부터 P까지 16구역, 각 8열, 열당 11석으로 총 1,408석이다. 열 깊이 0.85, 첫 바닥 높이 1, 열 단차 0.4, 눈높이 1.2를 사용한다.
- 기둥 `P1`의 중심은 [0, 3, 50], 크기는 [0.6, 6, 0.6]이다. 난간 상단 바 `R1`의 중심은 [0, 2.1, 52], 크기는 [16, 0.08, 0.08]이다.
- 구역 인덱스 i는 0부터, 열 r과 좌석 s는 1부터 시작한다. 구역 수 N, 열당 좌석 수 M에 대해 θ = 2π × (i + 0.9 × (s − (M+1)/2) / M) / N 이다. 구역 사이에는 통로를 남긴다.
- d = (r−1) × rowDepth, 위치는 [(radiusX+d)sinθ, baseHeight+(r−1)rise+eyeHeight, (radiusZ+d)cosθ]다. 좌석 메시는 눈보다 낮게 배치한다.
- ID는 `stadiumId-section-row-seat` 형식이다. 예를 들어 `oval-A-1-6`의 눈 위치는 [0, 2.2, 54]다. 기본 lookAt은 [0, 0, 0]이다.

## 선택과 카메라

조감에서는 피치와 전체 스탠드가 화면에 들어오도록 카메라를 맞춘다. 회전과 확대를 허용한다. 캔버스 기준 포인터 좌표를 정규화하고 좌석 InstancedMesh의 instanceId를 좌석 ID로 변환한다. 드래그가 끝날 때 클릭으로 처리하지 않는다. 구역·열·번호 폼의 ‘시야 보기’도 같은 선택 함수를 호출한다.

선택 시 조감 카메라 위치와 컨트롤 타겟을 저장하고 OrbitControls를 끈다. 카메라를 position에 놓고 lookAt을 적용한다. 중앙과 양 골대 중앙 [±length/2, 1.22, 0] 사이에서 시선을 바꿀 수 있다. FOV는 35~90°로 조절하고 투영 행렬을 갱신한다. 전체 보기로 복귀하면 조감의 카메라와 컨트롤을 복원한다.

## 시야 검사

좌석 선택 시 눈 위치에서 세 타겟까지 각각 정규화된 방향으로 Raycaster를 쏜다. near는 0.001, far는 타겟 거리에서 0.001을 뺀 값이다. 장면의 월드 행렬을 먼저 갱신하고 장애물 메시만 검사한다. 각 타겟의 첫 교차 장애물 ID를 기록한다.

한 곳이라도 가리면 ‘일부 시야 방해’와 가려진 타겟 및 장애물명을, 모두 열려 있으면 ‘방해 없음’을 표시한다. 세 지점을 기준으로 한 추정임을 화면에 알린다. 현재 시선과 FOV는 판정에 영향을 주지 않는다. 관중과 실제 시설물의 가시성은 보장하지 않는다.
