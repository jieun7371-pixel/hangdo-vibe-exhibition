// grade1, grade2, grade3 폴더의 html 파일을 읽어 works.json을 만듭니다.
const fs = require("fs");
const path = require("path");

const result = {};

for (const grade of [1, 2, 3]) {
  const folder = `grade${grade}`;
  const works = [];

  if (fs.existsSync(folder)) {
    for (const file of fs.readdirSync(folder)) {
      const name = file.normalize("NFC"); // 맥에서 만든 한글 파일명 보정
      if (!name.toLowerCase().endsWith(".html")) continue;

      // 파일명 맨 앞의 숫자를 번호로 사용 (예: "01_박민건.html", "02_ 김민균.html")
      const match = name.match(/^\s*(\d+)/);
      if (!match) {
        console.warn(`번호를 찾을 수 없어 건너뜀: ${folder}/${name}`);
        continue;
      }
      const number = parseInt(match[1], 10);

      // 번호와 구분 기호를 떼고 이름만 남김 (예: "김태언 (1)" -> "김태언")
      const studentName = path
        .basename(name, path.extname(name))
        .replace(/^\s*\d+[\s_\-.]*/, "")
        .replace(/\s*\(\d+\)\s*$/, "")
        .trim();

      works.push({
        number,
        studentName: studentName || `${number}번`,
        path: `${folder}/${encodeURIComponent(name)}`,
      });
    }
  }

  works.sort((a, b) => a.number - b.number);
  result[`grade${grade}`] = works;
  console.log(`${folder}: ${works.length}개`);
}

fs.writeFileSync("works.json", JSON.stringify(result, null, 2), "utf8");
console.log("works.json 생성 완료");
