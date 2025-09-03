const fs = require("fs");

let data = fs.readFileSync("siswa.json", "utf8");
let siswaArray = JSON.parse(data);

console.log("=== Data Seluruh Siswa ===");
siswaArray.array.forEach(element => {
    
});