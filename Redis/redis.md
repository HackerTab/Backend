Introduction to GTFS Data

GTFS is basically the standard format transit agencies use to publish schedules and stop locations, usually shipped as a zip of csv-like text files like stops, routes, trips, stop_times, calendar, and calendar_dates, plus realtime feeds for delays and vehicle positions. The biggest file is almost always stop_times because every stop on every trip gets a row.

For trip planning, you use it in layers. First you find nearby stops around the origin and destination, figure out which service_ids actually run on that day after exceptions, walk through the stop_times sequences for transfers or walking links, and then apply realtime delays on top.

Overview of Redis and MongoDB

Both are NoSQL, so you are not forced into rigid relational schemas or heavy multi-table SQL joins for every lookup, though they work very differently under the hood.

Redis is an in-memory data structure store, so reads are crazy fast and you get things like hashes, sorted sets, and geo indexes, though you pay for it in RAM. MongoDB is a document database storing BSON on disk with a working-set cache, compound indexes, 2dsphere geo queries, and aggregation pipelines, which is much easier when data is bigger than memory.

Benchmarking Criteria

To benchmark them properly for trip planning, I would look at P50, P95, and P99 latency, throughput under concurrent requests, memory and disk footprint per million stop_times rows, how fast you can swap feeds or push realtime patches, and operational overhead.

Synthetic benchmarks like raw SET/GET or single-collection scans lie a lot here. Real trip planning mixes radius checks, calendar filtering, ordered stop sequences, and constant updates, so you have to replay real origin-destination-time traffic.

Data Ingestion and Storage

Ingestion starts the same either way: validate IDs, normalize timestamps, and precompute active service dates. For Redis, you pipeline batches into geo keys for stops, hashes for routes and trips, and sorted sets scored by departure time. For MongoDB, you bulk-load collections or bucketed trip documents and build indexes after loading so you do not thrash writes.

storage comparison: Redis keeps data RAM-first with manual key modeling and denormalized sets, while MongoDB stores BSON documents on disk with embedded arrays or references and WiredTiger caching. Geospatial: Redis uses geo indexes, MongoDB uses GeoJSON 2dsphere indexes. Huge stop_times: Redis gets expensive fast in pure RAM, MongoDB handles multi-GB or TB feeds much more comfortably.

Query Performance

Redis is great for fast hop primitives, like pulling nearby stops, grabbing trips leaving a stop after a certain time, or reading prebuilt adjacency lists, while multi-transfer routing still mostly happens in app code. MongoDB is better when you want one query to combine geo radius, route type, active service, and stop_sequence ranges, even if deep graph walks are slower.

example: nearby stops within 500m of a coordinate.
example: next 10 departures from a stop after 08:15 for an active service.
example: remaining stops on a trip from stop_sequence k to the end.
example: merging realtime delay offsets into candidate departures.

Scalability and Efficiency

Redis scales with cluster sharding and keeps latency tight, until huge stop_times tables force aggressive pruning, TTLs, or way too much RAM. MongoDB scales reads with replica sets and capacity/writes with sharding, keeping cold schedules off memory.

For a large-scale trip planner, I would recommend MongoDB as the main store (ideally next to a real routing engine) with Redis only as a realtime and hot-cache layer. Pure Redis gets pricey at national scale, and pure MongoDB can get rough on P99s during heavy delay storms.

Practical Application

I would build a small Redis-backed trip planner API for next departures and simple one-transfer routes.

Load stops into a geo key, routes and trips into hashes, and per-stop boards into sorted sets scored by seconds since midnight. Precompute daily active service sets from calendar and calendar_dates. On a query, resolve nearby stops, intersect active services, pull the time window with ZRANGEBYSCORE, check direct trips first, and fall back to one-hop transfers. Run a worker that writes GTFS Realtime delays into short-TTL overlay hashes, then hit it with k6 or Locust to record latency and memory.

Conclusion

Redis gives you unbeatable latency and fits realtime overlays naturally, but RAM costs add up and you design a lot of relationships by hand. MongoDB gives you flexible documents, strong indexes, and disk-backed scale, though heavy write churn and raw graph traversal are weaker spots.

For future GTFS projects, I would pick MongoDB for primary storage and analytics plus Redis for realtime state and caching, unless it is a small single-city feed where sub-millisecond boards are the whole point.