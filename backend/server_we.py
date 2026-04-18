import asyncio
import websockets

clients = set()

async def handler(websocket):
    clients.add(websocket)
    print("[+] Web client connected")

    try:
        async for message in websocket:
            print("[MSG]", message)

            for client in clients:
                if client != websocket:
                    await client.send(message)

    finally:
        clients.remove(websocket)
        print("[-] Web client disconnected")

async def main():
    async with websockets.serve(handler, "localhost", 8765):
        print("[WS] Listening on 8765")
        await asyncio.Future()

asyncio.run(main())