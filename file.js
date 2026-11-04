const fs = require("fs");

var txt =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.";

// fs.writeFileSync("./test.txt", txt);

// fs.writeFile("./test.txt", txt, (err) => {
//   if (err) console.log(err);
// });

// const result = fs.readFileSync("./test.txt", "utf-8");

// console.log({ result });

// const result1 = fs.readFile("./test.txt", "utf-8", (err, data) => {
//   if (err) console.log({ err });
//   else console.log({ data });
// });

// console.log({ result1 });

const today = new Date();
const yr = today.getFullYear();
const mon = today.getMonth() + 1;
const day = today.getDate();
const hr = today.getHours();
const min = today.getMinutes();
const sec = today.getSeconds();
const mili = today.getMilliseconds();
const formatedDate = `${yr}-${mon}-${day} ${hr}:${min}:${sec}:${mili}`;

// // fs.appendFileSync("./test.txt", `Date: ${formatedDate}\n`);

// fs.appendFile("./test.txt", `Date: ${formatedDate}\n`, (err) => {
//   if (err) console.log({ err });
// });

const dir = "./logs";

// if (fs.existsSync(dir)) {
//   fs.rmdirSync(dir);
//   console.log("Dir exists");
// } else {
//   fs.mkdirSync(dir);
//   console.log("Dir does not exist");
// }

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}

const filename = `${yr}-${mon}-${day}.log`;

fs.appendFileSync(`${dir}/${filename}`, `Date: ${formatedDate}\n`);
