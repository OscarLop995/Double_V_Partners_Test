import {test, expect} from '@playwright/test';

const baseURL = 'https://fakestoreapi.com';

test("Get electronic products", async ({request}) => {
    const response = await request.get(`${baseURL}/products/category/electronics`);
    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBe(true);
});

test("Get specific product", async ({request}) => {
    const response = await request.get(`${baseURL}/products/1`);
    expect(response.status()).toBe(200);
    const product = await response.json();
    expect(product).toHaveProperty('id', 1);
});

test("Create a new product", async ({request}) => {
    const newProduct = {
"title": "Test Product",
"price": 2.99,
"description": "Test QA product",
"category": "electronics",
"image": "https://www.phonelectrics.com/cdn/shop/files/PlayStation5Slim-2.jpg?v=1715993784&width=1200"
};
    const response = await request.post(`${baseURL}/products`, {
        data: newProduct
    });
    expect(response.status()).toBe(201);
    const createdProduct = await response.json();
    expect(createdProduct).toHaveProperty("id");
});

test("Update product image", async ({request}) => {
    const updatedImage = {
    "image": "https://i0.wp.com/www.gamerfocus.co/wp-content/uploads/2020/03/xbox-series-x.jpg?resize=860%2C484&ssl=1"
    };
    const response = await request.put(`${baseURL}/products/1`, {
        data: updatedImage
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.image).toBe(updatedImage.image);
});