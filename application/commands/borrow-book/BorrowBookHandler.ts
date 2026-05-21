import { BorrowBookCommand } from './BorrowBookCommand';
import { IBookRepository } from '../../../domain/interfaces/repositories';
import { ILoanRepository } from '../../../domain/interfaces/repositories';
import { LoanFactory } from '../../../domain/factories/LoanFactory';

export class BorrowBookHandler {
  constructor(
    private bookRepository: IBookRepository,
    private loanRepository: ILoanRepository
  ) {}

  async execute(command: BorrowBookCommand): Promise<void> {
    const loanFactory = new LoanFactory(this.bookRepository);

    const loan = await loanFactory.createNewLoan(
      command.bookId,
      command.userId,
      14 
    );

    await this.loanRepository.save(loan);
  }
}