import { Router } from "express";
import { ProcessSalesBatchUseCase } from "../../../application/use-cases/ProcessSalesBatchUseCase";
import { DSaleRepository } from "../../../infrastructure/repositories/DSaleRepository";
import { SalesController } from "../controllers/SalesController";

const router = Router();

const repo = new DSaleRepository();
const useCase = new ProcessSalesBatchUseCase(repo);
const controller = new SalesController(useCase);

router.post("/process", controller.process);
router.get('/test', (req, res) => {
    const data = [];

for (let i = 0; i < 10000; i++) {
  data.push({
    productId: Math.ceil(Math.random() * 10),
    nodeId: Math.ceil(Math.random() * 5),
    date: `2024-01-${String(Math.ceil(Math.random() * 28)).padStart(2, '0')}`,
    quantity: Math.ceil(Math.random() * 20),
  });
}

console.log(JSON.stringify(data));
})

export default router;