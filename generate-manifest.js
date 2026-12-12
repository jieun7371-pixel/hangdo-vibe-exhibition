const fs = require("fs");
const path = require("path");

const grades = [1, 2, 3];
const result = {};

for (const grade of grades) {
  const folder = `grade${grade}`;
  const dir = path.join(__dirname, folder);
  const works = [];

  if (fs.existsSync(dir)) {
    for (const filename of fs.readdirSync(dir)) {
      // 파일명 형식: 01_학생이름.html ~ 30_학생이름.html
      const match = filename.match(/^(\d{2})_(.+)\.html$/i);
      if (!match) continue;

      const number = Number(match[1]);
      if (number < 1 || number > 30) continue;

      works.push({
        number,
        studentName: match[2],
        path: `${folder}/${filename}`
      });
    }
  }

  works.sort((a, b) => a.number - b.number);
  result[`grade${grade}`] = works;
}

fs.writeFileSync(
  path.join(__dirname, "works.json"),
  JSON.stringify(result, null, 2),
  "utf8"
);

console.log("작품 목록 works.json 생성 완료");
