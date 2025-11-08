-- Insertar un usuario de prueba
INSERT INTO usuarios (nombre, apellido, dni, email, telefono, password) 
VALUES ('Maria', 'Gonzalez', '12345678', 'demo@huellitas.com', '123456789', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Insertar mascotas de ejemplo
INSERT INTO mascotas (nombre, especie, raza, fecha_nacimiento, peso, id_propietario) 
VALUES 
('Max', 'Perro', 'Labrador', '2020-05-15', 25.5, 1),
('Luna', 'Gato', 'Siamés', '2021-02-20', 4.2, 1);

-- Insertar historias clínicas de ejemplo
INSERT INTO historias_clinicas (id_mascota, fecha_consulta, motivo_consulta, diagnostico, tratamiento, observaciones, veterinario) 
VALUES 
(1, '2023-10-01', 'Control anual y vacunación', 'Saludable', 'Vacuna múltiple y antiparasitario', 'Mascota en buen estado general', 'Dr. Rodriguez'),
(1, '2023-11-15', 'Cojeera pata trasera derecha', 'Esguince grado I', 'Reposo y antiinflamatorio por 5 días', 'Mejoría notable a las 48 horas', 'Dra. Martinez'),
(2, '2023-09-10', 'Desparasitación y chequeo', 'Saludable', 'Antiparasitario interno', 'Peso adecuado, pelaje brillante', 'Dr. Rodriguez');