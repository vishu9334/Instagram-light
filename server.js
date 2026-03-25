import app from './src/app.js';
import connectToDB from './src/config/DB.js';



connectToDB()

app.listen(4000, () => {
    console.log('Server is running on http://localhost:4000');
})