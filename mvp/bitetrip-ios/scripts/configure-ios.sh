#!/bin/sh
# Applies BiteTrip's native settings to the Capacitor iOS project. Safe to run repeatedly.
#   sh scripts/configure-ios.sh            (from mvp/bitetrip-ios)
# Optional: DEVELOPMENT_TEAM=<Apple team ID> BUILD_NUMBER=<n>
set -eu
cd "$(dirname "$0")/.."
APP=ios/App/App
PL=$APP/Info.plist
pb() { /usr/libexec/PlistBuddy -c "$1" "$PL" >/dev/null 2>&1 || true; }

# Portrait iPhone app, 64-bit only, light status bar on the charcoal design, no custom encryption.
pb "Delete :UISupportedInterfaceOrientations"
pb "Add :UISupportedInterfaceOrientations array"
pb "Add :UISupportedInterfaceOrientations:0 string UIInterfaceOrientationPortrait"
pb "Delete :UISupportedInterfaceOrientations~ipad"
pb "Delete :UIRequiredDeviceCapabilities"
pb "Add :UIRequiredDeviceCapabilities array"
pb "Add :UIRequiredDeviceCapabilities:0 string arm64"
pb "Delete :UIViewControllerBasedStatusBarAppearance"
pb "Add :UIViewControllerBasedStatusBarAppearance bool false"
pb "Delete :UIStatusBarStyle"
pb "Add :UIStatusBarStyle string UIStatusBarStyleLightContent"
pb "Delete :UIUserInterfaceStyle"
pb "Add :UIUserInterfaceStyle string Dark"
pb "Delete :ITSAppUsesNonExemptEncryption"
pb "Add :ITSAppUsesNonExemptEncryption bool false"
pb "Delete :CFBundleLocalizations"
pb "Add :CFBundleLocalizations array"
pb "Add :CFBundleLocalizations:0 string en"
pb "Add :CFBundleLocalizations:1 string ko"

for lang in en ko; do
  mkdir -p "$APP/$lang.lproj"
  printf '"CFBundleDisplayName" = "BiteTrip";\n"CFBundleName" = "BiteTrip";\n' > "$APP/$lang.lproj/InfoPlist.strings"
done

# Charcoal launch screen with the wordmark (no white flash before the web view paints).
cp scripts/LaunchScreen.storyboard "$APP/Base.lproj/LaunchScreen.storyboard"
rm -rf "$APP/Assets.xcassets/Splash.imageset"

# App icon (single 1024 px source; Xcode derives the other sizes).
ICON=$APP/Assets.xcassets/AppIcon.appiconset
rm -f "$ICON"/*.png
cp store/app-icon-1024.png "$ICON/AppIcon-1024.png"
cat > "$ICON/Contents.json" <<'JSON'
{
  "images" : [
    { "filename" : "AppIcon-1024.png", "idiom" : "universal", "platform" : "ios", "size" : "1024x1024" }
  ],
  "info" : { "author" : "xcode", "version" : 1 }
}
JSON

sed -i '' "s/^platform :ios, '[0-9.]*'/platform :ios, '16.4'/" ios/App/Podfile
ruby scripts/configure-project.rb
(cd ios/App && pod install >/dev/null)
echo "iOS project configured"
