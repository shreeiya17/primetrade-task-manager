# Scalability Note

While this app was built as a lightweight MVP for the assignment, my algorithmic background always makes me think about edge cases and scale. Here is how I would architect this system if PrimeTrade needed it to handle thousands of concurrent users.

## 1. Database Optimization
Right now, it's a simple MongoDB setup. To prevent expensive O(N) query scans as the `tasks` collection grows, I would:
* **Add Indexes:** Implement compound indexing on the `user` and `status` fields for instant lookups.
* **Sharding:** If the data size explodes, distribute the database horizontally across multiple clusters.

## 2. Introduce Redis (Caching)
Hitting the database for every single protected API request is inefficient. I would add Redis to:
* Store active user sessions and JWT blocklists for faster, secure logouts.
* Cache frequently accessed data to drop API latency down to milliseconds.

## 3. Backend Scaling
Node.js is single-threaded, meaning one heavy process can block the server. To fix this:
* **Dockerize:** Wrap the Node backend in Docker containers.
* **Load Balancing:** Run multiple instances of the container behind an AWS Application Load Balancer (ALB) or NGINX to distribute traffic evenly.

## 4. Frontend Delivery
* **CDN Hosting:** Instead of serving the React app dynamically, I would build the static Vite assets and host them on a global CDN (like Vercel or AWS CloudFront) so the UI loads instantly worldwide.
* **React Optimization:** Use `useMemo` and `useCallback` to prevent the browser from unnecessarily re-rendering massive task lists.