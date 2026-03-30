/**
 * @file usu stores usu
 * @author Daylin Morgan <me@dayl.in>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "usu",

  extras: $ => [
    /\s+/,
    $.line_comment,
    $.block_comment,
  ],

  conflicts: $ => [
  ],

  rules: {
    source_file: $ => repeat($._item),

    _item: $ => choice(
      $.assignment,
    ),

    comment: $ => choice(
      $.line_comment,
      $.block_comment,
    ),

    line_comment: $ => /#.*/,

    block_comment: $ => token(seq(
      '#(',
      repeat(choice(
        /[^)]/,
        seq(')', /[^#]/)
      )),
      ')#',
    )),

    assignment: $ => seq(
      $.key,
      repeat($._value),
    ),

    key: $ => seq(
      $.dot_delimiter,
      $._key_path,
      optional($.append_modifier),
      optional($.fold_modifier),
    ),

    _key_path: $ => seq(
      $._key_path_item,
      repeat(seq(alias(token.immediate("."), $.dot_delimiter), $._key_path_item))
    ),

    _key_path_item: $ => seq(
      $._key_part,
      repeat($.index_modifier)
    ),

    dot_delimiter: $ => ".",

    _key_part: $ => choice(
      $.identifier,
      $.quoted_string,
    ),

    append_modifier: $ => token.immediate("+"),

    index_modifier: $ => seq(
      token.immediate("["),
      $.number,
      "]",
    ),

    fold_modifier: $ => choice(
      token.immediate(">"),
      ">"
    ),

    _value: $ => choice(
      $.quoted_string,
      $.array,
      $.block,
      $.null,
      alias($.unquoted_word, $.word),
      alias($.identifier, $.word),
      $.number,
    ),

    null: $ => "null",

    block: $ => seq(
      "{",
      repeat($.assignment),
      "}",
    ),

    array: $ => seq(
      choice("[", "[>"),
      repeat($._value),
      "]",
    ),

    quoted_string: $ => choice(
      seq("`", repeat(/[^`]/), "`"),
      seq("'", repeat(/[^']/), "'"),
      seq('"', repeat(/[^"]/), '"'),
    ),

    unquoted_word: $ => token(prec(-1, /[^#\.\[\]\{\}\s'"`][^#\[\]\{\}\s]*/)),

    identifier: $ => /[a-zA-Z0-9_-]+/,

    number: $ => token(prec(1, /[0-9]+/)),
  }
});
