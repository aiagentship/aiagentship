"use client"

import { useEffect, useRef, useState, useCallback } from "react"

const GAME_WIDTH = 1000
const GAME_HEIGHT = 150
const GROUND_Y = 120
const GRAVITY = 0.8
const JUMP_FORCE = -14
const OBSTACLE_SPEED = 6
const SPAWN_INTERVAL = 1500

type Obstacle = {
  x: number
  type: "tree" | "rock" | "cactus"
  width: number
  height: number
}

type Coin = {
  x: number
  y: number
  collected: boolean
}

export function RunnerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover">("idle")
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)

  const playerRef = useRef({ y: GROUND_Y - 30, vy: 0, isJumping: false })
  const obstaclesRef = useRef<Obstacle[]>([])
  const coinsRef = useRef<Coin[]>([])
  const frameRef = useRef(0)
  const lastSpawnRef = useRef(0)
  const lastCoinSpawnRef = useRef(0)
  const animationRef = useRef<number | undefined>(undefined)

  const jump = useCallback(() => {
    if (!playerRef.current.isJumping && gameState === "playing") {
      playerRef.current.vy = JUMP_FORCE
      playerRef.current.isJumping = true
    }
  }, [gameState])

  const startGame = useCallback(() => {
    playerRef.current = { y: GROUND_Y - 30, vy: 0, isJumping: false }
    obstaclesRef.current = []
    coinsRef.current = []
    frameRef.current = 0
    lastSpawnRef.current = 0
    lastCoinSpawnRef.current = 0
    setScore(0)
    setGameState("playing")
  }, [])

  const drawBanana = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    ctx.save()
    ctx.translate(x, y)
    
    // Banana body - curved shape
    ctx.fillStyle = "#E8A317"
    ctx.beginPath()
    ctx.ellipse(0, 0, size * 0.8, size * 0.35, -0.3, 0, Math.PI * 2)
    ctx.fill()
    
    // Banana outline
    ctx.strokeStyle = "#1a1a1a"
    ctx.lineWidth = 2
    ctx.stroke()
    
    // Stem
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(size * 0.6, -size * 0.15, size * 0.15, size * 0.1)
    
    // Face - simple dot eyes
    ctx.fillStyle = "#1a1a1a"
    ctx.beginPath()
    ctx.arc(-size * 0.2, -size * 0.05, 2, 0, Math.PI * 2)
    ctx.arc(size * 0.1, -size * 0.08, 2, 0, Math.PI * 2)
    ctx.fill()
    
    ctx.restore()
  }

  const drawMoneyCoin = (ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) => {
    ctx.save()
    ctx.translate(x, y)
    
    // Floating animation
    const floatY = Math.sin(frame * 0.1) * 3
    ctx.translate(0, floatY)
    
    // Coin circle
    ctx.fillStyle = "#E8A317"
    ctx.strokeStyle = "#1a1a1a"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(0, 0, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    
    // Dollar sign
    ctx.fillStyle = "#FAF9F5"
    ctx.font = "bold 10px monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("$", 0, 1)
    
    ctx.restore()
  }

  const drawTree = (ctx: CanvasRenderingContext2D, x: number, height: number) => {
    // Trunk
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(x + 8, GROUND_Y - height, 8, height)
    
    // Foliage - triangular
    ctx.fillStyle = "#E8A317"
    ctx.beginPath()
    ctx.moveTo(x, GROUND_Y - height + 10)
    ctx.lineTo(x + 12, GROUND_Y - height - 25)
    ctx.lineTo(x + 24, GROUND_Y - height + 10)
    ctx.closePath()
    ctx.fill()
    
    ctx.beginPath()
    ctx.moveTo(x + 2, GROUND_Y - height + 20)
    ctx.lineTo(x + 12, GROUND_Y - height - 10)
    ctx.lineTo(x + 22, GROUND_Y - height + 20)
    ctx.closePath()
    ctx.fill()
  }

  const drawRock = (ctx: CanvasRenderingContext2D, x: number, width: number, height: number) => {
    ctx.fillStyle = "#1a1a1a"
    ctx.strokeStyle = "#E8A317"
    ctx.lineWidth = 2
    
    ctx.beginPath()
    ctx.moveTo(x, GROUND_Y)
    ctx.lineTo(x + 5, GROUND_Y - height)
    ctx.lineTo(x + width - 5, GROUND_Y - height)
    ctx.lineTo(x + width, GROUND_Y)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }

  const drawCactus = (ctx: CanvasRenderingContext2D, x: number, height: number) => {
    ctx.fillStyle = "#1a1a1a"
    ctx.strokeStyle = "#E8A317"
    ctx.lineWidth = 2
    
    // Main stem
    ctx.fillRect(x + 6, GROUND_Y - height, 8, height)
    ctx.strokeRect(x + 6, GROUND_Y - height, 8, height)
    
    // Left arm
    ctx.fillRect(x, GROUND_Y - height + 15, 6, 6)
    ctx.fillRect(x, GROUND_Y - height + 10, 6, 10)
    ctx.strokeRect(x, GROUND_Y - height + 10, 6, 15)
    
    // Right arm
    ctx.fillRect(x + 14, GROUND_Y - height + 20, 6, 6)
    ctx.fillRect(x + 14, GROUND_Y - height + 15, 6, 15)
    ctx.strokeRect(x + 14, GROUND_Y - height + 15, 6, 15)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const gameLoop = () => {
      // Clear
      ctx.fillStyle = "#FAF9F5"
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

      // Ground line
      ctx.strokeStyle = "#E8A317"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, GROUND_Y)
      ctx.lineTo(GAME_WIDTH, GROUND_Y)
      ctx.stroke()

      // Dashed line pattern
      ctx.setLineDash([4, 8])
      ctx.strokeStyle = "#e8e5df"
      ctx.beginPath()
      ctx.moveTo(0, GROUND_Y + 10)
      ctx.lineTo(GAME_WIDTH, GROUND_Y + 10)
      ctx.stroke()
      ctx.setLineDash([])

      if (gameState === "playing") {
        frameRef.current++

        // Update player physics
        playerRef.current.vy += GRAVITY
        playerRef.current.y += playerRef.current.vy

        if (playerRef.current.y >= GROUND_Y - 30) {
          playerRef.current.y = GROUND_Y - 30
          playerRef.current.vy = 0
          playerRef.current.isJumping = false
        }

        // Spawn obstacles
        if (frameRef.current - lastSpawnRef.current > SPAWN_INTERVAL / 16) {
          const types: Array<"tree" | "rock" | "cactus"> = ["tree", "rock", "cactus"]
          const type = types[Math.floor(Math.random() * types.length)]
          const obstacle: Obstacle = {
            x: GAME_WIDTH,
            type,
            width: type === "rock" ? 30 : 24,
            height: type === "tree" ? 50 : type === "cactus" ? 40 : 20,
          }
          obstaclesRef.current.push(obstacle)
          lastSpawnRef.current = frameRef.current
        }

        // Spawn coins
        if (frameRef.current - lastCoinSpawnRef.current > 40) {
          const coin: Coin = {
            x: GAME_WIDTH,
            y: 50 + Math.random() * 40,
            collected: false,
          }
          coinsRef.current.push(coin)
          lastCoinSpawnRef.current = frameRef.current
        }

        // Update obstacles
        obstaclesRef.current = obstaclesRef.current.filter((obs) => {
          obs.x -= OBSTACLE_SPEED
          return obs.x > -50
        })

        // Update coins
        coinsRef.current = coinsRef.current.filter((coin) => {
          coin.x -= OBSTACLE_SPEED
          return coin.x > -20 && !coin.collected
        })

        // Collision detection with obstacles
        const playerBox = {
          x: 60,
          y: playerRef.current.y,
          width: 20,
          height: 30,
        }

        for (const obs of obstaclesRef.current) {
          const obsBox = {
            x: obs.x,
            y: GROUND_Y - obs.height,
            width: obs.width,
            height: obs.height,
          }

          if (
            playerBox.x < obsBox.x + obsBox.width &&
            playerBox.x + playerBox.width > obsBox.x &&
            playerBox.y < obsBox.y + obsBox.height &&
            playerBox.y + playerBox.height > obsBox.y
          ) {
            setGameState("gameover")
            setHighScore((prev) => Math.max(prev, score))
            break
          }
        }

        // Coin collection detection
        for (const coin of coinsRef.current) {
          if (coin.collected) continue
          
          const coinBox = {
            x: coin.x - 10,
            y: coin.y - 10,
            width: 20,
            height: 20,
          }

          // Player center is around x:70, y: playerRef.current.y + 15
          const playerCenterX = 70
          const playerCenterY = playerRef.current.y + 15

          if (
            playerCenterX > coinBox.x &&
            playerCenterX < coinBox.x + coinBox.width &&
            playerCenterY > coinBox.y &&
            playerCenterY < coinBox.y + coinBox.height
          ) {
            coin.collected = true
            setScore((prev) => prev + 10)
          }
        }
      }

      // Draw obstacles
      for (const obs of obstaclesRef.current) {
        if (obs.type === "tree") {
          drawTree(ctx, obs.x, obs.height)
        } else if (obs.type === "rock") {
          drawRock(ctx, obs.x, obs.width, obs.height)
        } else {
          drawCactus(ctx, obs.x, obs.height)
        }
      }

      // Draw player (banana)
      drawBanana(ctx, 70, playerRef.current.y + 15, 25)

      // Draw collectible coins
      for (const coin of coinsRef.current) {
        if (!coin.collected) {
          drawMoneyCoin(ctx, coin.x, coin.y, frameRef.current)
        }
      }

      // Draw score
      ctx.fillStyle = "#1a1a1a"
      ctx.font = "bold 12px monospace"
      ctx.textAlign = "right"
      ctx.fillText(`SCORE: ${score}`, GAME_WIDTH - 20, 25)
      ctx.fillStyle = "#E8A317"
      ctx.fillText(`HI: ${highScore}`, GAME_WIDTH - 20, 42)

      // Draw game state overlays
      if (gameState === "idle") {
        ctx.fillStyle = "#1a1a1a"
        ctx.font = "bold 14px monospace"
        ctx.textAlign = "center"
        ctx.fillText("PRESS SPACE OR CLICK TO START", GAME_WIDTH / 2, GAME_HEIGHT / 2)
        ctx.font = "11px monospace"
        ctx.fillStyle = "#E8A317"
        ctx.fillText("Help the banana collect coins and avoid obstacles", GAME_WIDTH / 2, GAME_HEIGHT / 2 + 20)
      }

      if (gameState === "gameover") {
        ctx.fillStyle = "rgba(250, 249, 245, 0.8)"
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
        ctx.fillStyle = "#1a1a1a"
        ctx.font = "bold 16px monospace"
        ctx.textAlign = "center"
        ctx.fillText("GAME OVER", GAME_WIDTH / 2, GAME_HEIGHT / 2 - 10)
        ctx.font = "12px monospace"
        ctx.fillStyle = "#E8A317"
        ctx.fillText(`Final Score: ${score} | Press SPACE to retry`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 15)
      }

      animationRef.current = requestAnimationFrame(gameLoop)
    }

    gameLoop()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [gameState, score, highScore])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault()
        if (gameState === "idle" || gameState === "gameover") {
          startGame()
        } else {
          jump()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [gameState, jump, startGame])

  const handleClick = () => {
    if (gameState === "idle" || gameState === "gameover") {
      startGame()
    } else {
      jump()
    }
  }

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-muted-foreground">BANANA RUN</span>
        <span className="text-xs text-muted-foreground/50">|</span>
        <span className="text-xs text-muted-foreground/50">Space / Click to jump</span>
      </div>
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onClick={handleClick}
        className="border border-hairline rounded-2xl cursor-pointer max-w-full"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  )
}
