module.exports = {
  default: {
    require: [
      "./step-definitions/**/*.ts",
      "./support/**/*.ts"
    ],
    requireModule: ["ts-node/register"],
    paths: ["./features/**/*.feature"],
    format: ["progress", "summary"],
    timeout: 60000
  }
};

