export default {
  testEnvironment: "node",
  injectGlobals: true, // Enable automatic global variables like 'test' and 'expect'
  transform: {
    "^.+\\.(js|mjs|cjs)$": ["@swc/jest"]
  },
  setupFilesAfterEnv: ["./tests/setup.js"], //ejecutar antes de las pruebas
  transformIgnorePatterns: [
    "/node_modules/(?!(uuid|@?esm-packages)/)" // transforma uuid, ignora el resto de node_modules
  ]
};