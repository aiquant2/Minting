// import { Lucid, Blockfrost } from "lucid-cardano";

// const BLOCKFROST_KEY = "preprod8Z6zi3DPfkbN32xpZPmzBUGaMLobSEU0"; // Blockfrost API key
// const NETWORK = "Preprod"; // "Mainnet" for production

// // ✅ Initialize Lucid with Blockfrost
// async function initLucid() {
//   return await Lucid.new(
//     new Blockfrost(`https://cardano-preprod.blockfrost.io/api/v0`, BLOCKFROST_KEY),
//     NETWORK
//   );
// }

// // ✅ Mint Fungible Token (with generated wallet)
// export async function mintFT() {

//   // If you want to use an existing seed phrase:
//   const existingMnemonic =
//     "rack treat captain embark grain round stem lonely transfer punch exhibit toilet among barrel suffer mystery elevator modify misery senior estate shift bundle impose";

//  const lucid = await initLucid();

//   lucid.selectWalletFromSeed(existingMnemonic);

//     const address = await lucid.wallet.address();

// const pkh = lucid.utils.getAddressDetails(address).paymentCredential?.hash;
// console.log("PKH:", pkh);
//   const policyId = "e018a9c720f129684782ff50c74033aed3c89ba6b2ddc3ae80ba0040";

//   const assetName = "GauravToken"; // Token name
//   const amount = 1000n; // Mint 1000 tokens

//   // Build transaction
//   const tx = await lucid
//     .newTx()
//     .mintAssets({ [`${policyId}.${assetName}`]: amount })
//     .attachMintingPolicy(policy)
//     .complete();

//   // Sign with wallet
//   const signedTx = await tx.sign().complete();
//   const txHash = await signedTx.submit();

//   console.log("Transaction Hash:", txHash);

//   return { txHash, policyId, assetName, amount, address };
// }

// mintFT();

// import { Lucid, Blockfrost, fromText } from "lucid-cardano";
// import fs from "fs";

// const BLOCKFROST_KEY = "preprod8Z6zi3DPfkbN32xpZPmzBUGaMLobSEU0";
// const NETWORK = "Preprod";

// async function initLucid() {
//   return await Lucid.new(
//     new Blockfrost("https://cardano-preprod.blockfrost.io/api/v0", BLOCKFROST_KEY),
//     NETWORK
//   );
// }

// export async function mintFT() {
//   const existingMnemonic =
//     "rack treat captain embark grain round stem lonely transfer punch exhibit toilet among barrel suffer mystery elevator modify misery senior estate shift bundle impose";

//   const lucid = await initLucid();
//   lucid.selectWalletFromSeed(existingMnemonic);

//   const address = await lucid.wallet.address();

//   // ✅ Load Plutus script from .plutus file
//   const rawPolicy = fs.readFileSync("./policy.plutus", "utf8");
//   const policy = lucid.utils.nativeScriptFromJson(JSON.parse(rawPolicy));

//   const policyId = lucid.utils.mintingPolicyToId(policy);

//   const assetName = fromText("GauravToken");
//   const amount = 1000n;

//   // ✅ Build transaction
//   const tx = await lucid
//     .newTx()
//     .mintAssets({ [policyId + assetName]: amount })
//     .attachMintingPolicy(policy)
//     .complete();

//   // ✅ Sign with wallet
//   const signedTx = await tx.sign().complete();
//   const txHash = await signedTx.submit();

//   console.log("✅ Transaction Hash:", txHash);
//   console.log("✅ Minted:", amount.toString(), "tokens of", policyId + assetName);

//   return { txHash, policyId, assetName, amount, address };
// }

// mintFT();

import { Lucid, Blockfrost, fromText, Data, Script } from "lucid-cardano";
import fs from "fs";

const BLOCKFROST_KEY = "preprod8Z6zi3DPfkbN32xpZPmzBUGaMLobSEU0";
const NETWORK = "Preprod";

async function initLucid() {
  return await Lucid.new(
    new Blockfrost(
      "https://cardano-preprod.blockfrost.io/api/v0",
      BLOCKFROST_KEY
    ),
    NETWORK
  );
}

