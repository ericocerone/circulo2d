/** @type {HTMLCanvasElement} */
const c = document.getElementById("myCanvas")
const ctx = c.getContext("2d")

// Variáveis para armazenar a largura e altura da tela
const width = c.width
const height = c.height

// Primeira iteração
const firstX = width/2 + 200 * Math.cos(0 * Math.PI/180)
const firstY = height/2 + 200 * Math.sin(0 * Math.PI/180)
ctx.beginPath()
ctx.moveTo(width/2, height/2)
ctx.lineTo(firstX, firstY)
ctx.stroke()
ctx.closePath()

// Segunda iteração
const secondX = width/2 + 200 * Math.cos(45 * Math.PI/180)
const secondY = height/2 + 200 * Math.sin(45 * Math.PI/180)
ctx.beginPath()
ctx.moveTo(width/2, height/2)
ctx.lineTo(secondX, secondY)
ctx.stroke()
ctx.closePath()

// Terceira iteração
const thirdX = width/2 + 200 * Math.cos(90 * Math.PI/180)
const thirdY = height/2 + 200 * Math.sin(90 * Math.PI/180)
ctx.beginPath()
ctx.moveTo(width/2, height/2)
ctx.lineTo(thirdX, thirdY)
ctx.stroke()
ctx.closePath()

// Agora vamos criar um círculo usando somente linhas
const centerX = width/2
const centerY = height/2
const radius = 200
ctx.beginPath()
for (let angle = 0; angle <= 360; angle=angle+45) {
    const x = centerX + radius * Math.cos(angle * Math.PI/180)
    const y = centerY + radius * Math.sin(angle * Math.PI/180)
    ctx.lineTo(x, y)
}
ctx.stroke()

