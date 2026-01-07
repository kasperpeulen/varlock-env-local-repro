console.log("APP_ENV:", process.env.APP_ENV);
console.log("PORT:", process.env.PORT);
console.log("");

const expected = 3000;
const actual = Number(process.env.PORT);

if (actual === expected) {
  console.log("✅ .env.local is correctly overriding .env.[env]");
} else {
  console.log("❌ .env.local is NOT overriding .env.[env]");
  console.log(`   Expected PORT=${expected} (from .env.local)`);
  console.log(`   Actual PORT=${actual} (from .env.${process.env.APP_ENV})`);
}
