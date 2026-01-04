const { encrypt, decrypt } = require('../utils/encryption');

module.exports = (req, res, next) => {
    // decrypt incoming
    if (req.body?.data) {
        try {
            req.body = decrypt(req.body.data);
        } catch (e) {
            return res.status(400).json({ error: 'Encryption error' });
        }
    }

    // encrypt outgoing
    const _json = res.json;
    res.json = function (body) {
        if (body) {
            try {
                return _json.call(this, { data: encrypt(body) });
            } catch (e) {
                console.error(e);
            }
        }
        return _json.call(this, body);
    };

    next();
};
