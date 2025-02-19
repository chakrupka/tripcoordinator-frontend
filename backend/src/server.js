import express from 'express';
import cors from 'cors';
import path from 'path';
import morgan from 'morgan';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.set('view engine', 'ejs');
app.use(express.static('static'));
app.set('views', path.join(__dirname, '../src/views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Success');
});

const startServer = async () => {
  try {
    const port = process.env.PORT || 9090;
    app.listen(port);

    console.log(`Listening on port ${port}`);
  } catch (error) {
    console.error(error);
  }
};

startServer();
