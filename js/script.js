// Animación de entrada para las ramas
document.addEventListener('DOMContentLoaded', () => {
    const branches = document.querySelectorAll('.branch');

    branches.forEach((branch, index) => {
        branch.style.animationDelay = `${index * 0.2}s`;
    });

    // Hacer que los nodos sean interactivos
    const nodes = document.querySelectorAll('.node');

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            // Cerrar otros nodos
            nodes.forEach(n => {
                if (n !== node) {
                    n.classList.remove('active');
                }
            });

            // Toggle del nodo actual
            node.classList.toggle('active');
        });
    });

    // Animación de las líneas conectoras
    const lines = document.querySelectorAll('.line');
    lines.forEach((line, index) => {
        line.style.animationDelay = `${index * 0.3}s`;
    });

    // Efecto parallax suave al mover el mouse
    const mindMap = document.querySelector('.mind-map');

    mindMap.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { offsetWidth, offsetHeight } = mindMap;

        const xPos = (clientX / offsetWidth - 0.5) * 20;
        const yPos = (clientY / offsetHeight - 0.5) * 20;

        branches.forEach((branch, index) => {
            const speed = (index + 1) * 0.5;
            branch.style.transform = `translate(${xPos * speed}px, ${yPos * speed}px)`;
        });
    });

    // Resetear posición cuando el mouse sale
    mindMap.addEventListener('mouseleave', () => {
        branches.forEach(branch => {
            branch.style.transform = 'translate(0, 0)';
        });
    });

    // Animación de colores en las líneas
    let hue = 0;
    setInterval(() => {
        hue = (hue + 1) % 360;
        lines.forEach((line, index) => {
            const offset = index * 60;
            line.style.stroke = `hsla(${(hue + offset) % 360}, 70%, 60%, 0.5)`;
        });
    }, 50);
});

// Efecto de partículas flotantes (opcional)
function createFloatingParticles() {
    const mindMap = document.querySelector('.mind-map');

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 5px;
            height: 5px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${5 + Math.random() * 10}s infinite ease-in-out;
        `;
        mindMap.appendChild(particle);
    }
}

// Agregar animación de flotación
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
        }
    }
`;
document.head.appendChild(style);

createFloatingParticles();