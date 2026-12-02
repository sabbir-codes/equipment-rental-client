import dns from "node:dns";

/**
 * Optional DNS override for mongodb+srv:// lookups on networks whose local resolver
 * refuses SRV queries (querySrv ECONNREFUSED). Set DNS_SERVERS="8.8.8.8,1.1.1.1".
 */
if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(",").map((s) => s.trim()).filter(Boolean));
  console.log(`[dns] using DNS servers: ${dns.getServers().join(", ")}`);
}
