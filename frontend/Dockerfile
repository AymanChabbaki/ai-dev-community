FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install

# Copy application code
COPY . .

# Expose port
EXPOSE 5173

# Run development server
CMD ["yarn", "dev", "--host"]
