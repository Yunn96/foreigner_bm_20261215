# Applies BiteTrip's iOS project settings on top of the project Capacitor generated (`npx cap add ios`).
# Idempotent: run again after regenerating the project. Uses the xcodeproj gem that ships with CocoaPods.
#   ruby scripts/configure-project.rb
# Optional environment: DEVELOPMENT_TEAM (Apple team ID), BUILD_NUMBER (default 1).
require 'json'
require 'xcodeproj'

ROOT = File.expand_path('..', __dir__)
DEPLOYMENT_TARGET = '16.4' # DecompressionStream (gzip catalogue) is available in WKWebView from iOS 16.4.
VERSION = '1.0.0'
config = JSON.parse(File.read(File.join(ROOT, 'capacitor.config.json')))
project_path = File.join(ROOT, 'ios/App/App.xcodeproj')
project = Xcodeproj::Project.open(project_path)
app = project.targets.find { |target| target.name == 'App' } or abort('App target not found')

project.build_configurations.each { |c| c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = DEPLOYMENT_TARGET }
app.build_configurations.each do |c|
  s = c.build_settings
  s['IPHONEOS_DEPLOYMENT_TARGET'] = DEPLOYMENT_TARGET
  s['TARGETED_DEVICE_FAMILY'] = '1' # iPhone only
  s['MARKETING_VERSION'] = VERSION
  s['CURRENT_PROJECT_VERSION'] = ENV.fetch('BUILD_NUMBER', '1')
  s['PRODUCT_BUNDLE_IDENTIFIER'] = config.fetch('appId')
  s['SUPPORTS_MACCATALYST'] = 'NO'
  s['CODE_SIGN_STYLE'] = 'Automatic'
  s['DEVELOPMENT_TEAM'] = ENV['DEVELOPMENT_TEAM'] if ENV['DEVELOPMENT_TEAM'] && !ENV['DEVELOPMENT_TEAM'].empty?
end

# Korean and English display names, so the store lists both languages.
project.root_object.known_regions = %w[en ko Base]
app_group = project.main_group['App']
strings = app_group.children.find { |child| child.isa == 'PBXVariantGroup' && child.name == 'InfoPlist.strings' }
unless strings
  strings = app_group.new_variant_group('InfoPlist.strings')
  %w[en ko].each { |lang| strings.new_reference("#{lang}.lproj/InfoPlist.strings").tap { |ref| ref.name = lang } }
  app.resources_build_phase.add_file_reference(strings)
end

# UI tests that drive the real app in the simulator (scenarios, offline checks, store screenshots).
ui = project.targets.find { |target| target.name == 'AppUITests' }
unless ui
  ui = project.new_target(:ui_test_bundle, 'AppUITests', :ios, DEPLOYMENT_TARGET, nil, :swift)
  group = project.main_group['AppUITests'] || project.main_group.new_group('AppUITests', 'AppUITests')
  file = group.new_reference('BiteTripUITests.swift')
  ui.add_file_references([file])
  ui.add_dependency(app)
end
ui.build_configurations.each do |c|
  s = c.build_settings
  s['TEST_TARGET_NAME'] = 'App'
  s['PRODUCT_NAME'] = '$(TARGET_NAME)'
  s['PRODUCT_BUNDLE_IDENTIFIER'] = config.fetch('appId') + '.uitests'
  s['GENERATE_INFOPLIST_FILE'] = 'YES'
  s['SWIFT_VERSION'] = '5.0'
  s['TARGETED_DEVICE_FAMILY'] = '1'
  s['IPHONEOS_DEPLOYMENT_TARGET'] = DEPLOYMENT_TARGET
  s['CODE_SIGN_STYLE'] = 'Automatic'
  s['DEVELOPMENT_TEAM'] = ENV['DEVELOPMENT_TEAM'] if ENV['DEVELOPMENT_TEAM'] && !ENV['DEVELOPMENT_TEAM'].empty?
end
project.save

# Shared scheme so xcodebuild and Xcode Cloud see the same build and test actions.
scheme = Xcodeproj::XCScheme.new
scheme.configure_with_targets(app, ui)
scheme.launch_action.build_configuration = 'Debug'
scheme.archive_action.build_configuration = 'Release'
scheme.save_as(project_path, 'App', true)
puts "Configured #{config['appId']} #{VERSION} (iOS #{DEPLOYMENT_TARGET}+, iPhone) with AppUITests"
