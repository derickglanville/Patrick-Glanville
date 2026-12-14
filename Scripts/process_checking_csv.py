"""Import posted Checking CSV rows and sync encrypted Spending data."""

import argparse
import subprocess
import sys
import traceback
from datetime import datetime
from pathlib import Path

from import_latest_checking_csv import DESTINATION, run as import_csv


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--force", action="store_true", help="Manual run: accept a new but stable download")
    parser.add_argument("--scheduled", action="store_true", help="Write task output to the local import log")
    args = parser.parse_args()
    log = None
    if args.scheduled:
        log_path = DESTINATION.parent / "checking-csv-import.log"
        log_path.parent.mkdir(parents=True, exist_ok=True)
        log = log_path.open("a", encoding="utf-8")
        sys.stdout = sys.stderr = log
    try:
        print(f"[{datetime.now():%Y-%m-%d %H:%M:%S}] Checking CSV process started", flush=True)
        import_csv(force=args.force)
        sync_script = Path(__file__).with_name("sync_spending_to_firebase.py")
        result = subprocess.run([sys.executable, str(sync_script), "--if-changed"],
                                text=True, capture_output=True, timeout=210)
        if result.stdout:
            print(result.stdout.strip(), flush=True)
        if result.returncode:
            raise RuntimeError(f"Encrypted Spending sync failed: {(result.stderr or result.stdout).strip()}")
        print(f"[{datetime.now():%Y-%m-%d %H:%M:%S}] Checking CSV process complete", flush=True)
    except Exception:
        traceback.print_exc()
        raise SystemExit(1)
    finally:
        if log:
            log.close()


if __name__ == "__main__":
    main()
