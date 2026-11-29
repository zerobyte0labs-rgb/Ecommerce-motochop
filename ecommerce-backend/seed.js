// Fills MongoDB with the 26 motorcycles of the shop.  Run: npm run seed   (WARNING: deletes existing products)
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

// name, brand, category, price, cc, topSpeed, condition, engine, transmission, use, consumption, colors, stock, rating, reviews, year, discount
const rows = [
  ['YZF-R7', 'Yamaha', 'sport', 8999, 689, 215, 'New', 'Gasoline', 'Manual', 'Sport', 4.8, ['Red', 'Black', 'Blue'], 6, 4.8, 212, 2025, 0],
  ['Panigale V2', 'Ducati', 'sport', 17995, 955, 270, 'New', 'Gasoline', 'Manual', 'Sport', 5.9, ['Red', 'White'], 3, 4.9, 148, 2025, 5],
  ['Ninja ZX-6R', 'Kawasaki', 'sport', 11399, 636, 255, 'New', 'Gasoline', 'Manual', 'Sport', 5.5, ['Green', 'Black'], 4, 4.7, 190, 2024, 10],
  ['Ninja 650 (2021)', 'Kawasaki', 'sport', 5900, 649, 200, 'Used', 'Gasoline', 'Manual', 'Sport', 4.9, ['Black'], 1, 4.5, 64, 2021, 0],
  ['Bonneville T120', 'Triumph', 'classic', 12595, 1200, 190, 'New', 'Gasoline', 'Manual', 'City', 5.4, ['Black', 'Green', 'Silver'], 5, 4.7, 98, 2025, 0],
  ['Classic 350', 'Royal Enfield', 'classic', 4999, 349, 120, 'New', 'Gasoline', 'Manual', 'City', 2.9, ['Green', 'Silver', 'Black'], 14, 4.5, 305, 2025, 8],
  ['MT-07', 'Yamaha', 'street', 7999, 689, 200, 'New', 'Gasoline', 'Manual', 'City', 4.2, ['Blue', 'Black', 'Gray'], 9, 4.8, 411, 2025, 0],
  ['Z650', 'Kawasaki', 'street', 7699, 649, 190, 'New', 'Gasoline', 'Manual', 'City', 4.4, ['Green', 'Gray'], 0, 4.6, 173, 2024, 12],
  ['PCX 160', 'Honda', 'scooter', 3899, 157, 105, 'New', 'Gasoline', 'Automatic', 'City', 2.2, ['White', 'Red', 'Gray'], 20, 4.6, 520, 2025, 0],
  ['Primavera 150', 'Vespa', 'scooter', 4999, 155, 95, 'New', 'Gasoline', 'Automatic', 'City', 2.6, ['Yellow', 'White', 'Blue'], 8, 4.7, 207, 2025, 6],
  ['Super Cub C125', 'Honda', 'delivery', 3999, 125, 90, 'New', 'Gasoline', 'Semi-automatic', 'Delivery', 1.6, ['Red', 'Blue'], 25, 4.8, 612, 2025, 0],
  ['Splendor Plus', 'Hero', 'delivery', 1899, 100, 85, 'New', 'Gasoline', 'Manual', 'Delivery', 1.8, ['Black', 'Red'], 40, 4.4, 890, 2025, 5],
  ['Gold Wing Tour', 'Honda', 'touring', 26999, 1833, 200, 'New', 'Gasoline', 'Semi-automatic', 'Touring', 6.2, ['Black', 'Silver'], 2, 4.9, 77, 2025, 0],
  ['Tracer 9 GT', 'Yamaha', 'touring', 15999, 890, 220, 'New', 'Gasoline', 'Manual', 'Touring', 5.0, ['Gray', 'Blue'], 4, 4.7, 119, 2025, 7],
  ['Africa Twin', 'Honda', 'adventure', 14999, 1084, 195, 'New', 'Gasoline', 'Semi-automatic', 'Off-road', 5.6, ['White', 'Red', 'Black'], 5, 4.8, 164, 2025, 0],
  ['Tiger 900 Rally', 'Triumph', 'adventure', 13995, 888, 200, 'New', 'Gasoline', 'Manual', 'Off-road', 5.3, ['Gray', 'Yellow'], 3, 4.7, 91, 2025, 4],
  ['Rebel 1100', 'Honda', 'cruiser', 9999, 1084, 180, 'New', 'Gasoline', 'Semi-automatic', 'City', 5.7, ['Black', 'Gray'], 6, 4.6, 133, 2025, 0],
  ['Street Bob 114', 'Harley-Davidson', 'cruiser', 15999, 1868, 180, 'New', 'Gasoline', 'Manual', 'Touring', 6.1, ['Black', 'Blue'], 2, 4.5, 82, 2024, 9],
  ['CRF450R', 'Honda', 'dirt', 9699, 449, 120, 'New', 'Gasoline', 'Manual', 'Off-road', 6.8, ['Red'], 7, 4.8, 140, 2025, 0],
  ['300 XC-W', 'KTM', 'dirt', 10299, 293, 110, 'New', 'Gasoline', 'Manual', 'Off-road', 6.5, ['Orange'], 4, 4.7, 105, 2025, 3],
  ['SR/F', 'Zero', 'electric', 20995, 0, 200, 'New', 'Electric', 'Automatic', 'City', 9.5, ['Black', 'Silver'], 3, 4.6, 58, 2025, 0],
  ['TC Max', 'Super Soco', 'electric', 5999, 0, 95, 'New', 'Electric', 'Automatic', 'City', 4.8, ['White', 'Gray', 'Red'], 12, 4.3, 87, 2025, 15],
  ['CT125 Hunter Cub', 'Honda', 'utility', 4399, 125, 95, 'New', 'Gasoline', 'Semi-automatic', 'Delivery', 1.9, ['Red', 'Green'], 11, 4.6, 154, 2025, 0],
  ['DR650S', 'Suzuki', 'utility', 6999, 644, 150, 'New', 'Gasoline', 'Manual', 'Off-road', 4.9, ['White', 'Black'], 5, 4.5, 72, 2024, 6],
  ['Navi', 'Honda', 'moped', 1807, 110, 70, 'New', 'Gasoline', 'Automatic', 'City', 1.7, ['Red', 'Yellow', 'Blue'], 30, 4.4, 260, 2025, 0],
  ['Grom', 'Honda', 'moped', 3399, 125, 95, 'New', 'Gasoline', 'Manual', 'City', 2.0, ['Red', 'Black', 'Blue'], 10, 4.7, 340, 2025, 10],
];

const products = rows.map(([name, brand, category, price, cc, topSpeed, condition, engine, transmission, use, consumption, colors, stock, rating, reviews, year, discount]) => ({
  name, brand, category, price, cc, topSpeed, condition, engine, transmission, use, consumption, colors, stock, rating, reviews, year, discount,
  description: `${brand} ${name}: ${condition.toLowerCase()} ${category} motorcycle with ${engine === 'Electric' ? 'an electric motor' : cc + 'cc engine'}, ${transmission.toLowerCase()} transmission and a top speed of ${topSpeed} km/h.`,
  imageUrl: '',
}));

(async () => {
  await connectDB();
  await Product.deleteMany({});
  const created = await Product.insertMany(products);
  console.log(`Inserted ${created.length} products`);
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });