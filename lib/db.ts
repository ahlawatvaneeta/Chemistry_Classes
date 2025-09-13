import oracledb from 'oracledb'

// Oracle database configuration
const dbConfig = {
  user: process.env.ORACLE_USER || 'your_username',
  password: process.env.ORACLE_PASSWORD || 'your_password',
  connectString: process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XE',
  poolMin: 2,
  poolMax: 10,
  poolIncrement: 1,
}

let pool: oracledb.Pool | null = null

export async function initializeDatabase() {
  try {
    if (!pool) {
      // Initialize Oracle client (only needed once)
      oracledb.initOracleClient()
      
      // Create connection pool
      pool = await oracledb.createPool(dbConfig)
      console.log('Oracle database pool created successfully')
    }
    return pool
  } catch (error) {
    console.error('Error initializing Oracle database:', error)
    throw error
  }
}

export async function getConnection() {
  try {
    if (!pool) {
      await initializeDatabase()
    }
    return await pool!.getConnection()
  } catch (error) {
    console.error('Error getting database connection:', error)
    throw error
  }
}

export async function closePool() {
  try {
    if (pool) {
      await pool.close()
      pool = null
      console.log('Oracle database pool closed')
    }
  } catch (error) {
    console.error('Error closing database pool:', error)
  }
}

// Database query helper function
export async function executeQuery(sql: string, binds: any[] = [], options: any = {}) {
  let connection
  try {
    connection = await getConnection()
    const result = await connection.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      autoCommit: true,
      ...options
    })
    return result
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  } finally {
    if (connection) {
      try {
        await connection.close()
      } catch (error) {
        console.error('Error closing connection:', error)
      }
    }
  }
}
