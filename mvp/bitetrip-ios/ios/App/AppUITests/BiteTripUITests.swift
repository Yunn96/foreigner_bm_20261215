import XCTest

/// Drives the real BiteTrip app (bundled web app in WKWebView) like a traveller would.
/// Every test starts from a first launch (`-BiteTripResetState`, DEBUG builds only).
/// The app reads only bundled files; no development server runs while these tests run.
/// Web accessibility roles as XCUITest sees them: condition chips, country options and the
/// save toggle are switches (aria-pressed); the country trigger is a generic element.
final class BiteTripUITests: XCTestCase {
    private var app: XCUIApplication!
    private var web: XCUIElement { app.webViews.firstMatch }
    private var ko = true

    override func setUpWithError() throws { continueAfterFailure = false }

    // MARK: helpers

    private func launch(language: String = "ko") {
        ko = language == "ko"
        app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(\(language))", "-AppleLocale", ko ? "ko_KR" : "en_US", "-BiteTripResetState", "-BiteTripRecordLinks"]
        app.launch()
        XCTAssertTrue(spinButtons.firstMatch.waitForExistence(timeout: 40), "home screen did not load from the bundle")
    }

    private var spinLabels: [String] { ko ? ["오늘의 메뉴 뽑기", "한 번 더 뽑기"] : ["Find my next bite", "Shuffle again"] }
    private var spinButtons: XCUIElementQuery { web.buttons.matching(NSPredicate(format: "label IN %@", spinLabels)) }
    private func any(_ format: String, _ args: Any...) -> XCUIElementQuery {
        web.descendants(matching: .any).matching(NSPredicate(format: format, argumentArray: args))
    }
    private func text(containing value: String) -> XCUIElement {
        web.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", value)).firstMatch
    }
    private func firstHittable(_ query: XCUIElementQuery, timeout: TimeInterval = 10) -> XCUIElement? {
        let end = Date().addingTimeInterval(timeout)
        repeat {
            if let hit = query.allElementsBoundByIndex.first(where: { $0.exists && $0.isHittable }) { return hit }
            RunLoop.current.run(until: Date().addingTimeInterval(0.2))
        } while Date() < end
        return nil
    }
    /// Scrolls the web view until the element sits between the status bar strip and the fixed draw bar.
    /// Uses frames only: WebKit links can fail XCUITest's hittability check even when fully visible.
    private func reveal(_ element: XCUIElement, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(element.waitForExistence(timeout: 10), "missing \(element)", file: file, line: line)
        let screen = app.windows.firstMatch.frame
        let inBand = { element.frame.height > 0 && element.frame.minY > screen.minY + 70 && element.frame.maxY < screen.maxY - 150 }
        for _ in 0..<30 where !inBand() {
            if element.frame.midY > screen.midY { web.swipeUp(velocity: .slow) } else { web.swipeDown(velocity: .slow) }
            RunLoop.current.run(until: Date().addingTimeInterval(0.6)) // let momentum scrolling settle
        }
        XCTAssertTrue(inBand(), "could not scroll to \(element) \(element.frame)", file: file, line: line)
    }
    private func tapCenter(_ element: XCUIElement) {
        app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: element.frame.midX, dy: element.frame.midY)).tap()
    }
    private func tap(_ element: XCUIElement, file: StaticString = #filePath, line: UInt = #line) {
        reveal(element, file: file, line: line)
        tapCenter(element)
    }
    private func shot(_ name: String) {
        let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }
    private func note(_ name: String, _ body: String) {
        let attachment = XCTAttachment(string: body)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    private var prompt: String { ko ? "어느 나라에서 먹을까요?" : "Where will you eat?" }
    private func chooseCountry(_ name: String) {
        tap(any("label CONTAINS %@", prompt + " ").firstMatch)
        let search = web.searchFields.firstMatch
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        search.tap()
        search.typeText(name)
        tap(web.switches.matching(NSPredicate(format: "label BEGINSWITH %@", name + " ")).firstMatch)
        XCTAssertTrue(any("label ENDSWITH %@", prompt + " " + name).firstMatch.waitForExistence(timeout: 10), "country \(name) chosen")
    }
    private func openConditions() {
        let labels = ko ? ["식이조건 추가", "조건 편집"] : ["Add dietary needs", "Edit filters"]
        let opener = web.buttons.matching(NSPredicate(format: "label IN %@", labels)).firstMatch
        tap(opener)
        XCTAssertNotNil(firstHittable(web.switches.matching(NSPredicate(format: "label == %@", ko ? "비건" : "Vegan")), timeout: 5), "condition sheet")
    }
    private func closeSheet() { tap(web.buttons.matching(NSPredicate(format: "label == %@", ko ? "닫기" : "Close")).firstMatch) }
    /// Taps a condition chip and returns, without any extra wait, whether the visible draw button is enabled.
    @discardableResult
    private func toggle(_ chip: String) -> (enabled: Bool, seconds: Double) {
        guard let element = firstHittable(web.switches.matching(NSPredicate(format: "label == %@", chip)), timeout: 5) else {
            XCTFail("chip \(chip) not on screen"); return (false, 0)
        }
        let start = Date()
        element.tap()
        let draw = firstHittable(spinButtons, timeout: 3)
        return (draw?.isEnabled ?? false, Date().timeIntervalSince(start))
    }
    private var saveToggle: XCUIElement {
        web.switches.matching(NSPredicate(format: "label BEGINSWITH %@ OR label BEGINSWITH %@", ko ? "저장하기 " : "Save food ", ko ? "저장 취소 " : "Unsave food ")).firstMatch
    }
    private func resultName() -> String {
        guard saveToggle.exists else { return "" }
        var label = saveToggle.label
        for prefix in ["저장하기 ", "저장 취소 ", "Save food ", "Unsave food "] where label.hasPrefix(prefix) { label.removeFirst(prefix.count) }
        return label
    }
    /// Draws from the visible draw button and returns the drawn food's display name.
    private func draw() -> String {
        let before = resultName()
        guard let button = firstHittable(spinButtons) else { XCTFail("no visible draw button"); return "" }
        XCTAssertTrue(button.isEnabled, "draw button disabled")
        button.tap()
        let end = Date().addingTimeInterval(12)
        while Date() < end && (resultName().isEmpty || resultName() == before) { RunLoop.current.run(until: Date().addingTimeInterval(0.3)) }
        let name = resultName()
        XCTAssertFalse(name.isEmpty, "no result card")
        return name
    }
    private func drawUntil(_ wanted: (String) -> Bool, attempts: Int = 12) -> (String, [String]) {
        var names: [String] = []
        for _ in 0..<attempts {
            let name = draw()
            names.append(name)
            if wanted(name) { return (name, names) }
        }
        return (names.last ?? "", names)
    }
    /// Opens an external link, records what Safari shows, then returns to BiteTrip.
    private func openExternally(_ link: XCUIElement, expect: String?, screenshot: String) -> String {
        tap(link)
        let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
        XCTAssertTrue(safari.wait(for: .runningForeground, timeout: 20), "Safari did not open the link")
        var seen = "safari foreground"
        if let expect {
            let found = safari.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@ OR value CONTAINS %@", expect, expect)).firstMatch
            if found.waitForExistence(timeout: 30) { seen += " | page shows: " + (((found.value as? String).flatMap { $0.isEmpty ? nil : $0 }) ?? found.label) }
        } else {
            sleep(6)
        }
        let address = safari.descendants(matching: .any).matching(identifier: "TabBarItemTitle").firstMatch
        if address.exists { seen += " | address: " + ((address.value as? String) ?? "") }
        shot(screenshot)
        app.activate()
        XCTAssertTrue(app.wait(for: .runningForeground, timeout: 10), "could not return to BiteTrip")
        return seen
    }

    // MARK: the four release scenarios

    func test1_SriLankaVeganOpensRecipeSource() throws {
        launch()
        chooseCountry("스리랑카")
        openConditions()
        let vegan = toggle("비건")
        XCTAssertTrue(vegan.enabled, "draw must be enabled right after choosing vegan")
        shot("1-LK-vegan-selected")
        closeSheet()
        let name = draw()
        let recipe = web.links.matching(NSPredicate(format: "label CONTAINS '↗' AND NOT (label CONTAINS 'Google')")).firstMatch
        reveal(recipe)
        shot("1-LK-vegan-result")
        let label = recipe.label
        let seen = openExternally(recipe, expect: nil, screenshot: "1-LK-recipe-source-in-safari")
        XCTAssertTrue(saveToggle.waitForExistence(timeout: 10) && resultName() == name, "result kept after returning")
        XCTAssertTrue(seen.contains("address:"), "Safari shows a page address: \(seen)")
        note("1-LK", "drawn=\(name)\nenabledAfterTap=\(vegan.enabled) within \(String(format: "%.2f", vegan.seconds))s\nrecipeLink=\(label)\nsafari=\(seen)")
    }

    func test2_KoreaVeganAlliumFreeDrawsKongguksuAndSavesIt() throws {
        launch()
        openConditions()
        let vegan = toggle("비건")
        let allium = toggle("마늘·양파·파류 제외")
        XCTAssertTrue(vegan.enabled && allium.enabled)
        shot("2-KR-conditions")
        closeSheet()
        XCTAssertTrue(web.buttons.matching(NSPredicate(format: "label ENDSWITH ' 콩국수'")).firstMatch.exists, "kongguksu must be a candidate")
        let (name, draws) = drawUntil { $0 == "콩국수" }
        XCTAssertEqual(name, "콩국수", "draws: \(draws)")
        let assessment = web.staticTexts.matching(NSPredicate(format: "label CONTAINS '콩국수' AND label != '콩국수'")).firstMatch
        reveal(assessment)
        shot("2-KR-kongguksu-result")
        tap(saveToggle)
        XCTAssertTrue(saveToggle.label.hasPrefix("저장 취소 "), "saved")
        tap(web.links.matching(NSPredicate(format: "label BEGINSWITH '저장한 음식'")).firstMatch)
        let card = web.buttons.matching(NSPredicate(format: "label BEGINSWITH '콩국수'")).firstMatch
        tap(card)
        XCTAssertTrue(any("label BEGINSWITH '콩국수, '").firstMatch.waitForExistence(timeout: 10), "saved food opens in a dialog")
        XCTAssertTrue(text(containing: "오이와 토마토를 올린 콩국수").exists, "saved food keeps the matched recipe")
        sleep(1)
        shot("2-KR-saved-food-opened")
        note("2-KR", "draws=\(draws.joined(separator: " → "))\nrecipe text=\(assessment.label)\nvegan enabled \(vegan.enabled) \(String(format: "%.2f", vegan.seconds))s\n+allium enabled \(allium.enabled) \(String(format: "%.2f", allium.seconds))s")
    }

    func test3_JapanVeganHosomakiOpensGoogleMaps() throws {
        launch()
        chooseCountry("일본")
        openConditions()
        XCTAssertTrue(toggle("비건").enabled)
        closeSheet()
        let (_, draws) = drawUntil { _ in self.text(containing: "Cucumber hosomaki").exists }
        let query = text(containing: "Cucumber hosomaki")
        XCTAssertTrue(query.exists, "draws: \(draws)")
        reveal(query)
        shot("3-JP-hosomaki-map-query")
        let map = web.links.matching(NSPredicate(format: "label CONTAINS 'Google'")).firstMatch
        let seen = openExternally(map, expect: "Cucumber hosomaki", screenshot: "3-JP-google-maps")
        // Google may jump straight to a single nearby place, so the exact address handed to iOS is
        // checked from the app's DEBUG link log after the run (scripts/ui-test.sh → external-links.txt).
        XCTAssertTrue(seen.contains("google.com"), "Google Maps opened: \(seen)")
        XCTAssertTrue(text(containing: "Cucumber hosomaki").waitForExistence(timeout: 10), "result kept after returning from Maps")
        shot("3-JP-back-in-app")
        note("3-JP", "draws=\(draws.joined(separator: " → "))\nmaps=\(seen)")
    }

    func test4_NoConfirmedCandidateShowsReasonAndRecovers() throws {
        launch()
        chooseCountry("중국")
        openConditions()
        XCTAssertTrue(toggle("비건").enabled)
        let zero = toggle("마늘·양파·파류 제외")
        XCTAssertFalse(zero.enabled, "draw must be disabled with no confirmed candidate")
        let reasonText = text(containing: "조건 충족 확인 0개")
        XCTAssertTrue(reasonText.waitForExistence(timeout: 3), "reason next to the button")
        let reason = reasonText.label
        shot("4-CN-zero-in-sheet")
        closeSheet()
        XCTAssertFalse(firstHittable(spinButtons, timeout: 3)?.isEnabled ?? true, "page draw button disabled")
        XCTAssertFalse(saveToggle.exists, "nothing drawn, unverified foods not mixed in")
        shot("4-CN-zero-on-page")
        let remove = web.buttons.matching(NSPredicate(format: "label == '마늘·양파·파류 제외 해제'")).firstMatch
        reveal(remove)
        let start = Date()
        remove.tap()
        let enabled = firstHittable(spinButtons, timeout: 3)?.isEnabled ?? false
        let seconds = Date().timeIntervalSince(start)
        XCTAssertTrue(enabled, "removing the condition re-enables the draw")
        let name = draw()
        XCTAssertFalse(text(containing: "확인 필요").exists, "drawn food is a confirmed match")
        shot("4-CN-after-remove-result")
        note("4-CN", "zeroReason=\(reason)\nzero enabled=\(zero.enabled)\nafter remove enabled=\(enabled) within \(String(format: "%.2f", seconds))s\ndrawn=\(name)")
    }

    // MARK: App Store screenshots (6.9" when run on iPhone 16 Pro Max)

    private func storeScreens(_ language: String) {
        launch(language: language)
        shot("store-\(language)-1-home")
        openConditions()
        toggle(ko ? "비건" : "Vegan")
        toggle(ko ? "마늘·양파·파류 제외" : "No garlic / onion / alliums")
        shot("store-\(language)-2-conditions")
        closeSheet()
        let (name, draws) = drawUntil { $0 == (self.ko ? "콩국수" : "Kong-guksu") }
        XCTAssertEqual(name, ko ? "콩국수" : "Kong-guksu", "draws: \(draws)")
        sleep(2)
        shot("store-\(language)-3-result")
        reveal(any("label CONTAINS %@", ko ? "Google 지도에서 식당 찾기" : "Find restaurants on Google Maps").firstMatch)
        sleep(1)
        shot("store-\(language)-4-map")
        tap(web.links.matching(NSPredicate(format: "label == %@", ko ? "음식 탐색" : "Explore foods")).firstMatch)
        XCTAssertTrue(web.buttons.matching(NSPredicate(format: "label CONTAINS %@", ko ? "비빔밥" : "Bibimbap")).firstMatch.waitForExistence(timeout: 15))
        sleep(2)
        shot("store-\(language)-5-explore")
    }
    func test5_StoreScreenshotsKorean() throws { storeScreens("ko") }
    func test6_StoreScreenshotsEnglish() throws { storeScreens("en") }
}
