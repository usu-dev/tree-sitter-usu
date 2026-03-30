package tree_sitter_usu_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_usu "github.com/usu-dev/tree-sitter-usu/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_usu.Language())
	if language == nil {
		t.Errorf("Error loading Usu grammar")
	}
}
