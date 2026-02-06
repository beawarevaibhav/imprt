import express from 'express';
const app = express();
app.get('/', (req, res) => {
  res.send('Hello World!');
});
// get list of 5 jokes
app.get('/api/jokes', (req,res)=>{
    const jokes =[
        {
            id: 1,
            title:"this is joke 1",
            content:"this is joke content 1"
        },
        {
            id: 2,
            title:"this is joke 2",
            content:"this is joke content 2"
        },
        {
            id: 3,
            title:"this is joke 3",
            content:"this is joke content 3"
        },
        {
            id: 4,
            title:"this is joke 4",
            content:"this is joke content 4"
        },
        {
            id: 5,
            title:"this is joke 5",
            content:"this is joke content 5"
        }   
    ];
    res.send(jokes);
})
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});