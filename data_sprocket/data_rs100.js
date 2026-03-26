// 파일 상단에 이 줄을 추가하여 기존 데이터들을 하나의 배열에 넣습니다.
if (typeof allSprocketData === 'undefined') {
    var allSprocketData = [];
}
const RS100_DATA = [
    
    // RS100 시리즈
    { model: "RS100", nt: 10, od: 115, pitchCircle: 102.75, rootCircle: 83.69, bossDiameter: 77, bossLength: 50 }
    
   
];

// 3. 통합 데이터 배열(allSprocketData)에 RS35 데이터 추가
allSprocketData.push(...RS100_DATA);