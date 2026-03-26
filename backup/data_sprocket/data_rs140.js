// 파일 상단에 이 줄을 추가하여 기존 데이터들을 하나의 배열에 넣습니다.
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}
const RS140_DATA = [
      
    // RS140 시리즈
    { model: "RS140", nt: 10, od: 138, pitchCircle: 123.3, rootCircle: 101.07, bossDiameter: 92, bossLength: 56 }

];

// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS140_DATA);