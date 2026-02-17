

import { inventoryModel } from "../../DB/models/inventory.model.js";

// logic for inventory  to act with purchase and sales

/**
 * Increase stock (Purchase)
 */
export const increaseStock = async ({
  medicine,
  supplier,
  batchNo,
  expireDate,
  quantity,
  unitCost
}) => {
  let inv = await inventoryModel.findOne({
    medicine,
    supplier,
    batchNo,
    expireDate
  });

  if (!inv) {
    inv = await inventoryModel.create({
      medicine,
      supplier,
      batchNo,
      expireDate,
      quantity,
      unitCost
    });
  } else {
    inv.quantity += quantity;
    inv.unitCost = unitCost; // optional
    inv.lastUpdated = new Date();
    await inv.save();
  }
};

/**
 * Decrease stock (Sale)
 */
export const decreaseStock = async (medicineId, quantity) => {
  // جلب كل الدُفعات المتاحة للدواء، الأصغر expireDate أولاً
  const batches = await inventoryModel.find({ medicine: medicineId, stock: { $gt: 0 } }).sort({ expireDate: 1 });

  let remaining = quantity;

  for (const batch of batches) {
    if (batch.stock >= remaining) {
      batch.stock -= remaining;
      batch.lastUpdated = new Date();
      await batch.save();
      return; // انتهينا
    } else {
      remaining -= batch.stock;
      batch.stock = 0;
      batch.lastUpdated = new Date();
      await batch.save();
    }
  }

  if (remaining > 0) {
    throw new Error("Not enough stock");
  }
};


