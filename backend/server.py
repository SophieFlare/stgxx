import socket
import threading

HOST = "127.0.0.1"
PORT = 9001

clients = []

def broadcast(message, sender=None):
    for client in clients:
        if client != sender:
            try:
                client.send(message.encode())
            except:
                clients.remove(client)

def handle_client(client, addr):
    print(f"[+] Connected: {addr}")
    broadcast(f"[SYSTEM] {addr} joined")

    while True:
        try:
            msg = client.recv(1024).decode()
            if not msg:
                break

            print(f"[MSG] {addr}: {msg}")
            broadcast(f"{addr}: {msg}", client)

        except:
            break

    clients.remove(client)
    client.close()
    print(f"[-] Disconnected: {addr}")
    broadcast(f"[SYSTEM] {addr} left")

def start_server():
    server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server.bind((HOST, PORT))
    server.listen()

    print(f"[LISTENING] on {HOST}:{PORT}")

    while True:
        client, addr = server.accept()
        clients.append(client)

        thread = threading.Thread(target=handle_client, args=(client, addr))
        thread.start()

start_server()