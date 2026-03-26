// 파일 상단에 이 줄을 추가하여 기존 데이터들을 하나의 배열에 넣습니다.
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}
const RS50_DATA = [
  
  // RS50 시리즈
    { model: "RS50", nt: 10, od: 58, pitchCircle: 51.38, rootCircle: 41.22, bossDiameter: 35, bossLength: 30, drill: 9.5 },
    { model: "RS50", nt: 11, od: 64, pitchCircle: 56.35, rootCircle: 46.19, bossDiameter: 37, bossLength: 30, drill: 12.5 },
    { model: "RS50", nt: 12, od: 69, pitchCircle: 61.34, rootCircle: 51.18, bossDiameter: 43, bossLength: 30, drill: 12.5 },
    { model: "RS50", nt: 13, od: 74, pitchCircle: 66.34, rootCircle: 56.18, bossDiameter: 48, bossLength: 35, drill: 12.5 },
    { model: "RS50", nt: 14, od: 79, pitchCircle: 71.34, rootCircle: 61.18, bossDiameter: 53, bossLength: 35, drill: 12.5 },
    { model: "RS50", nt: 15, od: 84, pitchCircle: 76.35, rootCircle: 66.19, bossDiameter: 58, bossLength: 35, drill: 12.5 },
    { model: "RS50", nt: 16, od: 89, pitchCircle: 81.37, rootCircle: 71.21, bossDiameter: 63, bossLength: 40, drill: 12.5 },
    { model: "RS50", nt: 17, od: 94, pitchCircle: 86.39, rootCircle: 76.23, bossDiameter: 65, bossLength: 40, drill: 12.5 },
    { model: "RS50", nt: 18, od: 100, pitchCircle: 91.42, rootCircle: 81.26, bossDiameter: 70, bossLength: 40, drill: 12.5 },
    { model: "RS50", nt: 19, od: 105, pitchCircle: 96.45, rootCircle: 86.29, bossDiameter: 70, bossLength: 40, drill: 16 },
    { model: "RS50", nt: 20, od: 110, pitchCircle: 101.48, rootCircle: 91.32, bossDiameter: 70, bossLength: 40, drill: 16 },
    { model: "RS50", nt: 21, od: 115, pitchCircle: 106.51, rootCircle: 96.35, bossDiameter: 75, bossLength: 40, drill: 16 }
   
    


];

// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS50_DATA);