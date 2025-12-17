const express = require("express");
const app = express();

// يخلي السيرفر يقرأ ملفات HTML
app.use(express.static(__dirname));

app.listen(3000, () => {
  console.log("الموقع شغال على http://localhost:3000");
});
