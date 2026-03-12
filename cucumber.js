module.exports = {
  default: {
    require: ["steps/*.ts"],
    format: ["progress"],
    requireModule: ["ts-node/register"],
    timeout: 30 * 1000  // 30 seconds
  }
};