import { Transaction } from "sequelize";
import { Sale } from "../entities/Sale";

export interface SaleRepository {
  findExisting(productId: number, nodeId: number, date: Date, transaction?: Transaction): Promise<Sale | null>;
  save(sale: Sale, transaction?: Transaction): Promise<void>;
  bulkInsert(sales: Sale[], transaction?: Transaction): Promise<void>;
}