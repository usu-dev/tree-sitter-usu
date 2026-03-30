import XCTest
import SwiftTreeSitter
import TreeSitterUsu

final class TreeSitterUsuTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_usu())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Usu grammar")
    }
}
