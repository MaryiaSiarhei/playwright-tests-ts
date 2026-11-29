import { test, expect } from '@playwright/test';

test('GET all posts', async({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');
    expect(response.status()).toBe(200);
    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts).toHaveLength(100);
    for (const post of posts) {
      expect(post).toHaveProperty('userId');
      expect(post).toHaveProperty('id');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('body');

      expect(typeof post.userId).toBe('number');
      expect(typeof post.id).toBe('number');
      expect(typeof post.title).toBe('string');
      expect(typeof post.body).toBe('string');

      expect(post.title.length).toBeGreaterThan(0);
      expect(post.body.length).toBeGreaterThan(0);
    }
    expect(posts[0].id).toBe(1);
    expect(posts[0].userId).toBe(1);
    expect(posts[0].title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
    expect(posts[0].body).toBe('quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto');
})

test('GET posts by id', async({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
})

test('POST create new post', async({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'Test',
            body: 'Test body',
            userId: 1
        },

    });
    expect(response.status()).toBe(201);
    const post = await response.json();
    expect(post.id).toEqual(expect.any(Number));
    expect(post.title).toBe('Test');
    expect(post.body).toBe('Test body');
    expect(post.userId).toBe(1);
})