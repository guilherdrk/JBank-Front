export interface CreateWalletRequest{
  cpf: string;
  email: string;
  name: string;
}

export interface DepositMoneyRequest{
  value: number;
}

export interface TransferMoneyRequest{
  sender: string; //UUID
  value: number;
  receiver: string; //UUID
}

export interface WalletDTO{
  walletId: string; // UUID
  cpf: string;
  name: string;
  email: string;
  balance: number;
}

export interface PaginationDTO{
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}

export type StatementOperationEnum = 'CREDIT' | 'DEBIT';

export interface StatementItemDTO{
  StatementId: string;
  type: string;
  literal: string;
  value: number;
  dateTime: string;
  operation: StatementOperationEnum;
}

export interface StatementDTO{
  wallet: WalletDTO;
  statements: StatementItemDTO[];
  pagination: PaginationDTO;
}

export interface ProblemDetail{
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  ['invalid-params']?: Array<{ field: string, message: string }>;
}

