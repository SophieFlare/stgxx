import asyncio
import websockets

clients = set()

async def handler(websocket):
    clients.add(websocket)
    print("[+] Client connected")

    try:
        async for message in websocket:
            print(f"[MSG] {message}")

            # broadcast to ALL clients
            for client in clients:
                if client != websocket:
                    await client.send(message)

    except:
        print("[-] Client disconnected")

    finally:
        clients.remove(websocket)

async def main():
    print("[SERVER] Listening on ws://localhost:8765")
    async with websockets.serve(handler, "localhost", 8765):
        await asyncio.Future()

asyncio.run(main())