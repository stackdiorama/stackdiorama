import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "../dist/Icons/index.js";
import { PostgreSQLIcon } from "../dist/Icons/PostgreSQLIcon.js";

const names = ["PostgreSQLIcon","MySQLIcon","RedisIcon","MongoDBIcon","MariaDBIcon","SQLiteIcon","SQLServerIcon","OracleIcon","CassandraIcon","ElasticsearchIcon","SupabaseIcon","FirebaseIcon","DynamoDBIcon","CockroachDBIcon","Neo4jIcon","SnowflakeIcon","BigQueryIcon","ClickHouseIcon","CouchDBIcon","InfluxDBIcon"];

describe("database icons", () => {
  it("exports all 20 per-file database icons, mono and original", () => {
    for (const name of names) {
      assert.equal(typeof icons[name], "function", name);
      const mono = renderToStaticMarkup(React.createElement(icons[name], { size: 24 }));
      const orig = renderToStaticMarkup(React.createElement(icons[name], { size: 24, variant: "original" }));
      assert.match(mono, /viewBox="[^"]+"/, name);
      assert.match(mono, /currentColor/, name);
      assert.match(orig, /#[0-9A-Fa-f]{6}/, name);
    }
    assert.equal(typeof PostgreSQLIcon, "function");
  });
});
