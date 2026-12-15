#!/bin/sh
# Runs BiteTrip's UI tests on a simulator and exports screenshots and notes.
#   sh scripts/ui-test.sh <name> [test ...]     e.g. sh scripts/ui-test.sh scenarios test1_SriLankaVeganOpensRecipeSource
# Results: build/<name>.xcresult and build/<name>/ (attachments + manifest.json)
set -eu
cd "$(dirname "$0")/.."
NAME=$1; shift
DEVICE=${DEVICE:-iPhone 16 Pro Max}
ONLY=""
for t in "$@"; do ONLY="$ONLY -only-testing:AppUITests/BiteTripUITests/$t"; done
xcodebuild -workspace ios/App/App.xcworkspace -scheme App -configuration Debug -sdk iphonesimulator \
  -destination "platform=iOS Simulator,name=$DEVICE" -derivedDataPath build/dd build-for-testing CODE_SIGNING_ALLOWED=NO -quiet
rm -rf "build/$NAME.xcresult" "build/$NAME"
START=$(date "+%Y-%m-%d %H:%M:%S")
set +e
xcodebuild test-without-building -workspace ios/App/App.xcworkspace -scheme App \
  -destination "platform=iOS Simulator,name=$DEVICE" -derivedDataPath build/dd -resultBundlePath "build/$NAME.xcresult" $ONLY 2>&1 \
  | grep -E "Test Case|error:|\*\* "
STATUS=$?
set -e
xcrun xcresulttool export attachments --path "build/$NAME.xcresult" --output-path "build/$NAME" >/dev/null
python3 - "build/$NAME" <<'PY'
import json, sys, shutil, pathlib
out = pathlib.Path(sys.argv[1])
for test in json.load(open(out / "manifest.json")):
    for a in test.get("attachments", []):
        name = a.get("suggestedHumanReadableName", "")
        if name.startswith(("App UI hierarchy", "UI Snapshot", "Synthesized", "Debug description", "Screen Recording")):
            continue
        stem = name.rsplit("_0_", 1)[0]
        src = out / a["exportedFileName"]
        shutil.copyfile(src, out / (stem + src.suffix))
        print("  ", stem + src.suffix)
PY
# Exact addresses the app handed to iOS during this run (DEBUG link log, see AppDelegate.swift).
UDID=$(xcrun simctl list devices booted | sed -n "s/.*$DEVICE (\([0-9A-F-]*\)) (Booted).*/\1/p" | head -1)
if [ -n "$UDID" ]; then
  xcrun simctl spawn "$UDID" log show --start "$START" --style compact \
    --predicate 'eventMessage CONTAINS "BiteTrip opened external URL"' | grep "App\[.*BiteTrip opened external URL: " > "build/$NAME/external-links.txt" || true
  echo "   external-links.txt"
fi
exit $STATUS
