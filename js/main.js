document.addEventListener('DOMContentLoaded', () => {
    const bubbles = document.querySelectorAll('.bubble');
    
    bubbles.forEach((bubble) => {
        // 各バブルに専用のステータス（位置、速度）を持たせる
        let state = {
            x: Math.random() * (window.innerWidth - 300),
            y: Math.random() * (window.innerHeight - 300),
            dx: (Math.random() - 0.5) * 1.5, // 速度を少しだけ上げました
            dy: (Math.random() - 0.5) * 1.5
        };

        function moveBubble() {
            state.x += state.dx;
            state.y += state.dy;

            // 画面の端で跳ね返る（ピンクも逃がさない！）
            if (state.x < -100 || state.x > window.innerWidth - 200) state.dx *= -1;
            if (state.y < -100 || state.y > window.innerHeight - 200) state.dy *= -1;

            // GPUを使って動かすので、こっちの方が滑らかです
            bubble.style.transform = `translate(${state.x}px, ${state.y}px)`;

            requestAnimationFrame(moveBubble);
        }
        moveBubble();
    });
});