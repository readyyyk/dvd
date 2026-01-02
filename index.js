// @ts-check

/** @param {[number, number, number]} trait */
const color = (trait) => `#${trait.map(x => x.toString(16).length === 1 ? `0${x.toString(16)}` : x.toString(16)).join("")}`;

const COLOR_OFFSET = 70;
/** @returns {[number, number, number]} */
const newColor = () => [Math.floor(Math.random() * (255 - COLOR_OFFSET) + COLOR_OFFSET), Math.floor(Math.random() * (255 - COLOR_OFFSET) + COLOR_OFFSET), Math.floor(Math.random() * (255 - COLOR_OFFSET) + COLOR_OFFSET)];


// consts
const SCREEN_WIDTH = document.body.offsetWidth;
const SCREEN_HEIGHT = document.body.offsetHeight;

const WIDTH = 400;
const HEIGHT = 150;

const SPEED = 4;

/** @type {[number, number, number]} */
const bg = [0,0,0];

let COLOR = newColor();

/** @type {HTMLCanvasElement | null} */
const cvs = document.querySelector("#cvs");
if (!cvs) {
    throw new Error("cvs is null");
}
cvs.width = SCREEN_WIDTH;
cvs.height = SCREEN_HEIGHT;

const ctx = cvs.getContext("2d");
if (!ctx) {
    throw new Error("ctx is null");
}

const pos = { x: Math.random() * (SCREEN_WIDTH - WIDTH), y: Math.random() * (SCREEN_HEIGHT - HEIGHT) };
const dir = { x: Math.random() > 0.5, y: Math.random() > 0.5 };

let COUNTER = 0;

const getCheckCorner = (x, y) => (Math.floor(x) < 0 && Math.floor(y) < 0)
     || (Math.floor(x) < 0 && Math.floor(y) > SCREEN_HEIGHT - HEIGHT)
     || (Math.floor(x) > SCREEN_WIDTH - WIDTH && Math.floor(y) < 0)
     || (Math.floor(x) > SCREEN_WIDTH - WIDTH && Math.floor(y) > SCREEN_HEIGHT - HEIGHT);

const updCorner = () => {
    let i = 0;
    COLOR = newColor();
    let [x, y, dirX, dirY] = [pos.x, pos.y, dir.x, dir.y];
    
    x += dirX ? SPEED : -SPEED;
    y += dirY ? SPEED : -SPEED;

    while (!(getCheckCorner(x, y))) {
        const moveX = dirX ? SPEED : -SPEED;
        const moveY = dirY ? SPEED : -SPEED;
        
        const cntX = dirX 
            ? Math.ceil((SCREEN_WIDTH - WIDTH - x) / SPEED)
            : Math.ceil(x / SPEED);

        const cntY = dirY 
            ? Math.ceil((SCREEN_HEIGHT - HEIGHT - y) / SPEED)
            : Math.ceil(y / SPEED);

        if (cntX < cntY) {
            x += cntX * moveX;
            y += cntX * moveY;
            dirX = !dirX;
        } else if (cntY < cntX) {
            x += cntY * moveX;
            y += cntY * moveY;
            dirY = !dirY;
        } else {
            x += cntX * moveX;
            y += cntY * moveY;
        }
        
        if (i > 300) {
            pos.x += dir.x ? Math.random() * 3 : -Math.random() * 3;
            pos.y += dir.y ? Math.random() * 3 : -Math.random() * 3;
            console.log('hack')
            return updCorner();
        }
        
        i++;
    }
    return i;
}


const frame = () => {
    ctx.fillStyle = color(bg);
    ctx.fillRect(0,0, SCREEN_WIDTH, SCREEN_HEIGHT);

    ctx.fillStyle = color(COLOR);
    ctx.fillRect(pos.x, pos.y, WIDTH, HEIGHT);

    ctx.fillStyle = color([255, 255, 255]);
    ctx.font = "bold 16px sans-serif"
    ctx.fillText(String(COUNTER), SCREEN_WIDTH / 2, 20);

    if (pos.x < 0) { dir.x = !dir.x; COUNTER--; }
    if (pos.y < 0) { dir.y = !dir.y; COUNTER--; }
    if (pos.x + WIDTH > SCREEN_WIDTH) { dir.x = !dir.x; COUNTER--; }
    if (pos.y + HEIGHT > SCREEN_HEIGHT) { dir.y = !dir.y; COUNTER--; }

    if (getCheckCorner(pos.x, pos.y)) {
        COUNTER = updCorner();
    }

    pos.x += dir.x ? SPEED : -SPEED;
    pos.y += dir.y ? SPEED : -SPEED;

    requestAnimationFrame(frame);
}

COUNTER = updCorner();
requestAnimationFrame(frame);
