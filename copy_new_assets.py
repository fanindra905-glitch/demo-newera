import os
import shutil

target_dir = r"c:\Users\fanin\OneDrive\Desktop\new era anti gravity\assets"
os.makedirs(target_dir, exist_ok=True)

new_images = [
    (r"C:\Users\fanin\.gemini\antigravity-ide\brain\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\computer_lab_1782291643338.png", "computer_lab.png"),
    (r"C:\Users\fanin\.gemini\antigravity-ide\brain\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\school_library_1782291661265.png", "school_library.png")
]

for src, dest_name in new_images:
    dest = os.path.join(target_dir, dest_name)
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {src} to {dest}")
    else:
        print(f"Source not found: {src}")
