import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../database/sequelize';

export class SaleModel extends Model {
  public id!: number;
  public productId!: number;
  public nodeId!: number;
  public date!: Date;
  public quantity!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

SaleModel.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  productId: DataTypes.INTEGER,
  nodeId: DataTypes.INTEGER,
  date: DataTypes.DATE,
  quantity: DataTypes.INTEGER,
}, {
  sequelize,
  modelName: 'Sale',
  tableName: 'Sales',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['productId', 'nodeId', 'date'],
      name: 'unique_sale_product_node_date'
    }
  ]
}); 