import { Trie } from "@nomicfoundation/ethereumjs-trie";
import { Account, Address } from "@nomicfoundation/ethereumjs-util";

import { GenesisAccount } from "../node-types";

import { makeAccount } from "./makeAccount";

export async function makeStateTrie(
  genesisAccounts: GenesisAccount[],
  precompileAddresses: string[]
) {
  const stateTrie = new Trie({ useKeyHashing: true });

  for (const acc of genesisAccounts) {
    const { address, account } = makeAccount(acc);
    await stateTrie.put(address.toBytes(), account.serialize());
  }

  // Mimic precompiles activation
  for (const precompileAddress of precompileAddresses) {
    await stateTrie.put(
      Address.fromString(`0x${precompileAddress}`).toBytes(),
      new Account().serialize()
    );
  }

  return stateTrie;
}
