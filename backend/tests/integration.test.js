const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
require('dotenv').config();

describe('Blog Application API', () => {
    let authUser;
    let authUserToken;
    let createdPostId;
    let createdCommentId;

    beforeAll(async () => {
        await mongoose.connect(process.env.MONGO_URI);
        await mongoose.connection.dropDatabase();
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    describe('Auth Routes', () => {
        test('POST /auth/register - should register a user', async () => {
            const res = await request(app)
                .post('/auth/register')
                .send({
                    username: 'testuser',
                    email: 'test@example.com',
                    password: 'password123',
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body.user).toHaveProperty('_id');
            expect(res.body).toHaveProperty('token');
            authUser = res.body.user;
            authUserToken = res.body.token;
        });

        test('POST /auth/login - should login a user', async () => {
            const res = await request(app)
                .post('/auth/login')
                .send({
                    email: 'test@example.com',
                    password: 'password123',
                });
            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('token');
        });
    });

    describe('Post Routes', () => {
        test('POST /posts - should create a post', async () => {
            const res = await request(app)
                .post('/posts')
                .set('Authorization', `Bearer ${authUserToken}`)
                .send({
                    title: 'Test Post',
                    content: 'This is a test post content',
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body.title).toEqual('Test Post');
            createdPostId = res.body._id;
        });

        test('GET /posts - should get all posts', async () => {
            const res = await request(app).get('/posts');
            expect(res.statusCode).toEqual(200);
            expect(res.body.rows.length).toBeGreaterThan(0);
        });

        test('PUT /posts/:id - should update a post', async () => {
            const res = await request(app)
                .put(`/posts/${createdPostId}`)
                .set('Authorization', `Bearer ${authUserToken}`)
                .send({
                    title: 'Updated Post Title',
                });
            expect(res.statusCode).toEqual(200);
            expect(res.body.title).toEqual('Updated Post Title');
        });
    });

    describe('Comment Routes', () => {
        test('POST /comments - should create a comment', async () => {
            const res = await request(app)
                .post('/comments')
                .set('Authorization', `Bearer ${authUserToken}`)
                .send({
                    content: 'Nice post!',
                    postId: createdPostId,
                });
            expect(res.statusCode).toEqual(201);
            expect(res.body.content).toEqual('Nice post!');
            createdCommentId = res.body._id;
        });

        test('GET /comments - should get comments for a post', async () => {
            const res = await request(app).get(`/comments?post_id=${createdPostId}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body.rows.length).toBeGreaterThan(0);
        });

        test('DELETE /comments/:id - should delete a comment', async () => {
            const res = await request(app)
                .delete(`/comments/${createdCommentId}`)
                .set('Authorization', `Bearer ${authUserToken}`);
            expect(res.statusCode).toEqual(204);
        });
    });

    describe('Cleanup Post', () => {
        test('DELETE /posts/:id - should delete a post', async () => {
            const res = await request(app)
                .delete(`/posts/${createdPostId}`)
                .set('Authorization', `Bearer ${authUserToken}`);
            expect(res.statusCode).toEqual(204);
        });
    });
});
