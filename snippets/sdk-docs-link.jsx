// Keep the task-level JavaScript SDK guide and reference links together.
export const SdkDocsLink = ({ pages }) => {
  const docs = {
    "guides/01-connect-and-fund": "Connect and fund an account",
    "guides/02-send-a-payment": "Send a payment",
    "guides/03-issue-an-asset": "Issue an asset",
    "guides/04-query-and-stream": "Query and stream data",
    "guides/05-handle-errors": "Handle errors",
    "guides/06-invoke-a-contract": "Invoke a contract",
    "guides/07-contract-auth": "Contract authorization",
    "reference/contracts-bindings": "Contract bindings reference",
    "reference/contracts-client": "Contract client reference",
    "reference/core-xdr": "XDR reference",
    "reference/core-soroban-primitives": "Soroban primitives reference",
    "reference/network-rpc": "RPC reference",
    "reference/network-horizon": "Horizon reference",
    "reference/seps-toml": "Stellar TOML reference",
    "reference/seps-webauth": "Web authentication reference",
    "reference/core-transactions": "Transactions reference",
  };
  const paths = (Array.isArray(pages) ? pages : [pages]).filter((path) =>
    Object.hasOwn(docs, path),
  );
  if (paths.length === 0) return null;

  return (
    <p>
      <strong>JavaScript SDK docs:</strong>{" "}
      {paths.map((path, index) => (
        <span key={path}>
          {index > 0 && ", "}
          <a href={`https://stellar.github.io/js-stellar-sdk/${path}/`}>
            {docs[path]}
          </a>
        </span>
      ))}
    </p>
  );
};
