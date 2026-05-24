module.exports = {
  apps: [
    {
      name: "movex-api",
      cwd: "./apps/api",
      script: "dist/server.js",
      instances: "max",
      exec_mode: "cluster",
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};

