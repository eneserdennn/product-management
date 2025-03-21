import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} name
 * @property {string} image
 * @property {number} price
 * @property {boolean} stockStatus
 * @property {number} stockCount
 * @property {number} weight
 */

/**
 * @typedef {Object} SeedData
 * @property {Product[]} products
 */

/** @type {SeedData} */
const seedData = {
    "products": [
        {
            "id": 1,
            "name": "Kablosuz Mouse",
            "image": "https://picsum.photos/200",
            "price": 100,
            "stockStatus": true,
            "stockCount": 50,
            "weight": 0.2
        },
        {
            "id": 2,
            "name": "Mekanik Klavye",
            "image": "https://picsum.photos/200",
            "price": 200,
            "stockStatus": false,
            "stockCount": 0,
            "weight": 1.5
        },
        {
            "id": 3,
            "name": "Oyuncu Kulaklığı",
            "image": "https://picsum.photos/200",
            "price": 150,
            "stockStatus": true,
            "stockCount": 20,
            "weight": 0.8
        },
        {
            "id": 4,
            "name": "USB-C Şarj Aleti",
            "image": "https://picsum.photos/200",
            "price": 75,
            "stockStatus": true,
            "stockCount": 100,
            "weight": 0.3
        },
        {
            "id": 5,
            "name": "Laptop Standı",
            "image": "https://picsum.photos/200",
            "price": 50,
            "stockStatus": true,
            "stockCount": 30,
            "weight": 1.0
        },
        {
            "id": 6,
            "name": "Akıllı Telefon Tutucu",
            "image": "https://picsum.photos/200",
            "price": 20,
            "stockStatus": true,
            "stockCount": 200,
            "weight": 0.1
        },
        {
            "id": 7,
            "name": "Taşınabilir SSD 1TB",
            "image": "https://picsum.photos/200",
            "price": 120,
            "stockStatus": true,
            "stockCount": 40,
            "weight": 0.5
        },
        {
            "id": 8,
            "name": "Bluetooth Hoparlör",
            "image": "https://picsum.photos/200",
            "price": 90,
            "stockStatus": false,
            "stockCount": 0,
            "weight": 0.6
        },
        {
            "id": 9,
            "name": "4K Monitör",
            "image": "https://picsum.photos/200",
            "price": 300,
            "stockStatus": true,
            "stockCount": 15,
            "weight": 4.5
        },
        {
            "id": 10,
            "name": "Ergonomik Ofis Sandalyesi",
            "image": "https://picsum.photos/200",
            "price": 250,
            "stockStatus": true,
            "stockCount": 10,
            "weight": 12.0
        }
    ]
};

const dbPath = path.join(__dirname, 'db.json');
fs.writeFileSync(dbPath, JSON.stringify(seedData, null, 2), 'utf8');

console.log('Veritabanı başlangıç durumuna sıfırlandı.'); 