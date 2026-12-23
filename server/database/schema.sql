CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL PRIMARY KEY,
    user_name VARCHAR(20),
    mail TEXT NOT NULL
    blob_url TEXT NOT NULL, -- URL retournée par Vercel Blob
    blob_pathname TEXT NOT NULL, -- clé dans le store (pour delete/get)
    passwords TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT now ()
);

CREATE TABLE IF NOT EXISTS form_user (
    form_id SERIAL PRIMARY KEY,
    form_name VARCHAR(500) NOT NULL,
    form_contents JSONB,
    user_id INT NOT NULL,
    CONSTRAINT fk_form_user FOREIGN KEY (user_id) REFERENCES users (user_id)
);

CREATE TABLE IF NOT EXISTS characters (
    character_id SERIAL PRIMARY KEY,
    character_name VARCHAR(200) NOT NULL,
    character_personality TEXT,
    character_bio TEXT,
    character_dialogue TEXT,
    user_id INT NOT NULL,
    form_id INT NOT NULL,
    CONSTRAINT fk_character_user FOREIGN KEY (user_id) REFERENCES users (user_id),
    CONSTRAINT fk_character_form FOREIGN KEY (form_id) REFERENCES form_user (form_id)
);
