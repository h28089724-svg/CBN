// 파일 상단에 이 줄을 추가하여 기존 데이터들을 하나의 배열에 넣습니다.
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}
const RS80_DATA = [
  
    // RS80 시리즈
  { model: "RS80", nt: 10, od: 93, pitchCircle: 82.20, rootCircle: 66.32, bossDiameter: 55, bossLength: 50, drill: 16 },
  { model: "RS80", nt: 11, od: 102, pitchCircle: 90.16, rootCircle: 74.28, bossDiameter: 60, bossLength: 50, drill: 16 },
  { model: "RS80", nt: 12, od: 110, pitchCircle: 98.14, rootCircle: 82.26, bossDiameter: 69, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 13, od: 118, pitchCircle: 106.14, rootCircle: 90.26, bossDiameter: 77, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 14, od: 127, pitchCircle: 114.15, rootCircle: 98.27, bossDiameter: 80, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 15, od: 135, pitchCircle: 122.17, rootCircle: 106.29, bossDiameter: 90, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 16, od: 143, pitchCircle: 130.20, rootCircle: 114.32, bossDiameter: 90, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 17, od: 151, pitchCircle: 138.23, rootCircle: 122.35, bossDiameter: 95, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 18, od: 159, pitchCircle: 146.27, rootCircle: 130.39, bossDiameter: 95, bossLength: 50, drill: 19 },
  { model: "RS80", nt: 19, od: 167, pitchCircle: 154.32, rootCircle: 138.44, bossDiameter: 95, bossLength: 50, drill: 23 },
  { model: "RS80", nt: 20, od: 176, pitchCircle: 162.37, rootCircle: 146.49, bossDiameter: 110, bossLength: 50, drill: 23 },
  { model: "RS80", nt: 21, od: 184, pitchCircle: 170.42, rootCircle: 154.54, bossDiameter: 110, bossLength: 50, drill: 23 }

 ];
 
// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS80_DATA);