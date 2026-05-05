const OneSplit = artifacts.require('OneSplit');

module.exports = async (deployer) => {
  await deployer.deploy(OneSplit);
};