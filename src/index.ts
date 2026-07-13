import express, { Request, Response } from 'express';

const app = express();
app.use(express.json()); // Middleware untuk parsing JSON

interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

// 3. In-Memory Database
let books: Book[] = [];

// 4. Endpoints
// GET /books - Menampilkan semua buku
app.get('/books', (req: Request, res: Response) => {
  res.status(200).json(books);
});

// GET /books/:id - Menampilkan satu buku berdasarkan ID
app.get('/books/:id', (req: Request, res: Response) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: 'Buku tidak ditemukan' });
  res.status(200).json(book);
});

app.post('/books', (req: Request, res: Response) => {
  const newBook: Book = {
    id: books.length + 1,
    ...req.body
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - Memperbarui data buku
app.put('/books/:id', (req: Request, res: Response) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Buku tidak ditemukan' });
  
  books[index] = { ...books[index], ...req.body };
  res.status(200).json(books[index]);
});

app.delete('/books/:id', (req: Request, res: Response) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Buku tidak ditemukan!!' });
  
  books.splice(index, 1);
  res.status(200).json({ message: 'Buku berhasil dihapus' });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
