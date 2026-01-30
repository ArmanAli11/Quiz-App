"""Config for quiz automation."""
import os

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
INDEX_PATH = f"file://{os.path.join(PROJECT_ROOT, 'index.html')}"
OUTPUT_DIR = os.path.join(BASE_DIR, "output")
SCREENSHOTS_DIR = os.path.join(OUTPUT_DIR, "screenshots")
LOGS_DIR = os.path.join(OUTPUT_DIR, "logs")
REPORT_PATH = os.path.join(OUTPUT_DIR, "test_report.html")

# Quiz settings for automation
DEFAULT_CATEGORY = "general"
DEFAULT_DIFFICULTY = "easy"
DEFAULT_TIMER_SECONDS = 15

# Waits (seconds)
IMPLICIT_WAIT = 5
EXPLICIT_WAIT = 10
PAGE_LOAD_WAIT = 2
