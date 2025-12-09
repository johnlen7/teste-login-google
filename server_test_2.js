import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log('Dirname:', __dirname);

const app = express();
const PORT = 3001;

try {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
    app.listen(PORT, () => console.log('Test server 2 running'));
} catch (e) {
    console.error('Error:', e);
}
