import express from 'express';

const app = express();

app.set('port', process.env.PORT || 3000);

app.get('/', (req, res) => {
  res.send('express works');
})

app.listen(app.get('port'), () => {
  console.log(`server is running on ${app.get('port')} port`)
})
