document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('user').value.trim();
    const pass = document.getElementById('pass').value.trim();
    const mensaje = document.getElementById('mensaje');

    
    if (user === "Arif" && pass === "2468") {
        localStorage.setItem('usuario', user);
        
        window.location.href = "taquitos.html";
    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos.";
        mensaje.style.color = "brown";
    }
});
 


