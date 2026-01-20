import express from 'express';
import { neon } from '@neondatabase/serverless';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3000;

const sql = neon(process.env.DATABASE_URL);

app.use(express.json());

app.get('/users', async (req, res) => {
  try {
    const result = await sql`SELECT * FROM users LIMIT 10`;
    res.json(result);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
app.get('/mark_list', async (req, res) => {
  try {
    const result = await sql`SELECT * FROM mark_list LIMIT 10`;
    res.json(result);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
app.post('/users', async (req, res) => {
  const { name, email } = req.body; 
    try {
    const result = await sql`
        INSERT INTO users (name, email)
        VALUES (${name}, ${email})
        RETURNING *;
    `;
    res.status(201).json(result[0]);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  } 
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});