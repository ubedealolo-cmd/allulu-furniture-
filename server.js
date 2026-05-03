const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

/* رفع الصور */
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

/* قاعدة بيانات بسيطة داخل الذاكرة */
let products = [];

/* إضافة منتج */
app.post('/add-product', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });

    const product = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price,
        desc: req.body.desc,
        img: '/images/' + req.file.filename
    };

    products.push(product);
    res.json(product);
});

/* جلب المنتجات */
app.get('/products', (req, res) => {
    res.json(products);
});

/* تشغيل السيرفر */
app.listen(3000, () => {
    console.log('Server running: http://localhost:3000');
});