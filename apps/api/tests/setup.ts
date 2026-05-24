process.env.NODE_ENV = "test";
process.env.DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://movex:movex@localhost:5432/movex_test";
process.env.JWT_SECRET = process.env.JWT_SECRET ?? "test-access-secret-test-access-secret";
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ?? "test-refresh-secret-test-refresh-secret";
