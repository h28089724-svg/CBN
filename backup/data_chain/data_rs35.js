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
    { model: "RS35", nt: 20, od: 66, pitchCircle: 60.89, rootCircle: 55.81, bossDiameter: 49, bossLength: 22, drill: 9.5 },
    { model: "RS35", nt: 21, od: 69, pitchCircle: 63.91, rootCircle: 58.83, bossDiameter: 48, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 22, od: 72, pitchCircle: 66.93, rootCircle: 61.85, bossDiameter: 50, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 23, od: 75, pitchCircle: 69.95, rootCircle: 64.87, bossDiameter: 52, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 24, od: 78, pitchCircle: 72.97, rootCircle: 67.89, bossDiameter: 54, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 25, od: 81, pitchCircle: 76.00, rootCircle: 70.92, bossDiameter: 56, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 26, od: 84, pitchCircle: 79.02, rootCircle: 73.94, bossDiameter: 58, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 28, od: 90, pitchCircle: 85.07, rootCircle: 79.99, bossDiameter: 62, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 30, od: 96, pitchCircle: 91.12, rootCircle: 86.04, bossDiameter: 66, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 32, od: 102, pitchCircle: 97.17, rootCircle: 92.09, bossDiameter: 70, bossLength: 25, drill: 9.5 },
    { model: "RS35", nt: 34, od: 109, pitchCircle: 103.23, rootCircle: 98.15, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 35, od: 112, pitchCircle: 106.26, rootCircle: 101.18, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 36, od: 115, pitchCircle: 109.29, rootCircle: 104.21, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 38, od: 121, pitchCircle: 115.34, rootCircle: 110.26, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 40, od: 127, pitchCircle: 121.40, rootCircle: 116.32, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 42, od: 133, pitchCircle: 127.46, rootCircle: 122.38, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 45, od: 142, pitchCircle: 136.55, rootCircle: 131.47, bossDiameter: 70, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 48, od: 151, pitchCircle: 145.64, rootCircle: 140.56, bossDiameter: 80, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 50, od: 157, pitchCircle: 151.70, rootCircle: 146.62, bossDiameter: 80, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 54, od: 169, pitchCircle: 163.83, rootCircle: 158.75, bossDiameter: 80, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 60, od: 187, pitchCircle: 182.02, rootCircle: 176.94, bossDiameter: 80, bossLength: 30, drill: 9.5 },
    { model: "RS35", nt: 70, od: 218, pitchCircle: 212.33, rootCircle: 207.25, bossDiameter: 90, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 80, od: 248, pitchCircle: 242.66, rootCircle: 237.58, bossDiameter: 90, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 83, od: 257, pitchCircle: 251.71, rootCircle: 246.63, bossDiameter: 110, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 84, od: 260, pitchCircle: 254.74, rootCircle: 249.66, bossDiameter: 110, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 85, od: 263, pitchCircle: 257.77, rootCircle: 252.69, bossDiameter: 110, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 86, od: 266, pitchCircle: 260.80, rootCircle: 255.72, bossDiameter: 110, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 87, od: 269, pitchCircle: 263.83, rootCircle: 258.75, bossDiameter: 110, bossLength: 40, drill: 9.5 },
    { model: "RS35", nt: 88, od: 272, pitchCircle: 266.86, rootCircle: 261.78, bossDiameter: 110, bossLength: 40, drill: 9.5 }
];

// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS35_DATA);