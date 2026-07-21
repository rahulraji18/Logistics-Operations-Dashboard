import User from './user.model';
import Shipment from './shipment.model';
import DeliveryExecutive from './delivery-executive.model';
import ShipmentHistory from './shipment_history.model';

// User ==> Shipment
User.hasMany(Shipment, {
  foreignKey: 'createdBy',
  as: 'shipments',
});

Shipment.belongsTo(User, {
  foreignKey: 'createdBy',
  as: 'creator',
});

// Delivery Executive ==> Shipment
DeliveryExecutive.hasMany(Shipment, {
  foreignKey: 'executiveId',
  as: 'shipments',
});

Shipment.belongsTo(DeliveryExecutive, {
  foreignKey: 'executiveId',
  as: 'deliveryExecutive',
});

// Shipment ==> History
Shipment.hasMany(ShipmentHistory, {
  foreignKey: 'shipmentId',
  as: 'history',
});

ShipmentHistory.belongsTo(Shipment, {
  foreignKey: 'shipmentId',
  as: 'shipment',
});

export { User, Shipment, DeliveryExecutive, ShipmentHistory };
