(dot_delimiter) @punctuation.special
(identifier) @property
(word) @string
(quoted_string) @string

(number) @number
(line_comment) @comment
(block_comment) @comment

"{" @punctuation.bracket
"}" @punctuation.bracket
"[" @punctuation.bracket
"]" @punctuation.bracket
"[>" @punctuation.bracket

(append_modifier) @operator
(fold_modifier) @operator

(index_modifier
  "[" @punctuation.bracket
  (number) @number
  "]" @punctuation.bracket)

;; Specific overrides should be at the bottom
(key (quoted_string) @property)
