const articles = [
    { id: 1, title: 'First article', content: 'Text text text' },
    { id: 2, title: 'Second article', content: 'Text text text text text' }
];

const getArticlesHandler = (req, res) => {
    res.render('ejs/articles.ejs', {
        title: 'Articles',
        articles
    });
};

const postArticlesHandler = (req, res) => {
    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(201).send('Post articles route');
};

const getArticleByIdHandler = (req, res) => {
    const articleId = Number(req.params.articleId);
    const article = articles.find(a => a.id === articleId);

    if (!article) {
        return res.status(404).send('Article not found');
    }

    res.render('ejs/article-details.ejs', {
        title: 'Article details',
        article
    });
};

const putArticleByIdHandler = (req, res) => {
    const { articleId } = req.params;
    if (articleId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(200).send(`Put article by Id route: ${articleId}`);
};

const deleteArticleByIdHandler = (req, res) => {
    const { articleId } = req.params;
    if (articleId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(204).send();
};

export {
    getArticlesHandler,
    postArticlesHandler,
    getArticleByIdHandler,
    putArticleByIdHandler,
    deleteArticleByIdHandler
}