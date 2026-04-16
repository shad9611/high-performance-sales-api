import { Request, Response } from "express";
import { ProcessSalesBatchUseCase } from "../../../application/use-cases/ProcessSalesBatchUseCase";
import { Sale } from "../../../domain/entities/Sale";
import { SalesBatchInput, salesBatchSchema } from "../../../shared/schemas/sale.schema";

export class SalesController {
  constructor(private useCase: ProcessSalesBatchUseCase) {}

  process = async (req: Request, res: Response) => {
    try {
      // Validate request body
      const validatedSales: SalesBatchInput = salesBatchSchema.parse(req.body);

      // Convert validated data to Sale entities
      const sales: Sale[] = validatedSales.map(sale => new Sale(
        sale.productId,
        sale.nodeId,
        new Date(sale.date),
        sale.quantity
      ));

      await this.useCase.execute(sales);
      res.json({ message: "Processed successfully" });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Internal server error" });
      }
    }
  };
}