import { Sale } from "../../domain/entities/Sale";
import { SaleRepository } from "../../domain/repositories/SaleRepository";
import { sequelize } from "../../infrastructure/database/sequelize";

export class ProcessSalesBatchUseCase {
  constructor(private repo: SaleRepository) {}

  async execute(sales: Sale[]) {
    const transaction = await sequelize.transaction();

    try {
      const groupedSales = new Map<string, Sale>();

      for (const sale of sales) {
        const key = `${sale.productId}-${sale.nodeId}-${sale.date}`;
        if (groupedSales.has(key)) {
          const existing = groupedSales.get(key)!;
          existing.accumulate(sale.quantity);
        } else {
          groupedSales.set(key, new Sale(sale.productId, sale.nodeId, sale.date, sale.quantity));
        }
      }

      const chunkSize = 1000;
      const groupedArray = Array.from(groupedSales.values());

      for (let i = 0; i < groupedArray.length; i += chunkSize) {
        const chunk = groupedArray.slice(i, i + chunkSize);

        await Promise.all(
          chunk.map(async (sale) => {
            const existing = await this.repo.findExisting(
              sale.productId,
              sale.nodeId,
              sale.date,
              transaction
            );

            if (existing) {
              existing.accumulate(sale.quantity);
              await this.repo.save(existing, transaction);
            } else {
              await this.repo.save(sale, transaction);
            }
          })
        );
      }

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}