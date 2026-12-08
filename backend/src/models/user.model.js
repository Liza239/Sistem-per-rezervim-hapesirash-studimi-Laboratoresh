// modeli i entitetit user
class user {
    constructor(id, emri, mbiemri, email) {
        this.id = id;
        this.emri = emri;
        this.mbiemri = mbiemri;
        this.email = email;
    }
}

module.exports = user;