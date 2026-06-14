import re
import os
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import urlparse

# Paths
llms_path = os.path.join(os.path.dirname(__file__), "..", "examples", "runninghub", "2026年6月14日", "llms.txt")
output_dir = os.path.join(os.path.dirname(__file__), "txt", "doc")

# Read llms.txt
with open(llms_path, "r", encoding="utf-8") as f:
    content = f.read()

# Extract all URLs from markdown links: [text](url)
urls = re.findall(r'\[([^\]]+)\]\((https?://[^\s)]+)\)', content)

print(f"Found {len(urls)} URLs in llms.txt")

# Clean directory
if os.path.exists(output_dir):
    for f in os.listdir(output_dir):
        os.remove(os.path.join(output_dir, f))
else:
    os.makedirs(output_dir)

def sanitize_filename(name):
    """Convert text to a valid Windows filename."""
    # Replace invalid chars
    invalid_chars = r'\/:*?"<>|'
    for c in invalid_chars:
        name = name.replace(c, '-')
    # Replace whitespace runs with single space
    name = re.sub(r'\s+', ' ', name).strip()
    # Limit length
    max_len = 150
    if len(name) > max_len:
        name = name[:max_len].rstrip('- ')
    return name if name else "unnamed"

def extract_function_name(link_text):
    """Extract the functional name from link text.
    E.g. '标准模型API > ... [Vidu-xxx]' -> 'Vidu-xxx'
          'AI 应用 [发起AI应用任务]' -> '发起AI应用任务'
          '指引 [关于nodeInfoList]' -> '关于nodeInfoList'
          '开始' -> '开始'
    """
    # Try to get text from last [...]
    brackets = re.findall(r'\[([^\]]+)\]', link_text)
    if brackets:
        return brackets[-1].strip()
    # If no brackets, also try after last '>'
    if '>' in link_text:
        return link_text.rsplit('>', 1)[-1].strip()
    return link_text.strip()

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
}

success = 0
failed = 0
used_names = {}  # track used filenames for dedup

def download_doc(text, url):
    """Download a single document and return result."""
    global used_names
    func_name = extract_function_name(text)
    base_name = sanitize_filename(func_name)
    filename = base_name + ".md"
    filepath = os.path.join(output_dir, filename)
    
    # Handle duplicate filenames
    if filename in used_names:
        idx = used_names[filename] + 1
        used_names[filename] = idx
        filename = f"{base_name}_{idx}.md"
        filepath = os.path.join(output_dir, filename)
    else:
        used_names[filename] = 1
    
    try:
        resp = requests.get(url, headers=headers, timeout=30)
        if resp.status_code == 200:
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(resp.text)
            return ("OK", filename, url)
        else:
            return ("FAIL", f"HTTP {resp.status_code}", url)
    except Exception as e:
        return ("FAIL", str(e), url)

# Download in parallel
max_workers = min(10, len(urls))
with ThreadPoolExecutor(max_workers=max_workers) as executor:
    futures = {executor.submit(download_doc, text, url): (text, url) for text, url in urls}
    for future in as_completed(futures):
        result = future.result()
        if result[0] == "OK":
            success += 1
            print(f"[{success}/{len(urls)}] OK: {result[1]}")
        else:
            failed += 1
            print(f"[FAIL] {result[2]} -> {result[1]}")

print(f"\nDone! Success: {success}, Failed: {failed}")
