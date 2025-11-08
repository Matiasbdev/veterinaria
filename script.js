// Funcionalidad para el formulario de login
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    // Manejo del formulario de login
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Validación básica
            if (!email || !password) {
                alert('Por favor, completa todos los campos');
                return;
            }
            
            // Simulación de login exitoso
            alert('Inicio de sesión exitoso. Redirigiendo...');
            // Aquí normalmente redirigiríamos al usuario a su dashboard
        });
    }
    
    // Manejo del formulario de registro
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const apellido = document.getElementById('apellido').value;
            const dni = document.getElementById('dni').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validaciones
            if (!nombre || !apellido || !dni || !email || !telefono || !password || !confirmPassword) {
                alert('Por favor, completa todos los campos');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }
            
            if (!validarDNI(dni)) {
                alert('Por favor, ingresa un DNI válido');
                return;
            }
            
            if (!validarEmail(email)) {
                alert('Por favor, ingresa un email válido');
                return;
            }
            
            // Simulación de registro exitoso
            alert('Registro exitoso. Ahora puedes iniciar sesión.');
            window.location.href = 'index.html';
        });
    }
    
    // Función para validar DNI (ejemplo básico)
    function validarDNI(dni) {
        // En una aplicación real, aquí habría una validación más robusta
        return /^\d{8}$/.test(dni);
    }
    
    // Función para validar email
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
// Funcionalidad para el dashboard y búsqueda
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchResults = document.getElementById('searchResults');
    const patientHistory = document.getElementById('patientHistory');

    // Manejo de búsqueda de clientes
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = document.getElementById('searchTerm').value;
            
            if (searchTerm.length < 2) {
                alert('Por favor, ingresa al menos 2 caracteres para buscar');
                return;
            }
            
            searchClients(searchTerm);
        });
    }

    function searchClients(searchTerm) {
        searchResults.innerHTML = '<div class="loading">Buscando clientes...</div>';
        
        fetch('search.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: 'searchTerm=' + encodeURIComponent(searchTerm)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displaySearchResults(data.data);
            } else {
                searchResults.innerHTML = '<div class="no-results">Error en la búsqueda: ' + data.message + '</div>';
            }
        })
        .catch(error => {
            searchResults.innerHTML = '<div class="no-results">Error de conexión</div>';
            console.error('Error:', error);
        });
    }

    function displaySearchResults(clients) {
        if (clients.length === 0) {
            searchResults.innerHTML = '<div class="no-results">No se encontraron clientes</div>';
            return;
        }

        let html = '';
        clients.forEach(client => {
            html += `
                <div class="client-card">
                    <div class="client-info">
                        <div class="info-item">
                            <span class="info-label">Nombre completo</span>
                            <span class="info-value">${client.nombre} ${client.apellido}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">DNI</span>
                            <span class="info-value">${client.dni}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Email</span>
                            <span class="info-value">${client.email}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Teléfono</span>
                            <span class="info-value">${client.telefono}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Mascotas</span>
                            <span class="info-value">${client.total_mascotas || 0}</span>
                        </div>
                    </div>
                    <button class="btn-view-history" onclick="viewPatientHistory(${client.id})">
                        <i class="fas fa-file-medical"></i> Ver Historia Clínica
                    </button>
                </div>
            `;
        });
        
        searchResults.innerHTML = html;
    }

    // Función para ver historia clínica (disponible globalmente)
    window.viewPatientHistory = function(userId) {
        patientHistory.style.display = 'block';
        patientHistory.innerHTML = '<div class="loading">Cargando historia clínica...</div>';
        
        // Desplazarse a la sección de historia clínica
        patientHistory.scrollIntoView({ behavior: 'smooth' });
        
        fetch('patient_history.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: 'userId=' + userId
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayPatientHistory(data);
            } else {
                patientHistory.innerHTML = '<div class="no-results">Error al cargar historia clínica: ' + data.message + '</div>';
            }
        })
        .catch(error => {
            patientHistory.innerHTML = '<div class="no-results">Error de conexión</div>';
            console.error('Error:', error);
        });
    }

    function displayPatientHistory(data) {
        const cliente = data.cliente;
        const mascotas = data.mascotas;
        
        let html = `
            <div class="patient-header">
                <h2>Historia Clínica - ${cliente.nombre} ${cliente.apellido}</h2>
                <div class="client-basic-info">
                    <p><strong>DNI:</strong> ${cliente.dni} | <strong>Teléfono:</strong> ${cliente.telefono}</p>
                </div>
            </div>
        `;
        
        if (mascotas.length === 0) {
            html += '<div class="no-results">El cliente no tiene mascotas registradas</div>';
        } else {
            mascotas.forEach(mascotaData => {
                const mascota = mascotaData.mascota;
                const historial = mascotaData.historial;
                
                html += `
                    <div class="pet-section">
                        <div class="pet-header">
                            <h3 class="pet-name">${mascota.nombre}</h3>
                            <div class="pet-details">
                                <span class="info-label">${mascota.especie} - ${mascota.raza || 'Sin raza especificada'}</span>
                            </div>
                        </div>
                        <div class="pet-info">
                            <p><strong>Fecha de nacimiento:</strong> ${mascota.fecha_nacimiento || 'No especificada'} | <strong>Peso:</strong> ${mascota.peso ? mascota.peso + ' kg' : 'No registrado'}</p>
                        </div>
                `;
                
                if (historial.length === 0) {
                    html += '<div class="no-results">No hay consultas registradas para esta mascota</div>';
                } else {
                    historial.forEach(consulta => {
                        html += `
                            <div class="consultation-card">
                                <div class="consultation-date">
                                    <i class="fas fa-calendar-alt"></i> ${consulta.fecha_consulta}
                                    <span style="float: right;">Veterinario: ${consulta.veterinario || 'No especificado'}</span>
                                </div>
                                <div class="consultation-detail">
                                    <span class="detail-label">Motivo de consulta:</span> ${consulta.motivo_consulta || 'No especificado'}
                                </div>
                                <div class="consultation-detail">
                                    <span class="detail-label">Diagnóstico:</span> ${consulta.diagnostico || 'No especificado'}
                                </div>
                                <div class="consultation-detail">
                                    <span class="detail-label">Tratamiento:</span> ${consulta.tratamiento || 'No especificado'}
                                </div>
                                <div class="consultation-detail">
                                    <span class="detail-label">Observaciones:</span> ${consulta.observaciones || 'Ninguna'}
                                </div>
                            </div>
                        `;
                    });
                }
                
                html += '</div>';
            });
        }
        
        patientHistory.innerHTML = html;
    }
});
// Agregar estas funciones al script.js existente

