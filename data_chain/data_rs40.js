// 파일 상단에 이 줄을 추가하여 기존 데이터들을 하나의 배열에 넣습니다.
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}
const RS40_DATA = [
    
    // RS40 시리즈
    { model: "RS40", nt: 10, od: 46, pitchCircle: 41.10, rootCircle: 33.16, bossDiameter: 28, bossLength: 25, drill: 10 },
    { model: "RS40", nt: 11, od: 51, pitchCircle: 45.08, rootCircle: 37.14, bossDiameter: 30, bossLength: 25, drill: 9.5 },
    { model: "RS40", nt: 12, od: 55, pitchCircle: 49.07, rootCircle: 41.13, bossDiameter: 34, bossLength: 25, drill: 9.5 },
    { model: "RS40", nt: 13, od: 59, pitchCircle: 53.07, rootCircle: 45.13, bossDiameter: 38, bossLength: 25, drill: 9.5 },
    { model: "RS40", nt: 14, od: 63, pitchCircle: 57.07, rootCircle: 49.13, bossDiameter: 43, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 15, od: 67, pitchCircle: 61.08, rootCircle: 53.14, bossDiameter: 46, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 16, od: 71, pitchCircle: 65.10, rootCircle: 57.16, bossDiameter: 51, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 17, od: 76, pitchCircle: 69.12, rootCircle: 61.18, bossDiameter: 54, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 18, od: 80, pitchCircle: 73.14, rootCircle: 65.20, bossDiameter: 57, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 19, od: 84, pitchCircle: 77.16, rootCircle: 69.22, bossDiameter: 60, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 20, od: 88, pitchCircle: 81.18, rootCircle: 73.24, bossDiameter: 60, bossLength: 30, drill: 9.5 },
    { model: "RS40", nt: 21, od: 92, pitchCircle: 85.21, rootCircle: 77.27, bossDiameter: 60, bossLength: 32, drill: 12.5 }
  
 
   
];

// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS40_DATA);