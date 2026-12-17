const BetterSqlite3 = require('better-sqlite3');

function normalize(sql, parameters) {
  if (!parameters || Array.isArray(parameters) || typeof parameters !== 'object') {
    return [sql, parameters || []];
  }
  const names = [];
  const normalizedSql = sql.replace(/\$([A-Za-z0-9_]+)/g, (_match, name) => {
    names.push(name);
    return '?';
  });
  const values = names.map((name) => parameters[`$${name}`] ?? parameters[name]);
  return [normalizedSql, values];
}

class Database {
  constructor(filename, _mode, callback) {
    try {
      this.db = new BetterSqlite3(filename === ':memory:' ? ':memory:' : filename);
      this.filename = filename;
      if (callback) process.nextTick(callback);
    } catch (error) {
      if (callback) process.nextTick(() => callback(error));
    }
  }

  serialize(callback) {
    callback();
  }

  configure() {}

  exec(sql, callback) {
    try {
      this.db.exec(sql);
      if (callback) callback(null);
    } catch (error) {
      if (callback) callback(error);
    }
  }

  all(sql, parameters, callback) {
    if (typeof parameters === 'function') {
      callback = parameters;
      parameters = [];
    }
    try {
      [sql, parameters] = normalize(sql, parameters);
      const statement = this.db.prepare(sql);
      if (!statement.reader) {
        const result = Array.isArray(parameters)
          ? statement.run(...parameters)
          : parameters && Object.keys(parameters).length
            ? statement.run(parameters)
            : statement.run();
        callback.call(
          { lastID: Number(result.lastInsertRowid), changes: Number(result.changes) },
          null,
          [],
        );
        return;
      }
      const rows = Array.isArray(parameters)
        ? statement.all(...parameters)
        : parameters && Object.keys(parameters).length
          ? statement.all(parameters)
          : statement.all();
      callback.call({}, null, rows);
    } catch (error) {
      callback(error);
    }
  }

  run(sql, parameters, callback) {
    if (typeof parameters === 'function') {
      callback = parameters;
      parameters = [];
    }
    try {
      [sql, parameters] = normalize(sql, parameters);
      const statement = this.db.prepare(sql);
      const result = Array.isArray(parameters)
        ? statement.run(...parameters)
        : parameters && Object.keys(parameters).length
          ? statement.run(parameters)
          : statement.run();
      if (callback) {
        callback.call(
          { lastID: Number(result.lastInsertRowid), changes: Number(result.changes) },
          null,
        );
      }
    } catch (error) {
      if (callback) callback(error);
    }
  }

  get(sql, parameters, callback) {
    if (typeof parameters === 'function') {
      callback = parameters;
      parameters = [];
    }
    try {
      [sql, parameters] = normalize(sql, parameters);
      const statement = this.db.prepare(sql);
      const row = Array.isArray(parameters)
        ? statement.get(...parameters)
        : parameters && Object.keys(parameters).length
          ? statement.get(parameters)
          : statement.get();
      callback(null, row);
    } catch (error) {
      callback(error);
    }
  }

  close(callback) {
    try {
      this.db.close();
      if (callback) callback(null);
    } catch (error) {
      if (callback) callback(error);
    }
  }
}

module.exports = {
  Database,
  OPEN_READWRITE: 2,
  OPEN_CREATE: 4,
};
