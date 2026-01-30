# Dynamic Quiz Application

A front-end-only quiz app with **categories**, **difficulty levels**, **per-question timer**, and **result analysis** (charts, accuracy, time spent). Includes **Selenium WebDriver** automation with screenshots, logs, and an HTML test report.

## Tech Stack

- **HTML, CSS, JavaScript** (no backend)
- **Chart.js** (CDN) for result charts
- **Selenium WebDriver** (Python) for automation

## Features

- **Quiz categories**: General Knowledge, Science, History, Programming
- **Difficulty levels**: Easy, Medium, Hard
- **Timer per question**: Configurable (5–120 seconds)
- **Result analysis**:
  - Score, accuracy %, total time
  - Doughnut chart: Correct vs Incorrect
  - Bar chart: Time spent per question
  - Question-by-question breakdown
- **Responsive UI**: Works on desktop and mobile

## Project Structure

```
Quiz App/
├── index.html          # Main app
├── css/
│   └── styles.css     # Responsive styles
├── js/
│   ├── questions.js   # Quiz data (categories, difficulty)
│   └── quiz.js        # Quiz logic, timer, results, charts
├── automation/
│   ├── requirements.txt
│   ├── config.py
│   ├── quiz_automation.py      # Selenium full quiz flow
│   └── create_video_from_screenshots.py  # Optional: video from screenshots
├── automation/output/
│   ├── screenshots/   # Step-by-step screenshots
│   ├── logs/         # Run logs
│   ├── test_report.html
│   └── quiz_automation_recording.mp4  # If video script is run
└── README.md
```

## Running the Quiz App

1. Open `index.html` in a browser (or use a local server):
   ```bash
   # From project root, e.g.:
   python3 -m http.server 8000
   # Then open http://localhost:8000
   ```
2. Choose **category**, **difficulty**, and **time per question**.
3. Click **Start Quiz**, answer questions (timer runs per question), then view **Results**.

## Automation (Selenium)

### Requirements

- Python 3.8+
- Chrome browser
- Install dependencies:
  ```bash
  cd automation
  pip install -r requirements.txt
  ```

### Run Full Quiz Flow

```bash
cd automation
python quiz_automation.py
```

- **Headless** (no browser window): `python quiz_automation.py --headless`
- Automates: open app → select category/difficulty/timer → start quiz → answer all questions → results screen.
- **Screenshots**: Saved in `automation/output/screenshots/` (each step).
- **Logs**: Saved in `automation/output/logs/` (timestamped log file).
- **Test report**: `automation/output/test_report.html` (HTML with embedded screenshots).

### Screen Recording (Video)

After running the automation:

1. Install optional deps: `pip install imageio imageio-ffmpeg Pillow`
2. Run: `python create_video_from_screenshots.py`
3. Video is written to `automation/output/quiz_automation_recording.mp4` (for upload to Drive if required).

## GitHub & Drive

- **GitHub repo**: [Add your repository URL here]
- **Drive link (video)**: [Add your Google Drive link to the automation recording here]

## License

MIT (or your choice).
