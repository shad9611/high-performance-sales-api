import { Transaction } from "sequelize";
import { Sale } from "../../domain/entities/Sale";
import { SaleRepository } from "../../domain/repositories/SaleRepository";
import { SaleModel } from "../models/Sale";

export class DSaleRepository implements SaleRepository {
  async findExisting(productId: number, nodeId: number, date: Date, transaction?: Transaction) {
    const result = await SaleModel.findOne({
      where: { productId, nodeId, date },
      transaction,
    });

    return result ? new Sale(result.productId, result.nodeId, result.date, result.quantity) : null;
  }

  async save(sale: Sale, transaction?: Transaction) {
    await SaleModel.upsert({
      productId: sale.productId,
      nodeId: sale.nodeId,
      date: sale.date,
      quantity: sale.quantity,
    }, { transaction });
  }

  async bulkInsert(sales: Sale[], transaction?: Transaction) {
    await SaleModel.bulkCreate(sales as any[], { transaction });
  }
}