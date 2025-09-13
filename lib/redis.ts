import { createClient, type RedisClientType } from "redis"

let client: RedisClientType | null = null

export async function getRedisClient(): Promise<RedisClientType> {
  if (client && client.isOpen) {
    return client
  }

  const url = process.env.REDIS_URL || "redis://localhost:6379"
  const password = process.env.REDIS_PASSWORD

  client = createClient({
    url,
    password,
    socket: {
      reconnectStrategy: (retries) => {
        // basic backoff: 50ms, 100ms, ..., max 1000ms
        return Math.min(retries * 50, 1000)
      },
    },
  })

  client.on("error", (err) => {
    console.error("Redis Client Error:", err)
  })

  client.on("connect", () => {
    console.log("Connected to Redis")
  })

  if (!client.isOpen) {
    await client.connect()
  }

  return client
}

// Helper functions for common Redis operations
export async function setData(key: string, value: any, expireInSeconds?: number) {
  const redis = await getRedisClient()
  const serializedValue = JSON.stringify(value)

  if (expireInSeconds) {
    await redis.setEx(key, expireInSeconds, serializedValue)
  } else {
    await redis.set(key, serializedValue)
  }
}

export async function getData<T = any>(key: string): Promise<T | null> {
  const redis = await getRedisClient()
  const data = await redis.get(key)
  return data ? (JSON.parse(data) as T) : null
}

export async function deleteData(key: string) {
  const redis = await getRedisClient()
  return await redis.del(key)
}

export async function getAllKeys(pattern: string) {
  const redis = await getRedisClient()
  return await redis.keys(pattern)
}

export async function addToList(key: string, value: any) {
  const redis = await getRedisClient()
  return await redis.rPush(key, JSON.stringify(value))
}

export async function getList<T = any>(key: string): Promise<T[]> {
  const redis = await getRedisClient()
  const list = await redis.lRange(key, 0, -1)
  return list.map((item: string) => JSON.parse(item) as T)
}

export async function addToSet(key: string, value: any) {
  const redis = await getRedisClient()
  return await redis.sAdd(key, JSON.stringify(value))
}

export async function getSet<T = any>(key: string): Promise<T[]> {
  const redis = await getRedisClient()
  const set = await redis.sMembers(key)
  return set.map((item: string) => JSON.parse(item) as T)
}

export async function incrementCounter(key: string) {
  const redis = await getRedisClient()
  return await redis.incr(key)
}

export async function getCounter(key: string) {
  const redis = await getRedisClient()
  const count = await redis.get(key)
  return count ? Number.parseInt(count) : 0
}

// Close Redis connection
export async function closeRedisConnection() {
  if (client) {
    await client.quit()
    client = null
    console.log("Redis connection closed")
  }
}
