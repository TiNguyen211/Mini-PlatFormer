<h1> Mini Platformer </h1>

<h2> Giới thiệu </h2> 

- Mini Platformer là game 2D đơn giản viết bằng JavaScript.
- Người chơi điều khiển nhân vật nhảy qua bẫy, chạm cờ để qua màn.  
- Mục tiêu: luyện tập vòng lặp game, va chạm và trọng lực.

<h2> Cách chơi </h2>

- ← / → : Di chuyển trái phải
- ↑ : Nhảy
- R hoặc nút Restart để chơi lại
- Tránh bẫy và đến cờ để thắng

<h2> Tính năng </h2>

- 3 màn chơi với bẫy: gai, nền sập, fake block, spike rơi, trap di chuyển
- Có trọng lực, va chạm, restart và hiển thị khi chết/thắng
- “NOOB” khi chết, “Nice Try” khi thắng


<h2> Giải thích ngắn </h2>

- Dùng `requestAnimationFrame` → game mượt
- Có `player.dy` để mô phỏng gia tốc rơi
- Tách file Control.js giúp dễ tái sử dụng
