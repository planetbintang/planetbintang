# Engine
Engine bertugas memetakan tipe pesan ke handler terdaftar, memvalidasi envelope, menerapkan timeout, dan mengubah exception menjadi error terstruktur. Handler harus idempotent bila operasi dapat diulang.
