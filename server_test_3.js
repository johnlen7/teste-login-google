import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

try {
    app.use(express.static(path.join(__dirname, 'dist')));
    // Route catch-all using Regex instead of string '*'
    app.get(/.*/, (req, res) => {
        res.send('It works!');
    });
    app.listen(PORT, () => console.log('Test server 3 running'));
} catch (e) {
    console.error('Error:', e);
}