// Función para manejar el login
function handleLogin(email, password) {
    // Mostrar loading
    const loginBtn = document.querySelector('.btn-login');
    const originalText = loginBtn.textContent;
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando sesión...';
    loginBtn.disabled = true;

    fetch('login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Redirigir al dashboard
            window.location.href = 'dashboard.html';
        } else {
            alert('Error: ' + data.message);
            // Restaurar botón
            loginBtn.textContent = originalText;
            loginBtn.disabled = false;
        }
    })
    .catch(error => {
        alert('Error de conexión');
        console.error('Error:', error);
        // Restaurar botón
        loginBtn.textContent = originalText;
        loginBtn.disabled = false;
    });
}

// Función para manejar el registro
function handleRegister(formData) {
    const registerBtn = document.querySelector('.btn-register');
    const originalText = registerBtn.textContent;
    registerBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registrando...';
    registerBtn.disabled = true;

    fetch('register_process.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Redirigir al dashboard
            window.location.href = 'dashboard.html';
        } else {
            alert('Error: ' + data.message);
            // Restaurar botón
            registerBtn.textContent = originalText;
            registerBtn.disabled = false;
        }
    })
    .catch(error => {
        alert('Error de conexión');
        console.error('Error:', error);
        // Restaurar botón
        registerBtn.textContent = originalText;
        registerBtn.disabled = false;
    });
}

// Actualizar el event listener del login en el DOMContentLoaded
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Validación básica
        if (!email || !password) {
            alert('Por favor, completa todos los campos');
            return;
        }
        
        handleLogin(email, password);
    });
}

// Actualizar el event listener del registro en el DOMContentLoaded
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const apellido = document.getElementById('apellido').value;
        const dni = document.getElementById('dni').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validaciones
        if (!nombre || !apellido || !dni || !email || !telefono || !password || !confirmPassword) {
            alert('Por favor, completa todos los campos');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }
        
        if (!validarDNI(dni)) {
            alert('Por favor, ingresa un DNI válido (8 dígitos)');
            return;
        }
        
        if (!validarEmail(email)) {
            alert('Por favor, ingresa un email válido');
            return;
        }
        
        if (password.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        // Crear FormData
        const formData = new URLSearchParams();
        formData.append('nombre', nombre);
        formData.append('apellido', apellido);
        formData.append('dni', dni);
        formData.append('email', email);
        formData.append('telefono', telefono);
        formData.append('password', password);
        
        handleRegister(formData);
    });
}