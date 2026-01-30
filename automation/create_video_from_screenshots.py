"""
Create a screen-recording style video from automation screenshots.
Run after quiz_automation.py to generate a video for Drive upload.
Requires: pip install imageio imageio-ffmpeg pillow
"""
import os
import sys
from pathlib import Path

try:
    import imageio
    from PIL import Image
except ImportError:
    print("Install: pip install imageio imageio-ffmpeg pillow")
    sys.exit(1)

import config

SCREENSHOTS_DIR = config.SCREENSHOTS_DIR
OUTPUT_DIR = config.OUTPUT_DIR
FRAMES_PER_IMAGE = 15  # ~0.5 sec per image at 30fps
FPS = 30


def create_video():
    """Create MP4 from screenshots in output/screenshots."""
    Path(SCREENSHOTS_DIR).mkdir(parents=True, exist_ok=True)
    images = sorted(Path(SCREENSHOTS_DIR).glob("*.png"))
    if not images:
        print("No screenshots found. Run quiz_automation.py first.")
        return None
    video_path = os.path.join(OUTPUT_DIR, "quiz_automation_recording.mp4")
    writer = imageio.get_writer(video_path, fps=FPS, codec="libx264", quality=8)
    for img_path in images:
        img = imageio.imread(str(img_path))
        for _ in range(FRAMES_PER_IMAGE):
            writer.append_data(img)
    writer.close()
    print("Video saved:", video_path)
    return video_path


if __name__ == "__main__":
    create_video()
