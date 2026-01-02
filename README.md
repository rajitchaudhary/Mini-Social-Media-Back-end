# Social Media Backend

Express.js REST API for a social media application with MongoDB and Cloudinary integration.

## Features

- RESTful API design
- Image upload to Cloudinary
- MongoDB with Mongoose ODM
- Centralized error handling
- Request validation
- CORS enabled

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Routes

### Health Check
```
GET /api/health
```

### Posts
```
POST   /api/posts              # Create a new post
GET    /api/posts              # Get all posts
POST   /api/posts/:id/comments # Add comment to a post
```

## Project Structure

```
backend/
├── config/
│   ├── cloudinary.js      # Cloudinary configuration
│   └── database.js        # MongoDB connection
├── middleware/
│   ├── errorHandler.js    # Global error handler
│   └── upload.js          # Multer configuration
├── models/
│   └── Post.js            # Post schema
├── routes/
│   └── posts.js           # Post routes
└── server.js              # Entry point
```

## Error Handling

All errors are handled by the centralized error handler middleware:
- 400: Bad Request (validation errors)
- 404: Not Found
- 500: Internal Server Error

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **cloudinary**: Cloud image storage
- **multer**: File upload handling
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
