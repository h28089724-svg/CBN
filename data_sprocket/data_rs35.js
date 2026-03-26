/**
 * 표준 체인/스프라켓 통합 데이터베이스 - RS35 시리즈
 * 파일명 규칙: 모델_잇수NT.확장자 (예: RS35_10NT.pdf)
 * 폴더 구조: download/[확장자]/RS35/[파일명]
 */

// 1. 전역 데이터 배열 확인 및 초기화 (index.html에서 공통 사용)
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}

// 2. RS35 규격 데이터 정의
const RS35_DATA = [
    { model: "RS35", nt: 10, od: 35, pitchCircle: 30.84, rootCircle: 25.78, bossDiameter: 20, bossLength: 22, drill: 8 },
    { model: "RS35", nt: 11, od: 38, pitchCircle: 33.81, rootCircle: 28.73, bossDiameter: 20, bossLength: 22, drill: 8 },
    { model: "RS35", nt: 12, od: 41, pitchCircle: 36.80, rootCircle: 31.72, bossDiameter: 27, bossLength: 22, drill: 8 },
    { model: "RS35", nt: 13, od: 44, pitchCircle: 39.80, rootCircle: 34.72, bossDiameter: 27, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 14, od: 47, pitchCircle: 42.81, rootCircle: 37.73, bossDiameter: 32, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 15, od: 51, pitchCircle: 45.81, rootCircle: 40.73, bossDiameter: 34, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 16, od: 54, pitchCircle: 48.82, rootCircle: 43.74, bossDiameter: 37, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 17, od: 57, pitchCircle: 51.84, rootCircle: 46.76, bossDiameter: 40, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 18, od: 60, pitchCircle: 54.85, rootCircle: 49.77, bossDiameter: 43, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 19, od: 63, pitchCircle: 57.87, rootCircle: 52.79, bossDiameter: 46, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 20, od: 66, pitchCircle: 60.89, rootCircle: 55.81, bossDiameter: 49, bossLength: 22, drill: 9.5 }
    
];

// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS35_DATA);