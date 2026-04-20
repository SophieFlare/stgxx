import asyncio
import websockets
import json

clients = set()

async def handler(ws):
    clients.add(ws)
    print("[+] Client connected")

    try:
        async for message in ws:
            data = json.loads(message)

            # CONNECT LOGIC
            if data["type"] == "CONNECT":
                print("[ROUTER] connection request:", data["target"])

                await ws.send(json.dumps({
                    "type": "SYSTEM",
                    "message": f"[ROUTER] connecting to {data['target']}..."
                }))

                # broadcast to all clients (Sopo)
                for c in clients:
                    if c != ws:
                        await c.send(json.dumps({
                            "type": "CONNECT_EVENT",
                            "message": "USER CONNECTED TO TERMINAL"
                        }))

            # NORMAL MESSAGE
            elif data["type"] == "MESSAGE":
                for c in clients:
                    if c != ws:
                        await c.send(json.dumps({
                            "type": "MESSAGE",
                            "message": data["message"]
                        }))

    except:
        print("[-] disconnected")

    finally:
        clients.remove(ws)

async def main():
    print("[SERVER] ws://localhost:8765 running")
    async with websockets.serve(handler, "localhost", 8765):
        await asyncio.Future()

asyncio.run(main())