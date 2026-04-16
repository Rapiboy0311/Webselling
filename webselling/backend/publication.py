import subprocess
import time
import requests
import webbrowser

node_process = None
ngrok_process = None


# =========================
# START NODE.JS APP
# =========================
def start_node_app():
    global node_process

    command = ['node', 'app.js']
    app_dir = '/home/capstone2/myexpressapp'  # CHANGE if needed

    try:
        node_process = subprocess.Popen(
            command,
            cwd=app_dir,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )
        print(f"[INFO] Node.js started (PID: {node_process.pid})")

    except Exception as e:
        print(f"[ERROR] Failed to start Node.js: {e}")


# =========================
# STOP NODE.JS APP
# =========================
def stop_node_app():
    global node_process

    if node_process:
        node_process.terminate()
        node_process.wait()
        node_process = None
        print("[INFO] Node.js stopped.")
    else:
        print("[INFO] Node.js is not running.")


# =========================
# START NGROK
# =========================
def start_ngrok():
    global ngrok_process

    command = ['ngrok', 'start', 'facerecognition']

    try:
        ngrok_process = subprocess.Popen(
            command,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )
        print("[INFO] Ngrok starting...")
        time.sleep(5)  # wait for ngrok to initialize

    except Exception as e:
        print(f"[ERROR] Failed to start ngrok: {e}")


# =========================
# STOP NGROK
# =========================
def stop_ngrok():
    global ngrok_process

    if ngrok_process:
        ngrok_process.terminate()
        ngrok_process = None
        print("[INFO] Ngrok stopped.")
    else:
        print("[INFO] Ngrok is not running.")


# =========================
# GET NGROK PUBLIC URL
# =========================
def get_ngrok_url():
    try:
        response = requests.get("http://127.0.0.1:4040/api/tunnels")
        data = response.json()

        for tunnel in data["tunnels"]:
            if tunnel["proto"] == "https":
                public_url = tunnel["public_url"]
                print(f"[INFO] Ngrok URL: {public_url}")
                return public_url

    except Exception as e:
        print(f"[ERROR] Cannot get ngrok URL: {e}")

    return None


# =========================
# MAIN
# =========================
if __name__ == "__main__":
    start_node_app()
    start_ngrok()

    url = get_ngrok_url()

    if url:
        # open in browser (optional)
        webbrowser.open(url)

    input("\nPress ENTER to stop everything...\n")

    stop_ngrok()
    stop_node_app()
