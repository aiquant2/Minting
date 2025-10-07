{-# LANGUAGE DataKinds             #-}
{-# LANGUAGE DeriveAnyClass        #-}
{-# LANGUAGE DeriveGeneric         #-}
{-# LANGUAGE MultiParamTypeClasses #-}
{-# LANGUAGE NoImplicitPrelude     #-}
{-# LANGUAGE OverloadedStrings     #-}
{-# LANGUAGE ScopedTypeVariables   #-}
{-# LANGUAGE TemplateHaskell       #-}
{-# LANGUAGE TypeApplications      #-}
{-# LANGUAGE TypeFamilies          #-}
{-# LANGUAGE TypeOperators         #-}

module FT.Compiler (writeFTPolicy) where

-- Prelude
import qualified Prelude
import Prelude (IO, FilePath, Show(..), ($), (>>=))
import qualified PlutusTx

-- Cardano / Plutus
import Cardano.Api (
    writeFileTextEnvelope,
    FileError,
    PlutusScriptVersion(PlutusScriptV2),
    Script(PlutusScript),
  )
import Cardano.Api.Shelley (PlutusScript(..), PlutusScriptV2(..))
import Codec.Serialise (serialise)
import qualified Data.ByteString.Lazy as LBS
import qualified Data.ByteString.Short as SBS
import System.Directory (createDirectoryIfMissing)
import System.FilePath (takeDirectory)

-- Plutus Ledger
import Plutus.V2.Ledger.Api (
    MintingPolicy,
    ScriptContext(..),
    mkMintingPolicyScript,
    TxInfo(..),
    unMintingPolicyScript,
    PubKeyHash,
    BuiltinData,
    unsafeFromBuiltinData
  )
import Plutus.V2.Ledger.Contexts (txSignedBy)   -- ✅ import this

import PlutusTx (compile)
import PlutusTx.Prelude hiding (($))
import PlutusTx.Builtins (BuiltinData)

--------------------------------------------------------------------------------
-- Minting Policy
--------------------------------------------------------------------------------

{-# INLINABLE mkFTPolicy #-}
mkFTPolicy :: PubKeyHash -> BuiltinData -> BuiltinData -> ()
mkFTPolicy pkh _redeemer ctxRaw =
    let
        ctx :: ScriptContext
        ctx = unsafeFromBuiltinData ctxRaw
        info :: TxInfo
        info = scriptContextTxInfo ctx
    in
        if txSignedBy info pkh
           then ()
           else traceError "Not signed by required PubKeyHash"

policy :: PubKeyHash -> MintingPolicy
policy pkh = mkMintingPolicyScript $
    $$(compile [|| \pkh' -> mkFTPolicy pkh' ||])
    `PlutusTx.applyCode`
    PlutusTx.liftCode pkh

--------------------------------------------------------------------------------
-- Write Policy to File
--------------------------------------------------------------------------------

writePolicy :: FilePath -> MintingPolicy -> IO (Prelude.Either (FileError ()) ())
writePolicy file pol = do
    createDirectoryIfMissing True (takeDirectory file)
    let serialized = serialise (unMintingPolicyScript pol)
    let strictBytes = LBS.toStrict serialized
    let sbs = SBS.toShort strictBytes
    let script = PlutusScript PlutusScriptV2 (PlutusScriptSerialised sbs)
    result <- writeFileTextEnvelope file Nothing script
    case result of
        Prelude.Left err -> do
            Prelude.putStrLn ("❌ Error: " Prelude.<> Prelude.show err)
            return (Prelude.Left err)
        Prelude.Right () -> do
            Prelude.putStrLn ("✅ Minting policy written to: " Prelude.<> file)
            return (Prelude.Right ())

--------------------------------------------------------------------------------
-- Entry Point
--------------------------------------------------------------------------------

-- Replace this with your actual PubKeyHash (from your wallet)
myPKH :: PubKeyHash
myPKH = "bc61c25a047d2e69b57457fbbef1c5aba0e14b1bd4dbbdabe605dc68" -- sample hex

writeFTPolicy :: IO (Prelude.Either (FileError ()) ())
writeFTPolicy = writePolicy "output/ft-policy.plutus" (policy myPKH)
