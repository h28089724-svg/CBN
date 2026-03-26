// 파일 상단에 이 줄을 추가하여 기존 데이터들을 하나의 배열에 넣습니다.
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}
const RS60_DATA = [
  
    // RS60 시리즈
    
    { model: "RS60", nt: 10, od: 70, pitchCircle: 61.65, rootCircle: 49.74, bossDiameter: 39, bossLength: 40, drill: 12.5 },
  { model: "RS60", nt: 11, od: 76, pitchCircle: 67.62, rootCircle: 55.71, bossDiameter: 45, bossLength: 40, drill: 12.5 },
  { model: "RS60", nt: 12, od: 83, pitchCircle: 73.60, rootCircle: 61.69, bossDiameter: 51, bossLength: 40, drill: 12.5 },
  { model: "RS60", nt: 13, od: 89, pitchCircle: 79.60, rootCircle: 67.69, bossDiameter: 57, bossLength: 40, drill: 16 },
  { model: "RS60", nt: 14, od: 95, pitchCircle: 85.61, rootCircle: 73.70, bossDiameter: 62, bossLength: 40, drill: 16 },
  { model: "RS60", nt: 15, od: 101, pitchCircle: 91.62, rootCircle: 79.71, bossDiameter: 68, bossLength: 40, drill: 16 },
  { model: "RS60", nt: 16, od: 107, pitchCircle: 97.65, rootCircle: 85.74, bossDiameter: 76, bossLength: 42, drill: 16 },
  { model: "RS60", nt: 17, od: 113, pitchCircle: 103.67, rootCircle: 91.76, bossDiameter: 80, bossLength: 42, drill: 16 },
  { model: "RS60", nt: 18, od: 119, pitchCircle: 109.71, rootCircle: 97.80, bossDiameter: 80, bossLength: 42, drill: 16 },
  { model: "RS60", nt: 19, od: 126, pitchCircle: 115.74, rootCircle: 103.83, bossDiameter: 80, bossLength: 42, drill: 16 },
  { model: "RS60", nt: 20, od: 132, pitchCircle: 121.78, rootCircle: 109.87, bossDiameter: 85, bossLength: 42, drill: 16 },
  { model: "RS60", nt: 21, od: 138, pitchCircle: 127.82, rootCircle: 115.91, bossDiameter: 85, bossLength: 45, drill: 16 }
 
  
  
 
];
// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS60_DATA);