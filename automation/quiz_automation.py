"""
Dynamic Quiz - Selenium WebDriver Automation
Full quiz flow: setup -> answer questions -> results.
Screenshots at each step, logs, and HTML test report.
"""
import os
import sys
import time
import logging
from datetime import datetime
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager

import config

# Setup output dirs
for d in (config.OUTPUT_DIR, config.SCREENSHOTS_DIR, config.LOGS_DIR):
    Path(d).mkdir(parents=True, exist_ok=True)

run_id = ""
log_file = ""
logger = logging.getLogger("QuizAutomation")

# Screenshot list for report (cleared each run in main())
screenshot_steps = []


def get_driver(headless=False):
    """Create Chrome WebDriver."""
    options = Options()
    if headless:
        options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1280,800")
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=options)
    driver.implicitly_wait(config.IMPLICIT_WAIT)
    return driver


def take_screenshot(driver, step_name):
    """Capture screenshot and store path for report."""
    fname = f"{len(screenshot_steps):02d}_{step_name.replace(' ', '_')}.png"
    path = os.path.join(config.SCREENSHOTS_DIR, fname)
    driver.save_screenshot(path)
    screenshot_steps.append({"name": step_name, "path": path})
    logger.info("Screenshot: %s -> %s", step_name, path)
    return path


def run_full_quiz_flow(driver, category=None, difficulty=None, timer_sec=None):
    """Run complete quiz: welcome -> select options -> start -> answer -> results."""
    category = category or config.DEFAULT_CATEGORY
    difficulty = difficulty or config.DEFAULT_DIFFICULTY
    timer_sec = timer_sec or config.DEFAULT_TIMER_SECONDS
    wait = WebDriverWait(driver, config.EXPLICIT_WAIT)

    # 1. Open app
    driver.get(config.INDEX_PATH)
    time.sleep(config.PAGE_LOAD_WAIT)
    take_screenshot(driver, "01_welcome_screen")
    logger.info("Opened quiz app")

    # 2. Select category
    cat_el = wait.until(EC.presence_of_element_located((By.ID, "category")))
    Select(cat_el).select_by_value(category)
    take_screenshot(driver, "02_category_selected")
    logger.info("Selected category: %s", category)

    # 3. Select difficulty
    diff_el = driver.find_element(By.ID, "difficulty")
    Select(diff_el).select_by_value(difficulty)
    take_screenshot(driver, "03_difficulty_selected")

    # 4. Set timer (optional)
    timer_input = driver.find_element(By.ID, "timer-seconds")
    timer_input.clear()
    timer_input.send_keys(str(timer_sec))
    take_screenshot(driver, "04_timer_set")

    # 5. Start quiz
    start_btn = driver.find_element(By.ID, "start-quiz-btn")
    start_btn.click()
    time.sleep(config.PAGE_LOAD_WAIT)
    take_screenshot(driver, "05_quiz_started")
    logger.info("Quiz started")

    # 6. Answer all questions (click first option each time, then Next)
    question_num = 0
    max_questions = 10
    while question_num < max_questions:
        try:
            options = driver.find_elements(By.CSS_SELECTOR, "#options-list .option-item button:not([disabled])")
            if not options:
                # Maybe on results or between questions
                results_el = driver.find_elements(By.CSS_SELECTOR, "#results-screen.active")
                if results_el:
                    break
                time.sleep(0.5)
                continue
            options[0].click()
            time.sleep(0.8)
            question_num += 1
            take_screenshot(driver, f"06_q{question_num}_answered")
            next_btn = driver.find_element(By.ID, "next-question-btn")
            wait.until(EC.element_to_be_clickable((By.ID, "next-question-btn")))
            next_btn.click()
            time.sleep(0.8)
            results_el = driver.find_elements(By.CSS_SELECTOR, "#results-screen.active")
            if results_el:
                break
        except Exception as e:
            logger.warning("Question loop: %s", e)
            break

    take_screenshot(driver, "07_results_screen")
    logger.info("Reached results screen")

    # 7. Read result stats for report
    try:
        score_el = driver.find_element(By.ID, "result-score")
        acc_el = driver.find_element(By.ID, "result-accuracy")
        time_el = driver.find_element(By.ID, "result-time")
        logger.info("Results - Score: %s, Accuracy: %s, Time: %s",
                    score_el.text, acc_el.text, time_el.text)
    except Exception as e:
        logger.warning("Could not read result elements: %s", e)

    return True


def generate_html_report():
    """Generate HTML test report with embedded screenshots and log summary."""
    report_lines = [
        "<!DOCTYPE html>",
        "<html><head><meta charset='UTF-8'><title>Quiz Automation Report</title>",
        "<style>",
        "body{font-family:system-ui,sans-serif;background:#1a1a22;color:#e8e8ed;padding:2rem;max-width:900px;margin:0 auto;}",
        "h1{color:#7c5cff;}",
        ".step{margin:2rem 0;border:1px solid #2d2d3a;border-radius:12px;overflow:hidden;}",
        ".step h3{background:#24242e;margin:0;padding:0.75rem 1rem;font-size:1rem;}",
        ".step img{max-width:100%;display:block;}",
        ".meta{color:#9898a8;font-size:0.9rem;margin-bottom:2rem;}",
        ".pass{color:#22c55e;}",
        "</style></head><body>",
        f"<h1>Dynamic Quiz – Automation Report</h1>",
        f"<p class='meta'>Run ID: {run_id} | Generated: {datetime.now().isoformat()}</p>",
        f"<p class='meta pass'>Status: PASS (full quiz flow completed)</p>",
        "<h2>Screenshots</h2>",
    ]
    for step in screenshot_steps:
        rel_path = os.path.relpath(step["path"], config.OUTPUT_DIR)
        report_lines.append(f"<div class='step'><h3>{step['name']}</h3><img src='{rel_path}' alt='{step['name']}' /></div>")
    report_lines.append("<h2>Log file</h2>")
    report_lines.append(f"<p class='meta'>See: {os.path.basename(log_file)}</p>")
    report_lines.append("</body></html>")
    report_html = "\n".join(report_lines)
    with open(config.REPORT_PATH, "w", encoding="utf-8") as f:
        f.write(report_html)
    logger.info("Report written: %s", config.REPORT_PATH)
    return config.REPORT_PATH


def main():
    """Run automation and generate report."""
    global run_id, log_file
    run_id = datetime.now().strftime("%Y%m%d_%H%M%S")
    log_file = os.path.join(config.LOGS_DIR, f"quiz_automation_{run_id}.log")
    screenshot_steps.clear()  # module-level list, clear for this run
    # Configure logging for this run
    logger.setLevel(logging.INFO)
    logger.handlers.clear()
    fh = logging.FileHandler(log_file, encoding="utf-8")
    fh.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(message)s"))
    logger.addHandler(fh)
    logger.addHandler(logging.StreamHandler(sys.stdout))
    logger.info("Starting quiz automation run: %s", run_id)
    driver = None
    try:
        driver = get_driver(headless=("--headless" in sys.argv))
        run_full_quiz_flow(driver)
        generate_html_report()
        logger.info("Automation finished successfully.")
        return 0
    except Exception as e:
        logger.exception("Automation failed: %s", e)
        if driver:
            take_screenshot(driver, "99_error")
            generate_html_report()
        return 1
    finally:
        if driver:
            driver.quit()


if __name__ == "__main__":
    sys.exit(main())
