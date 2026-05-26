const fs = require('fs');
const { createCanvas, loadImage } = require('canvas');

// 读取SVG文件
const svgContent = fs.readFileSync('系统架构图.svg', 'utf-8');

// 创建一个临时HTML文件来使用浏览器渲染
const htmlContent = `
&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;SVG to PNG&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;div id="svg-container"&gt;${svgContent}&lt;/div&gt;
    &lt;canvas id="canvas"&gt;&lt;/canvas&gt;
    &lt;script&gt;
        // 获取SVG元素
        const svg = document.querySelector('svg');
        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
        const url = URL.createObjectURL(svgBlob);
        
        // 创建图像
        const img = new Image();
        img.onload = function() {
            const canvas = document.getElementById('canvas');
            canvas.width = img.width * 2; // 放大2倍提高清晰度
            canvas.height = img.height * 2;
            const ctx = canvas.getContext('2d');
            ctx.scale(2, 2);
            ctx.drawImage(img, 0, 0);
            
            // 转换为PNG
            const pngData = canvas.toDataURL('image/png');
            
            // 发送到Node.js保存
            fetch('/save', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({data: pngData})
            }).then(() =&gt; {
                console.log('转换完成！');
                document.body.innerHTML = '&lt;h1&gt;转换成功！请查看 系统架构图.png&lt;/h1&gt;';
            });
        };
        img.src = url;
    &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
`;

// 简单使用另一种方法 - 使用纯Node.js库
console.log('尝试使用sharp库...');

const http = require('http');
const server = http.createServer((req, res) =&gt; {
    if (req.method === 'POST' &amp;&amp; req.url === '/save') {
        let body = '';
        req.on('data', chunk =&gt; body += chunk);
        req.on('end', () =&gt; {
            const data = JSON.parse(body);
            const base64Data = data.data.replace(/^data:image\/png;base64,/, '');
            fs.writeFileSync('系统架构图.png', base64Data, 'base64');
            res.end('OK');
            server.close();
            console.log('PNG文件已保存！');
            process.exit(0);
        });
    } else {
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        res.end(htmlContent);
    }
});

server.listen(3000, () =&gt; {
    console.log('请在浏览器中打开: http://localhost:3000');
    console.log('然后我会自动保存PNG文件...');
});

// 备用方案 - 如果没有浏览器，让我们尝试另一种方式
const { exec } = require('child_process');
console.log('或者您可以直接在浏览器中打开 系统架构图.svg，然后右键另存为PNG');
