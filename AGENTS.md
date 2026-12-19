# 에이전트 안내

경기장 좌석에서 보이는 시야를 단순 모델로 보여 주는 웹 앱이다. 코드를 고치려면 먼저 [CLAUDE.md](CLAUDE.md)의 작업 규칙을 읽고 따른다. Claude가 아닌 에이전트에도 같은 규칙을 적용한다. 좌표계, 데이터 형식, 판정 규칙은 [docs/design.md](docs/design.md)에 있다.

## 좌석을 조회할 때

브라우저 없이 조회할 수 있다. `npm ci`가 먼저 필요하다.

```bash
node scripts/seat.mjs list
node scripts/seat.mjs list chase-center
node scripts/seat.mjs oval-A-1-6 oval-E-1-6 --json
```

- 좌석 ID는 `경기장-구역-열-번호`다. 구역 이름은 모델에서 붙인 것이라 실제 입장권의 구역과 다르다. 사용자가 입장권의 구역을 말하면 모델의 구역으로 바꿔 짐작하지 말고 차이를 알린다.
- 없는 좌석은 오류와 종료 코드 1로 알린다. 가까운 좌석으로 바꿔 답하지 않는다.
- 사람이 화면으로 확인하게 하려면 앱 주소 뒤에 결과의 `address`를 붙인다. 예: `http://localhost:5173/?stadium=oval&seat=oval-A-1-6`. `time`(day, evening, night)과 `weather`(clear, cloudy, rain, fog)도 붙일 수 있다.
- 브라우저에서는 좌석을 열면 `role="status"` 요소에 판정이, ‘결과 복사’에 같은 내용의 글이 나온다.

## 결과를 전할 때

- 판정과 함께 추정이라는 점과 `limits`의 한계를 전한다.
- `clear`(방해 없음)는 모델에 넣은 장애물이 세 지점을 가리지 않는다는 뜻이다. 시야가 완전히 트였다고 말하지 않는다.
- `no-obstacles`(판정할 장애물 없음)는 모델에 장애물이 없어 알 수 없다는 뜻이다. 방해가 없다고 바꿔 말하지 않는다.
- 실제 경기장 값의 근거를 물으면 `stadium.research` 문서에서 확인, 계산, 추정 구분과 출처를 찾아 답한다.
- 실제 경기장은 현재 모델에서 모든 좌석의 판정이 같다. 판정만으로 어느 좌석이 낫다고 말하지 않는다.
- 가격, 판매 여부, 좌석 추천 점수는 이 저장소에 없다.

## 고친 뒤 확인할 것

| 명령 | 확인하는 것 |
| --- | --- |
| `npm test` | 좌표, 판정, 조명, 주소, 조회 명령 |
| `npm run build` | 타입 검사와 빌드 |
| `npm run dev` | 브라우저에서 화면 확인 |

## 경기장을 추가하는 순서

1. 공개 자료를 조사해 `docs/venues/<경기장 ID>.md`에 값마다 출처와 확인·계산·추정 구분을 적는다. 쓸 수 없는 자료는 CLAUDE.md의 3번 규칙에 있다.
2. `tests/<경기장>.test.ts`에서 `tests/describeVenue.ts`의 공통 검사를 부르고, 확인한 좌석 수와 허용 오차를 적는다.
3. `src/data/<경기장>.ts`에 `StadiumSpec`을 만든다. `research`에는 1번 문서의 경로를, `note`에는 화면에 보일 한계를 적는다. 크기나 위치의 근거가 없는 장애물은 넣지 않는다.
4. `src/data/localStadium.ts`의 목록에 등록하고 README.md의 경기장 표에 더한다.
5. 위의 확인 명령을 실행하고, 브라우저에서 앞열과 뒷열, 구역 지도를 본다.
