import express from 'express';

const app = express();

// app.get('/', (req, res) => {
//     res.send('Server is ready');
// });

// get a list of 5 jokes

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'A joke',
            content: 'this is a funny joke'
        },
        {
            id: 2,
            title: 'Another joke',
            content: 'this is another funny joke'
        },
        {
            id: 3,
            title: 'Yet another joke',
            content: 'this is yet another funny joke'
        },
        {
            id: 4,
            title: 'A fourth joke',
            content: 'this is a fourth funny joke'
        },
        {
            id: 5,
            title: 'A fifth joke',
            content: 'this is a fifth funny joke'
        }
    ];
    res.json(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`);

})