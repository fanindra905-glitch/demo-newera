import os
import shutil

# Target directory
target_dir = r"c:\Users\fanin\OneDrive\Desktop\new era anti gravity\assets"
os.makedirs(target_dir, exist_ok=True)

# List of source and destination paths
images = [
    (r"C:\Users\fanin\.gemini\antigravity-ide\brain\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\hero_kids_1782289832869.png", "hero_kids.png"),
    (r"C:\Users\fanin\.gemini\antigravity-ide\brain\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\smart_classroom_1782289852594.png", "smart_classroom.png"),
    (r"C:\Users\fanin\.gemini\antigravity-ide\brain\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\play_area_1782289867219.png", "play_area.png"),
    (r"C:\Users\fanin\.gemini\antigravity-ide\brain\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\school_activities_1782289880018.png", "school_activities.png"),
]

for src, dest_name in images:
    dest = os.path.join(target_dir, dest_name)
    if os.path.exists(src):
        shutil.copy2(src, dest)
        print(f"Copied {src} to {dest}")
    else:
        print(f"Source not found: {src}")