export async function mintFT() {
  const existingMnemonic =
    "rack treat captain embark grain round stem lonely transfer punch exhibit toilet among barrel suffer mystery elevator modify misery senior estate shift bundle impose";

  const lucid = await initLucid();
  lucid.selectWalletFromSeed(existingMnemonic);

  const address = await lucid.wallet.address();

  // ✅ Load compiled Plutus V2 script
  // const rawPolicy = fs.readFileSync(
  //   "/home/gaurav-raj/Documents/ppbl2023-plutus-template/src/FT/output/ft-policy.plutus",
  //   "utf8"
  // );
  const mintingPolicy: Script = {
    type: "PlutusV2",
    script:
      "590819590816010000332323233223232323232323232323322323322323232323232222323253353235001222222222222533533355301312001321233001225335002210031001002501c25335333573466e3c04c0040a40a04d407800454074010840a4409cc8d400488008cccd5cd19b8735573aa0049000119910919800801801191919191919191919191919191999ab9a3370e6aae754031200023333333333332222222222221233333333333300100d00c00b00a00900800700600500400300233501601735742a01866a02c02e6ae85402ccd4058060d5d0a805199aa80d3ae501935742a012666aa034eb94064d5d0a80419a80b0119aba150073335501a02475a6ae854018c8c8c8cccd5cd19b8735573aa00490001199109198008018011919191999ab9a3370e6aae754009200023322123300100300233502e75a6ae854008c0bcd5d09aba2500223263203133573806806605e26aae7940044dd50009aba150023232323333573466e1cd55cea8012400046644246600200600466a05ceb4d5d0a80118179aba135744a004464c6406266ae700d00cc0bc4d55cf280089baa001357426ae8940088c98c80b4cd5ce01801781589aab9e5001137540026ae854014cd4059d71aba150043335501a020200135742a006666aa034eb88004d5d0a80118111aba135744a004464c6405266ae700b00ac09c4d5d1280089aba25001135744a00226ae8940044d5d1280089aba25001135744a00226ae8940044d5d1280089aba25001135573ca00226ea8004d5d0a80118091aba135744a004464c6403666ae7007807406440704c98c8068cd5ce2481214e6f74207369676e6564206279207265717569726564205075624b6579486173680001c135573ca00226ea8004c8004d5406088448894cd40044d400c88004884ccd401488008c010008ccd54c01c4800401401000448c88c008dd6000990009aa80c111999aab9f0012500a233500930043574200460066ae880080608c8c8cccd5cd19b8735573aa004900011991091980080180118071aba150023005357426ae8940088c98c8058cd5ce00c80c00a09aab9e5001137540024646464646666ae68cdc39aab9d5004480008cccc888848cccc00401401000c008c8c8c8cccd5cd19b8735573aa0049000119910919800801801180b9aba1500233500f016357426ae8940088c98c806ccd5ce00f00e80c89aab9e5001137540026ae854010ccd54021d728039aba150033232323333573466e1d4005200423212223002004357426aae79400c8cccd5cd19b875002480088c84888c004010dd71aba135573ca00846666ae68cdc3a801a400042444006464c6403a66ae7008007c06c0680644d55cea80089baa00135742a00466a016eb8d5d09aba2500223263201733573803403202a26ae8940044d5d1280089aab9e500113754002266aa002eb9d6889119118011bab00132001355015223233335573e0044a010466a00e66442466002006004600c6aae754008c014d55cf280118021aba200301613574200222440042442446600200800624464646666ae68cdc3a800a400046a00e600a6ae84d55cf280191999ab9a3370ea00490011280391931900919ab9c01501401000f135573aa00226ea800448488c00800c44880048c8c8cccd5cd19b875001480188c848888c010014c01cd5d09aab9e500323333573466e1d400920042321222230020053009357426aae7940108cccd5cd19b875003480088c848888c004014c01cd5d09aab9e500523333573466e1d40112000232122223003005375c6ae84d55cf280311931900819ab9c01301200e00d00c00b135573aa00226ea80048c8c8cccd5cd19b8735573aa004900011991091980080180118029aba15002375a6ae84d5d1280111931900619ab9c00f00e00a135573ca00226ea80048c8cccd5cd19b8735573aa002900011bae357426aae7940088c98c8028cd5ce00680600409baa001232323232323333573466e1d4005200c21222222200323333573466e1d4009200a21222222200423333573466e1d400d2008233221222222233001009008375c6ae854014dd69aba135744a00a46666ae68cdc3a8022400c4664424444444660040120106eb8d5d0a8039bae357426ae89401c8cccd5cd19b875005480108cc8848888888cc018024020c030d5d0a8049bae357426ae8940248cccd5cd19b875006480088c848888888c01c020c034d5d09aab9e500b23333573466e1d401d2000232122222223005008300e357426aae7940308c98c804ccd5ce00b00a80880800780700680600589aab9d5004135573ca00626aae7940084d55cf280089baa0012323232323333573466e1d400520022333222122333001005004003375a6ae854010dd69aba15003375a6ae84d5d1280191999ab9a3370ea0049000119091180100198041aba135573ca00c464c6401866ae7003c0380280244d55cea80189aba25001135573ca00226ea80048c8c8cccd5cd19b875001480088c8488c00400cdd71aba135573ca00646666ae68cdc3a8012400046424460040066eb8d5d09aab9e500423263200933573801801600e00c26aae7540044dd500089119191999ab9a3370ea00290021091100091999ab9a3370ea00490011190911180180218031aba135573ca00846666ae68cdc3a801a400042444004464c6401466ae7003403002001c0184d55cea80089baa0012323333573466e1d40052002200623333573466e1d40092000200623263200633573801201000800626aae74dd5000a4c2440042440022400292010350543100112323001001223300330020020014891cbc61c25a047d2e69b57457fbbef1c5aba0e14b1bd4dbbdabe605dc680001",
  };

  const policyId = lucid.utils.mintingPolicyToId(mintingPolicy);

  // 🔑 Keep assetName and metadata key consistent
  const assetNameDecoded = "gec"; // what wallets will display
  const assetName = fromText(assetNameDecoded);

  const amount = -100n;

  // ✅ CIP-25 metadata
  const metadata = {
    721: {
      [policyId]: {
        [assetNameDecoded]: {
          name: "gec",
          description: "GEC Fungible Token",
          ticker: "GEC",
          decimals: 4,
        },
      },
    },
  };
  // ✅ Build transaction (with redeemer)
  const tx = await lucid
    .newTx()
    .mintAssets({ [policyId + assetName]: amount }, Data.void()) // Data.void() = redeemer
    .attachMintingPolicy(mintingPolicy)
    .attachMetadata(721, metadata["721"])
    .addSigner(address)
    .complete();

  // ✅ Sign with wallet
  const signedTx = await tx.sign().complete();
  const txHash = await signedTx.submit();

  console.log("✅ Transaction Hash:", txHash);
  console.log(
    "✅ Minted:",
    amount.toString(),
    "tokens of",
    policyId + assetName
  );

  return { txHash, policyId, assetName, amount, address };
}

mintFT();
