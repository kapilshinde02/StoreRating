# Store Rating System - Testing Guide

## Admin User

Email: [nishant@test.com](mailto:nishant@test.com)

Role: ADMIN

---

## Normal User

Email: [rahul@test.com](mailto:rahul@test.com)

Role: USER

---

## Store Owner

Email: [owner@test.com](mailto:owner@test.com)

Role: STORE_OWNER

---

## Admin Flow

1. Login as Admin
2. View Dashboard
3. View Users
4. View Stores
5. Add Store
6. Logout

---

## User Flow

1. Register
2. Login
3. Search Store
4. Submit Rating
5. Logout

---

## Store Owner Flow

1. Login
2. View Dashboard
3. Check Ratings
4. Check Average Rating
5. Logout

---

## API Endpoints

POST /api/auth/register

POST /api/auth/login

GET /api/admin/dashboard

GET /api/admin/users

GET /api/admin/stores

POST /api/stores

POST /api/ratings

GET /api/owner/dashboard
