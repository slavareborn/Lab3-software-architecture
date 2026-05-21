import express from 'express';
import { PrismaLoanRepository } from './infrastructure/repositories/PrismaLoanRepository';
import { PrismaBookRepository } from './infrastructure/repositories/PrismaBookRepository';
import { BorrowBookHandler } from './application/commands/borrow-book/BorrowBookHandler';
import { LoanController } from './presentation/controllers/LoanController';
import { PrismaClient } from '@prisma/client';
import { GetAvailableBooksHandler } from './application/queries/get-available-books/GetAvailableBooksHandler';
import { GetAvailableBooksQuery } from './application/queries/get-available-books/GetAvailableBooksQuery';

const app = express();
app.use(express.json());

const bookRepo = new PrismaBookRepository();
const loanRepo = new PrismaLoanRepository();

const borrowBookHandler = new BorrowBookHandler(bookRepo, loanRepo);
const loanController = new LoanController(borrowBookHandler);

const prisma = new PrismaClient();
const getAvailableBooksHandler = new GetAvailableBooksHandler(prisma);


app.post('/api/loans', (req, res) => loanController.borrowBook(req, res));

app.get('/books/available', async (req, res) => {
  try {
    const query = new GetAvailableBooksQuery();
    const books = await getAvailableBooksHandler.execute(query);
    res.status(200).json(books);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Сервер запущено на порту ${PORT}`);
  });
}

export default app;