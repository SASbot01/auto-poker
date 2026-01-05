import initSqlJs from "sql.js";
import fs from "fs";
import path from "path";

const dbPath = path.resolve(process.cwd(), "poker.db");
let db = null;

export async function initDb() {
    const SQL = await initSqlJs();

    // Cargar DB existente o crear nueva
    let buffer = null;
    if (fs.existsSync(dbPath)) {
        buffer = fs.readFileSync(dbPath);
    }

    db = new SQL.Database(buffer);

    // Ejecutar schema
    const schemaPath = path.resolve(process.cwd(), "src", "schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf-8");
    db.run(schema);

    // Guardar DB al disco
    saveDb();
}

export function saveDb() {
    if (db) {
        const data = db.export();
        fs.writeFileSync(dbPath, data);
    }
}

export function getDb() {
    return db;
}

// Wrapper para prepare que funciona con sql.js
export function prepare(sql) {
    return {
        run: (...params) => {
            const stmt = db.prepare(sql);
            stmt.bind(params);
            stmt.step();
            const lastId = db.exec("SELECT last_insert_rowid() as id")[0]?.values[0]?.[0];
            stmt.free();
            saveDb();
            return { lastInsertRowid: lastId };
        },
        get: (...params) => {
            const stmt = db.prepare(sql);
            stmt.bind(params);
            const result = stmt.step() ? stmt.getAsObject() : null;
            stmt.free();
            return result;
        },
        all: (...params) => {
            const stmt = db.prepare(sql);
            stmt.bind(params);
            const results = [];
            while (stmt.step()) {
                results.push(stmt.getAsObject());
            }
            stmt.free();
            return results;
        }
    };
}
