const Migrations = artifacts.require('./Migrations.sol');
const OneSplit = artifacts.require('./OneSplit.sol');

module.exports = function (deployer) {
    deployer.deploy(Migrations, { overwrite: true });
    deployer.deploy(OneSplit, { overwrite: true });
};