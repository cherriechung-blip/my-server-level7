//使用
const express = require('express');
//建立一個 Web Server 物件，存到 app 變數裡
const app = express();

//Express 官方寫好express.static(...)將某個資料夾當成公開的靜態檔案目錄。
app.use(express.static('public'));
//當有人訪問 /about 時，執行這段程式。
app.get('/about', (req, res) => {
    res.send('這是我的 About 頁面');
});
app.get('/api/time', (req, res) => {
    res.json({
        time: new Date().toLocaleTimeString(),
        date: new Date().toLocaleDateString()
    });
});
app.get('/api/greeting', (req, res) => {
    const name = req.query.name || 'World';

    res.json({
        greeting: 'Hello, ' + name + '!'
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
