# Optional aggregate counter

Local counting is the default. The site runs independently of this directory.

To opt in later, create a Cloudflare D1 database and run schema.sql in its console. Deploy worker.mjs as a module Worker and bind the database as DB. Disable request logging, add rate limiting, and disclose the provider before enabling the counter. The hosting provider receives normal network metadata. The code stores daily counts only. The public POST route has no read API. Origin checks limit browser submissions but do not prevent forged counts. These are approximate event totals, never unique visitor estimates.

Set VITE_FORMA_COUNTER to the HTTPS Worker endpoint when running npm run build. Publish that build. Leaving it unset disables network counting. Use the D1 console for reports.

```sql
SELECT day,event,hits FROM totals ORDER BY day DESC, event;
```

To remove older totals, run the following statement in D1.

```sql
DELETE FROM totals WHERE day < date('now', '-29 days');
```
