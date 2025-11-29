/**
 * CAPA DE ABSTRACCIÓN DE BASE DE DATOS
 * Transforma Google Sheets en una DB relacional
 */

const DB = {
    SPREADSHEET_ID: PropertiesService.getScriptProperties().getProperty('DB_SPREADSHEET_ID'),

    /**
     * Obtener Sheet por nombre
     */
    getSheet: function (sheetName) {
        const ss = SpreadsheetApp.openById(this.SPREADSHEET_ID);
        return ss.getSheetByName(sheetName);
    },

    /**
     * SELECT - Obtener todos los registros
     */
    findAll: function (sheetName) {
        const sheet = this.getSheet(sheetName);
        const data = sheet.getDataRange().getValues();
        const headers = data[0];
        const rows = data.slice(1);

        return rows.map(row => {
            const obj = {};
            headers.forEach((header, i) => {
                obj[header] = row[i];
            });
            return obj;
        });
    },

    /**
     * SELECT WHERE - Buscar por condición
     */
    findWhere: function (sheetName, field, value) {
        const all = this.findAll(sheetName);
        return all.filter(row => row[field] === value);
    },

    /**
     * SELECT ONE - Buscar un solo registro
     */
    findOne: function (sheetName, field, value) {
        const results = this.findWhere(sheetName, field, value);
        return results.length > 0 ? results[0] : null;
    },

    /**
     * INSERT - Agregar nuevo registro
     */
    insert: function (sheetName, data) {
        const sheet = this.getSheet(sheetName);
        const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

        const row = headers.map(header => data[header] || '');
        sheet.appendRow(row);

        return data;
    },

    /**
     * UPDATE - Actualizar registro existente
     */
    update: function (sheetName, idField, idValue, updates) {
        const sheet = this.getSheet(sheetName);
        const data = sheet.getDataRange().getValues();
        const headers = data[0];
        const idIndex = headers.indexOf(idField);

        for (let i = 1; i < data.length; i++) {
            if (data[i][idIndex] === idValue) {
                headers.forEach((header, colIndex) => {
                    if (updates[header] !== undefined) {
                        sheet.getRange(i + 1, colIndex + 1).setValue(updates[header]);
                    }
                });
                return true;
            }
        }
        return false;
    },

    /**
     * DELETE - Eliminar registro
     */
    delete: function (sheetName, idField, idValue) {
        const sheet = this.getSheet(sheetName);
        const data = sheet.getDataRange().getValues();
        const headers = data[0];
        const idIndex = headers.indexOf(idField);

        for (let i = 1; i < data.length; i++) {
            if (data[i][idIndex] === idValue) {
                sheet.deleteRow(i + 1);
                return true;
            }
        }
        return false;
    }
};

/**
 * EJEMPLOS DE USO
 */

// Obtener todos los usuarios
function getAllUsers() {
    console.log(DB.findAll('users'));
    console.log(DB.findAll('products'));
    return DB.findAll('users');
}

// Buscar usuario por email
function getUserByEmail(email) {
    return DB.findOne('users', 'email', email);
}

// Crear nuevo usuario
function createUser(email, password, nombre, rol = 'user') {
    const userId = 'u' + Utilities.getUuid().substring(0, 8);
    const passwordHash = hashPassword(password);

    return DB.insert('users', {
        id: userId,
        email: email,
        password_hash: passwordHash,
        nombre: nombre,
        rol: rol,
        created_at: new Date().toISOString()
    });
}

// Actualizar usuario
function updateUser(userId, updates) {
    return DB.update('users', 'id', userId, updates);
}

// Eliminar usuario
function deleteUser(userId) {
    return DB.delete('users', 'id', userId);
}
