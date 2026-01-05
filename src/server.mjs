import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import ejs from 'ejs';
import router from './routes/index.mjs';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { logRequests } from './middlewares/middlwares.mjs'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.set('view engine', 'pug');
app.engine('ejs', ejs.__express);
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(logRequests);

app.use((req, res, next) => {
    res.locals.theme = req.cookies.theme || 'light';
    res.locals.currentUrl = req.originalUrl;
    next();
});

app.use(router);

app.use((req, res) => {
    res.status(404).send('Not Found');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Internal Server Error');
});
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
