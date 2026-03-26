module.exports = {
  networks: {
    hardhat: {
      customPrecompiles: [
        {
          address: "0x0000000000000000000000000000000000000100",
          function: ({ data }) => ({
            executionGasUsed: 7n,
            returnValue: Uint8Array.from(data),
          }),
        },
      ],
    },
  },
  solidity: "0.8.24",
};
