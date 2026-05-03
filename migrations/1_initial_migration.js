const Migrations = artifacts.require('./Migrations.sol');
const OneSplit = artifacts.require('./OneSplit.sol');
const Uniswap = artifacts.require('./Uniswap.sol');
const Sushi = artifacts.require('./Sushi.sol');
const Balancer = artifacts.require('./Balancer.sol');

const networkConfig = {
  kovan: {
    uniswapAddress: '0x...UniswapAddressOnKovan',
    sushiAddress: '0x...SushiAddressOnKovan',
    balancerAddress: '0x...BalancerAddressOnKovan',
  },
};

module.exports = function (deployer, network) {
  if (network === 'kovan') {
    deployer.then(async () => {
      await deployer.deploy(Migrations);
      await deployer.deploy(OneSplit);
      await deployer.deploy(Uniswap);
      await deployer.deploy(Sushi);
      await deployer.deploy(Balancer);

      const oneSplitInstance = await OneSplit.deployed();
      const uniswapInstance = await Uniswap.deployed();
      const sushiInstance = await Sushi.deployed();
      const balancerInstance = await Balancer.deployed();

      await oneSplitInstance.addExchange(uniswapInstance.address);
      await oneSplitInstance.addExchange(sushiInstance.address);
      await oneSplitInstance.addExchange(balancerInstance.address);
    });
  }
};