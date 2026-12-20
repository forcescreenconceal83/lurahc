// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createClient } from "../database/runtimeClient";
import { getPrimaryDatabaseUrl } from "../database/fileDatabase";
import { initializeAdvancedSettings } from "../services/advancedSettingsService";

const db = createClient({ url: getPrimaryDatabaseUrl() });
try { await initializeAdvancedSettings(db); }
finally { db.close(); }
