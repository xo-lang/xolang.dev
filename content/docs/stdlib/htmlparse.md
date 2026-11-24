---
title: "std/htmlparse"
linkTitle: "htmlparse"
description: "golang.org/x/net/html's tree builder on the tokens of std/htmltok: the HTML5 tree construction algorithm (insertion modes, the adoption agency algorithm, foster parenting, foreign content for svg and math, quirks mode from doctypes, fragment parsing with a context element) and Render."
toc: true
module: "std/htmlparse"
source: "https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo"
generated: "scripts/sync-content.py from `xo doc std/htmlparse`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`K_ERROR`](#K_ERROR)
- const [`K_TEXT`](#K_TEXT)
- const [`K_START`](#K_START)
- const [`K_END`](#K_END)
- const [`K_COMMENT`](#K_COMMENT)
- const [`K_DOCTYPE`](#K_DOCTYPE)
- const [`IM_INITIAL`](#IM_INITIAL)
- const [`IM_BEFORE_HTML`](#IM_BEFORE_HTML)
- const [`IM_BEFORE_HEAD`](#IM_BEFORE_HEAD)
- const [`IM_IN_HEAD`](#IM_IN_HEAD)
- const [`IM_IN_HEAD_NOSCRIPT`](#IM_IN_HEAD_NOSCRIPT)
- const [`IM_AFTER_HEAD`](#IM_AFTER_HEAD)
- const [`IM_IN_BODY`](#IM_IN_BODY)
- const [`IM_TEXT`](#IM_TEXT)
- const [`IM_IN_TABLE`](#IM_IN_TABLE)
- const [`IM_IN_TABLE_TEXT`](#IM_IN_TABLE_TEXT)
- const [`IM_IN_CAPTION`](#IM_IN_CAPTION)
- const [`IM_IN_COLUMN_GROUP`](#IM_IN_COLUMN_GROUP)
- const [`IM_IN_TABLE_BODY`](#IM_IN_TABLE_BODY)
- const [`IM_IN_ROW`](#IM_IN_ROW)
- const [`IM_IN_CELL`](#IM_IN_CELL)
- const [`IM_IN_SELECT`](#IM_IN_SELECT)
- const [`IM_IN_SELECT_IN_TABLE`](#IM_IN_SELECT_IN_TABLE)
- const [`IM_IN_TEMPLATE`](#IM_IN_TEMPLATE)
- const [`IM_AFTER_BODY`](#IM_AFTER_BODY)
- const [`IM_IN_FRAMESET`](#IM_IN_FRAMESET)
- const [`IM_AFTER_FRAMESET`](#IM_AFTER_FRAMESET)
- const [`IM_AFTER_AFTER_BODY`](#IM_AFTER_AFTER_BODY)
- const [`IM_AFTER_AFTER_FRAMESET`](#IM_AFTER_AFTER_FRAMESET)
- const [`IM_IGNORE_REMAINING`](#IM_IGNORE_REMAINING)
- const [`IM_NONE`](#IM_NONE)
- const [`SCOPE_DEFAULT`](#SCOPE_DEFAULT)
- const [`SCOPE_LIST_ITEM`](#SCOPE_LIST_ITEM)
- const [`SCOPE_BUTTON`](#SCOPE_BUTTON)
- const [`SCOPE_TABLE`](#SCOPE_TABLE)
- const [`SCOPE_TABLE_ROW`](#SCOPE_TABLE_ROW)
- const [`SCOPE_TABLE_BODY`](#SCOPE_TABLE_BODY)
- const [`ERR_NIL_NODE`](#ERR_NIL_NODE)
- const [`DOC`](#DOC)
- const [`WHITESPACE`](#WHITESPACE)
- const [`ESCAPED_CHARS`](#ESCAPED_CHARS)
- const [`PLAINTEXT_ABORT`](#PLAINTEXT_ABORT)
- type [`NodeType`](#NodeType)
  - method [`NodeType.display`](#NodeType.display)
- type [`Attr`](#Attr)
- type [`Node`](#Node)
- type [`Tree`](#Tree)
  - method [`Tree.render`](#Tree.render)
  - method [`Tree.render_node`](#Tree.render_node)
  - method [`Tree.dump`](#Tree.dump)
  - method [`Tree.new_node`](#Tree.new_node)
  - method [`Tree.insert_before`](#Tree.insert_before)
  - method [`Tree.append_child`](#Tree.append_child)
  - method [`Tree.remove_child`](#Tree.remove_child)
  - method [`Tree.ancestors`](#Tree.ancestors)
  - method [`Tree.child_nodes`](#Tree.child_nodes)
  - method [`Tree.descendants`](#Tree.descendants)
- type [`ParseErr`](#ParseErr)
  - method [`ParseErr.display`](#ParseErr.display)
- type [`RenderErr`](#RenderErr)
  - method [`RenderErr.display`](#RenderErr.display)
- type [`Tok`](#Tok)
- type [`Parser`](#Parser)
- fn [`parse`](#parse)
- fn [`parse_with`](#parse_with)
- fn [`parse_fragment`](#parse_fragment)
- fn [`parse_fragment_with`](#parse_fragment_with)
- fn [`escape`](#escape)
- fn [`new_node`](#new_node)
- fn [`append_child`](#append_child)
- fn [`insert_before`](#insert_before)
- fn [`remove_child`](#remove_child)
- fn [`reparent_children`](#reparent_children)
- fn [`clone_node`](#clone_node)
- fn [`stack_top`](#stack_top)
- fn [`stack_index`](#stack_index)
- fn [`stack_remove`](#stack_remove)
- fn [`stack_insert`](#stack_insert)
- fn [`oe_top`](#oe_top)
- fn [`template_pop`](#template_pop)
- fn [`truncate`](#truncate)
- fn [`oe_contains`](#oe_contains)
- fn [`top`](#top)
- fn [`is_special_html`](#is_special_html)
- fn [`is_special_element`](#is_special_element)
- fn [`default_scope_stops`](#default_scope_stops)
- fn [`index_in_scope`](#index_in_scope)
- fn [`element_in_scope`](#element_in_scope)
- fn [`pop_until`](#pop_until)
- fn [`clear_stack_to_context`](#clear_stack_to_context)
- fn [`parse_generic_raw_text_element`](#parse_generic_raw_text_element)
- fn [`generate_implied_end_tags`](#generate_implied_end_tags)
- fn [`add_child`](#add_child)
- fn [`insert_open_element`](#insert_open_element)
- fn [`should_foster_parent`](#should_foster_parent)
- fn [`foster_parent`](#foster_parent)
- fn [`add_text`](#add_text)
- fn [`add_comment`](#add_comment)
- fn [`append_text`](#append_text)
- fn [`attr_compare`](#attr_compare)
- fn [`sort_attrs`](#sort_attrs)
- fn [`add_element`](#add_element)
- fn [`add_formatting_element`](#add_formatting_element)
- fn [`clear_active_formatting_elements`](#clear_active_formatting_elements)
- fn [`reconstruct_active_formatting_elements`](#reconstruct_active_formatting_elements)
- fn [`acknowledge_self_closing_tag`](#acknowledge_self_closing_tag)
- fn [`set_original_im`](#set_original_im)
- fn [`reset_insertion_mode`](#reset_insertion_mode)
- fn [`is_ws_byte`](#is_ws_byte)
- fn [`only_ws`](#only_ws)
- fn [`copy_attributes`](#copy_attributes)
- fn [`tok_has_attr_hidden`](#tok_has_attr_hidden)
- fn [`pop_oe`](#pop_oe)
- fn [`add_comment_doc`](#add_comment_doc)
- fn [`parse_doctype`](#parse_doctype)
- fn [`is_heading`](#is_heading)
- fn [`call_im`](#call_im)
- fn [`parse_implied_token`](#parse_implied_token)
- fn [`initial_im`](#initial_im)
- fn [`before_html_im`](#before_html_im)
- fn [`before_head_im`](#before_head_im)
- fn [`close_template_end`](#close_template_end)
- fn [`in_head_im`](#in_head_im)
- fn [`in_head_noscript_im`](#in_head_noscript_im)
- fn [`after_head_im`](#after_head_im)
- fn [`strip_leading_newline`](#strip_leading_newline)
- fn [`li_dd_loop`](#li_dd_loop)
- fn [`in_body_im`](#in_body_im)
- fn [`in_body_end_tag_formatting`](#in_body_end_tag_formatting)
- fn [`in_body_end_tag_other`](#in_body_end_tag_other)
- fn [`text_im`](#text_im)
- fn [`in_table_im`](#in_table_im)
- fn [`in_caption_im`](#in_caption_im)
- fn [`in_column_group_im`](#in_column_group_im)
- fn [`in_table_body_im`](#in_table_body_im)
- fn [`in_row_im`](#in_row_im)
- fn [`in_cell_im`](#in_cell_im)
- fn [`replace_template_top`](#replace_template_top)
- fn [`in_template_im`](#in_template_im)
- fn [`after_body_im`](#after_body_im)
- fn [`in_frameset_im`](#in_frameset_im)
- fn [`after_frameset_im`](#after_frameset_im)
- fn [`after_after_body_im`](#after_after_body_im)
- fn [`after_after_frameset_im`](#after_after_frameset_im)
- fn [`adjust_attribute_names`](#adjust_attribute_names)
- fn [`adjust_foreign_attributes`](#adjust_foreign_attributes)
- fn [`html_integration_point`](#html_integration_point)
- fn [`mathml_text_integration_point`](#mathml_text_integration_point)
- fn [`adjusted_current_node`](#adjusted_current_node)
- fn [`in_foreign_content`](#in_foreign_content)
- fn [`parse_foreign_content`](#parse_foreign_content)
- fn [`parse_current_token`](#parse_current_token)
- fn [`convert_attrs`](#convert_attrs)
- fn [`kind_of`](#kind_of)
- fn [`run`](#run)
- fn [`new_parser`](#new_parser)
- fn [`parse_tree`](#parse_tree)
- fn [`parse_fragment_tree`](#parse_fragment_tree)
- fn [`indent`](#indent)
- fn [`dump_level`](#dump_level)
- fn [`svg_tag_name`](#svg_tag_name)
- fn [`mathml_attr_name`](#mathml_attr_name)
- fn [`svg_attr_name`](#svg_attr_name)
- fn [`is_breakout`](#is_breakout)
- fn [`quirky_ids`](#quirky_ids)
- fn [`escape_into`](#escape_into)
- fn [`escape_comment_into`](#escape_comment_into)
- fn [`is_void_element`](#is_void_element)
- fn [`child_text_nodes_are_literal`](#child_text_nodes_are_literal)
- fn [`html_integration_point_t`](#html_integration_point_t)
- fn [`write_doctype_quoted`](#write_doctype_quoted)
- fn [`render1`](#render1)

## Constants

### K_ERROR {#K_ERROR}

```xo
const K_ERROR = 0
```

[Source: `std/htmlparse.xo:303`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L303)

### K_TEXT {#K_TEXT}

```xo
const K_TEXT = 1
```

[Source: `std/htmlparse.xo:305`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L305)

### K_START {#K_START}

```xo
const K_START = 2
```

[Source: `std/htmlparse.xo:307`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L307)

### K_END {#K_END}

```xo
const K_END = 3
```

[Source: `std/htmlparse.xo:309`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L309)

### K_COMMENT {#K_COMMENT}

```xo
const K_COMMENT = 5
```

[Source: `std/htmlparse.xo:311`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L311)

### K_DOCTYPE {#K_DOCTYPE}

```xo
const K_DOCTYPE = 6
```

[Source: `std/htmlparse.xo:313`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L313)

### IM_INITIAL {#IM_INITIAL}

```xo
const IM_INITIAL = 0
```

[Source: `std/htmlparse.xo:321`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L321)

### IM_BEFORE_HTML {#IM_BEFORE_HTML}

```xo
const IM_BEFORE_HTML = 1
```

[Source: `std/htmlparse.xo:323`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L323)

### IM_BEFORE_HEAD {#IM_BEFORE_HEAD}

```xo
const IM_BEFORE_HEAD = 2
```

[Source: `std/htmlparse.xo:325`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L325)

### IM_IN_HEAD {#IM_IN_HEAD}

```xo
const IM_IN_HEAD = 3
```

[Source: `std/htmlparse.xo:327`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L327)

### IM_IN_HEAD_NOSCRIPT {#IM_IN_HEAD_NOSCRIPT}

```xo
const IM_IN_HEAD_NOSCRIPT = 4
```

[Source: `std/htmlparse.xo:329`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L329)

### IM_AFTER_HEAD {#IM_AFTER_HEAD}

```xo
const IM_AFTER_HEAD = 5
```

[Source: `std/htmlparse.xo:331`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L331)

### IM_IN_BODY {#IM_IN_BODY}

```xo
const IM_IN_BODY = 6
```

[Source: `std/htmlparse.xo:333`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L333)

### IM_TEXT {#IM_TEXT}

```xo
const IM_TEXT = 7
```

[Source: `std/htmlparse.xo:335`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L335)

### IM_IN_TABLE {#IM_IN_TABLE}

```xo
const IM_IN_TABLE = 8
```

[Source: `std/htmlparse.xo:337`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L337)

### IM_IN_TABLE_TEXT {#IM_IN_TABLE_TEXT}

```xo
const IM_IN_TABLE_TEXT = 9
```

[Source: `std/htmlparse.xo:339`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L339)

### IM_IN_CAPTION {#IM_IN_CAPTION}

```xo
const IM_IN_CAPTION = 10
```

[Source: `std/htmlparse.xo:341`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L341)

### IM_IN_COLUMN_GROUP {#IM_IN_COLUMN_GROUP}

```xo
const IM_IN_COLUMN_GROUP = 11
```

[Source: `std/htmlparse.xo:343`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L343)

### IM_IN_TABLE_BODY {#IM_IN_TABLE_BODY}

```xo
const IM_IN_TABLE_BODY = 12
```

[Source: `std/htmlparse.xo:345`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L345)

### IM_IN_ROW {#IM_IN_ROW}

```xo
const IM_IN_ROW = 13
```

[Source: `std/htmlparse.xo:347`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L347)

### IM_IN_CELL {#IM_IN_CELL}

```xo
const IM_IN_CELL = 14
```

[Source: `std/htmlparse.xo:349`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L349)

### IM_IN_SELECT {#IM_IN_SELECT}

```xo
const IM_IN_SELECT = 15
```

[Source: `std/htmlparse.xo:351`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L351)

### IM_IN_SELECT_IN_TABLE {#IM_IN_SELECT_IN_TABLE}

```xo
const IM_IN_SELECT_IN_TABLE = 16
```

[Source: `std/htmlparse.xo:353`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L353)

### IM_IN_TEMPLATE {#IM_IN_TEMPLATE}

```xo
const IM_IN_TEMPLATE = 17
```

[Source: `std/htmlparse.xo:355`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L355)

### IM_AFTER_BODY {#IM_AFTER_BODY}

```xo
const IM_AFTER_BODY = 18
```

[Source: `std/htmlparse.xo:357`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L357)

### IM_IN_FRAMESET {#IM_IN_FRAMESET}

```xo
const IM_IN_FRAMESET = 19
```

[Source: `std/htmlparse.xo:359`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L359)

### IM_AFTER_FRAMESET {#IM_AFTER_FRAMESET}

```xo
const IM_AFTER_FRAMESET = 20
```

[Source: `std/htmlparse.xo:361`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L361)

### IM_AFTER_AFTER_BODY {#IM_AFTER_AFTER_BODY}

```xo
const IM_AFTER_AFTER_BODY = 21
```

[Source: `std/htmlparse.xo:363`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L363)

### IM_AFTER_AFTER_FRAMESET {#IM_AFTER_AFTER_FRAMESET}

```xo
const IM_AFTER_AFTER_FRAMESET = 22
```

[Source: `std/htmlparse.xo:365`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L365)

### IM_IGNORE_REMAINING {#IM_IGNORE_REMAINING}

```xo
const IM_IGNORE_REMAINING = 23
```

[Source: `std/htmlparse.xo:367`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L367)

### IM_NONE {#IM_NONE}

```xo
const IM_NONE = -1
```

[Source: `std/htmlparse.xo:369`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L369)

### SCOPE_DEFAULT {#SCOPE_DEFAULT}

```xo
const SCOPE_DEFAULT = 0
```

[Source: `std/htmlparse.xo:371`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L371)

### SCOPE_LIST_ITEM {#SCOPE_LIST_ITEM}

```xo
const SCOPE_LIST_ITEM = 1
```

[Source: `std/htmlparse.xo:373`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L373)

### SCOPE_BUTTON {#SCOPE_BUTTON}

```xo
const SCOPE_BUTTON = 2
```

[Source: `std/htmlparse.xo:375`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L375)

### SCOPE_TABLE {#SCOPE_TABLE}

```xo
const SCOPE_TABLE = 3
```

[Source: `std/htmlparse.xo:377`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L377)

### SCOPE_TABLE_ROW {#SCOPE_TABLE_ROW}

```xo
const SCOPE_TABLE_ROW = 4
```

[Source: `std/htmlparse.xo:379`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L379)

### SCOPE_TABLE_BODY {#SCOPE_TABLE_BODY}

```xo
const SCOPE_TABLE_BODY = 5
```

[Source: `std/htmlparse.xo:381`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L381)

### ERR_NIL_NODE {#ERR_NIL_NODE}

```xo
const ERR_NIL_NODE = "runtime error: invalid memory address or nil pointer dereference"
```

Go's runtime error for a nil Node read from an empty open stack
(nodeStack.top), which parse recovers into its error (b49).

[Source: `std/htmlparse.xo:520`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L520)

### DOC {#DOC}

```xo
const DOC = 0
```

[Source: `std/htmlparse.xo:991`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L991)

### WHITESPACE {#WHITESPACE}

```xo
const WHITESPACE = " \t\r\n\u{0c}"
```

[Source: `std/htmlparse.xo:993`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L993)

### ESCAPED_CHARS {#ESCAPED_CHARS}

```xo
const ESCAPED_CHARS = "&'<>\"\r"
```

[Source: `std/htmlparse.xo:3133`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3133)

### PLAINTEXT_ABORT {#PLAINTEXT_ABORT}

```xo
const PLAINTEXT_ABORT = "html: internal error (plaintext abort)"
```

[Source: `std/htmlparse.xo:3267`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3267)

## Types

### NodeType {#NodeType}

```xo
pub enum NodeType {
  Error
  Text
  Document
  Element
  Comment
  Doctype
  Raw
} derive Eq
```

Go's html.NodeType (without the internal scope marker).

[Source: `std/htmlparse.xo:25`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L25)

#### NodeType.display {#NodeType.display}

```xo
pub fn (t: NodeType) display() -> Str
```

Go's NodeType.String.

[Source: `std/htmlparse.xo:154`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L154)

### Attr {#Attr}

```xo
pub struct Attr {
  pub namespace: Str
  pub key: Str
  pub val: Str
} derive Eq
```

Go's html.Attribute: `namespace` is "" except for the adjusted foreign
attributes (`xlink`, `xml`, `xmlns`).

[Source: `std/htmlparse.xo:37`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L37)

### Node {#Node}

```xo
pub struct Node {
  pub typ: NodeType
  pub data: Str
  pub namespace: Str
  pub attrs: List[Attr]
  pub parent: Int
  pub first_child: Int
  pub last_child: Int
  pub prev: Int
  pub next: Int
}
```

Go's html.Node: `data` is the tag name of an element (lower case, with the
svg camel case adjustments), the text of a text or comment node, the name of
a doctype (its public and system identifiers are the attributes `public`
and `system`). `namespace` is "" for html, `math` or `svg`. Tree links are
indexes into `Tree.nodes`, -1 for none.

[Source: `std/htmlparse.xo:48`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L48)

### Tree {#Tree}

```xo
pub struct Tree {
  pub nodes: List[Node]
  pub root: Int
}
```

The result of a parse: the nodes and `root`, the node whose children are the
result (the document, or for a fragment the html element Go's ParseFragment
takes its nodes from).

[Source: `std/htmlparse.xo:63`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L63)

#### Tree.render {#Tree.render}

```xo
pub fn (t: Tree) render() -> Str ! RenderErr
```

html.Render of the whole result: the children of `root` in order.

[Source: `std/htmlparse.xo:114`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L114)

#### Tree.render_node {#Tree.render_node}

```xo
pub fn (t: Tree) render_node(n: Int) -> Str ! RenderErr
```

html.Render of one node (a document renders its children).

[Source: `std/htmlparse.xo:131`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L131)

#### Tree.dump {#Tree.dump}

```xo
pub fn (t: Tree) dump() -> Str
```

The tree in the html5lib tree-construction format Go's tests compare (`| `
lines, two spaces per level, attributes sorted by key, `content` under a
template).

[Source: `std/htmlparse.xo:143`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L143)

#### Tree.new_node {#Tree.new_node}

```xo
pub fn (var t: Tree) new_node(typ: NodeType, data: Str) -> Int
```

A node of typ with data, attached to nothing (Go's &html.Node{Type: typ,
Data: data}), added to the tree; its index.

[Source: `std/htmlparse.xo:171`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L171)

#### Tree.insert_before {#Tree.insert_before}

```xo
pub fn (var t: Tree) insert_before(parent: Int, c: Int, old: Int)
```

Go's InsertBefore: c, attached to nothing, as a child of parent before
old, or last when old is -1. Faults with Go's panic text when c is
attached.

[Source: `std/htmlparse.xo:179`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L179)

#### Tree.append_child {#Tree.append_child}

```xo
pub fn (var t: Tree) append_child(parent: Int, c: Int)
```

Go's AppendChild: c, attached to nothing, as parent's last child.
Faults with Go's panic text when c is attached.

[Source: `std/htmlparse.xo:208`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L208)

#### Tree.remove_child {#Tree.remove_child}

```xo
pub fn (var t: Tree) remove_child(parent: Int, c: Int)
```

Go's RemoveChild: c, a child of parent, detached (it stays in `nodes`,
attached to nothing, and may be added again). Faults with Go's panic
text when c is not parent's child.

[Source: `std/htmlparse.xo:226`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L226)

#### Tree.ancestors {#Tree.ancestors}

```xo
pub fn (t: Tree) ancestors(n: Int) -> List[Int]
```

Go's Ancestors: n's parent, its parent, and on to the top.

[Source: `std/htmlparse.xo:250`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L250)

#### Tree.child_nodes {#Tree.child_nodes}

```xo
pub fn (t: Tree) child_nodes(n: Int) -> List[Int]
```

Go's ChildNodes: n's children in order.

[Source: `std/htmlparse.xo:261`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L261)

#### Tree.descendants {#Tree.descendants}

```xo
pub fn (t: Tree) descendants(n: Int) -> List[Int]
```

Go's Descendants: the nodes under n in document order (pre-order), n
itself not included.

[Source: `std/htmlparse.xo:273`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L273)

### ParseErr {#ParseErr}

```xo
pub struct ParseErr {
  pub msg: Str
}
```

A parse failure: the open elements nest deeper than 512 (Go's error and
panic text), or the tokenizer's buffer limit.

[Source: `std/htmlparse.xo:70`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L70)

#### ParseErr.display {#ParseErr.display}

```xo
pub fn (e: ParseErr) display() -> Str
```

[Source: `std/htmlparse.xo:74`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L74)

### RenderErr {#RenderErr}

```xo
pub struct RenderErr {
  pub msg: Str
}
```

A tree Render refuses: an error node, a void element with children, a
doctype identifier with both quote types.

[Source: `std/htmlparse.xo:78`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L78)

#### RenderErr.display {#RenderErr.display}

```xo
pub fn (e: RenderErr) display() -> Str
```

[Source: `std/htmlparse.xo:82`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L82)

### Tok {#Tok}

```xo
struct Tok {
  typ: Int
  data: Str
  attrs: List[Attr]
}
```

[Source: `std/htmlparse.xo:315`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L315)

### Parser {#Parser}

```xo
struct Parser {
  tz: htmltok.Tokenizer
  tok: Tok
  has_self_closing: Bool
  nodes: List[Node]
  oe: List[Int]
  afe: List[Int]
  head: Int
  form: Int
  scripting: Bool
  frameset_ok: Bool
  template_stack: List[Int]
  im: Int
  original_im: Int
  foster_parenting: Bool
  quirks: Bool
  fragment: Bool
  context: Int
  text_nodes: Map[Int, List[Str]]
  err: Str
}
```

[Source: `std/htmlparse.xo:383`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L383)

## Functions

### parse {#parse}

```xo
pub fn parse(text: Str) -> Tree ! ParseErr
```

html.Parse: the document of `text` (UTF-8), scripting enabled.

[Source: `std/htmlparse.xo:85`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L85)

### parse_with {#parse_with}

```xo
pub fn parse_with(text: Str, scripting: Bool) -> Tree ! ParseErr
```

html.ParseWithOptions with ParseOptionEnableScripting(scripting).

[Source: `std/htmlparse.xo:88`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L88)

### parse_fragment {#parse_fragment}

```xo
pub fn parse_fragment(text: Str, context_namespace: Str, context_tag: Str) -> Tree ! ParseErr
```

html.ParseFragment: `text` as the inner html of an element of `context_tag`
in `context_namespace` ("", `math` or `svg`); an empty tag parses a
document. The nodes are the children of the result's `root`.

[Source: `std/htmlparse.xo:98`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L98)

### parse_fragment_with {#parse_fragment_with}

```xo
pub fn parse_fragment_with(text: Str, context_namespace: Str, context_tag: Str, scripting: Bool) -> Tree ! ParseErr
```

html.ParseFragmentWithOptions with the scripting flag.

[Source: `std/htmlparse.xo:103`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L103)

### escape {#escape}

```xo
pub fn escape(s: Str) -> Str
```

html.EscapeString as x/net's renderer applies it: `&`, `'`, `<`, `>`, `"`
and carriage return as `&amp;`, `&#39;`, `&lt;`, `&gt;`, `&#34;`, `&#13;`.

[Source: `std/htmlparse.xo:297`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L297)

### new_node {#new_node}

```xo
fn new_node(var p: Parser, typ: NodeType, data: Str) -> Int
```

[Source: `std/htmlparse.xo:407`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L407)

### append_child {#append_child}

```xo
fn append_child(var p: Parser, n: Int, c: Int)
```

Node.AppendChild.

[Source: `std/htmlparse.xo:413`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L413)

### insert_before {#insert_before}

```xo
fn insert_before(var p: Parser, n: Int, new_child: Int, old_child: Int)
```

Node.InsertBefore (old -1 appends).

[Source: `std/htmlparse.xo:426`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L426)

### remove_child {#remove_child}

```xo
fn remove_child(var p: Parser, n: Int, c: Int)
```

[Source: `std/htmlparse.xo:450`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L450)

### reparent_children {#reparent_children}

```xo
fn reparent_children(var p: Parser, dst: Int, src: Int)
```

[Source: `std/htmlparse.xo:470`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L470)

### clone_node {#clone_node}

```xo
fn clone_node(var p: Parser, n: Int) -> Int
```

Node.clone: type, data and attributes (not the namespace).

[Source: `std/htmlparse.xo:482`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L482)

### stack_top {#stack_top}

```xo
fn stack_top(s: List[Int]) -> Int
```

[Source: `std/htmlparse.xo:488`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L488)

### stack_index {#stack_index}

```xo
fn stack_index(s: List[Int], n: Int) -> Int
```

[Source: `std/htmlparse.xo:495`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L495)

### stack_remove {#stack_remove}

```xo
fn stack_remove(var s: List[Int], n: Int)
```

[Source: `std/htmlparse.xo:506`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L506)

### stack_insert {#stack_insert}

```xo
fn stack_insert(var s: List[Int], i: Int, n: Int)
```

[Source: `std/htmlparse.xo:514`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L514)

### oe_top {#oe_top}

```xo
fn oe_top(var p: Parser) -> Int
```

nodeStack.top where Go reads the Node it returns: the top of the open
stack, or, when the stack is empty, node 0 with Go's nil dereference
latched as the parse's error (a fragment in an svg or math context
after `</html>`, b49).

[Source: `std/htmlparse.xo:526`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L526)

### template_pop {#template_pop}

```xo
fn template_pop(var p: Parser)
```

insertionModeStack.pop: an empty stack latches Go's index error, which
parse recovers into its error; without it the parser looped (b49).

[Source: `std/htmlparse.xo:539`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L539)

### truncate {#truncate}

```xo
fn truncate(var s: List[Int], n: Int)
```

[Source: `std/htmlparse.xo:549`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L549)

### oe_contains {#oe_contains}

```xo
fn oe_contains(p: Parser, tag: Str) -> Bool
```

nodeStack.contains: an html element with the tag.

[Source: `std/htmlparse.xo:556`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L556)

### top {#top}

```xo
fn top(p: Parser) -> Int
```

[Source: `std/htmlparse.xo:565`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L565)

### is_special_html {#is_special_html}

```xo
fn is_special_html(name: Str) -> Bool
```

[Source: `std/htmlparse.xo:573`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L573)

### is_special_element {#is_special_element}

```xo
fn is_special_element(p: Parser, n: Int) -> Bool
```

[Source: `std/htmlparse.xo:587`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L587)

### default_scope_stops {#default_scope_stops}

```xo
fn default_scope_stops(ns: Str, tag: Str) -> Bool
```

[Source: `std/htmlparse.xo:602`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L602)

### index_in_scope {#index_in_scope}

```xo
fn index_in_scope(p: Parser, s: Int, t1: Str, t2: Str = "", t3: Str = "") -> Int
```

indexOfElementInScope: the index in the open elements of the nearest match, -1 when a scope boundary comes first.

[Source: `std/htmlparse.xo:617`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L617)

### element_in_scope {#element_in_scope}

```xo
fn element_in_scope(p: Parser, s: Int, t1: Str, t2: Str = "", t3: Str = "") -> Bool
```

[Source: `std/htmlparse.xo:654`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L654)

### pop_until {#pop_until}

```xo
fn pop_until(var p: Parser, s: Int, t1: Str, t2: Str = "", t3: Str = "") -> Bool
```

[Source: `std/htmlparse.xo:656`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L656)

### clear_stack_to_context {#clear_stack_to_context}

```xo
fn clear_stack_to_context(var p: Parser, s: Int)
```

[Source: `std/htmlparse.xo:665`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L665)

### parse_generic_raw_text_element {#parse_generic_raw_text_element}

```xo
fn parse_generic_raw_text_element(var p: Parser)
```

[Source: `std/htmlparse.xo:691`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L691)

### generate_implied_end_tags {#generate_implied_end_tags}

```xo
fn generate_implied_end_tags(var p: Parser, except: Str = "")
```

generateImpliedEndTags: pops dd, dt, li, optgroup, option, p, rb, rp, rt and rtc, except those named.

[Source: `std/htmlparse.xo:698`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L698)

### add_child {#add_child}

```xo
fn add_child(var p: Parser, n: Int)
```

[Source: `std/htmlparse.xo:719`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L719)

### insert_open_element {#insert_open_element}

```xo
fn insert_open_element(var p: Parser, n: Int)
```

[Source: `std/htmlparse.xo:731`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L731)

### should_foster_parent {#should_foster_parent}

```xo
fn should_foster_parent(p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:738`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L738)

### foster_parent {#foster_parent}

```xo
fn foster_parent(var p: Parser, n: Int)
```

[Source: `std/htmlparse.xo:748`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L748)

### add_text {#add_text}

```xo
fn add_text(var p: Parser, text: Str)
```

[Source: `std/htmlparse.xo:793`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L793)

### add_comment {#add_comment}

```xo
fn add_comment(var p: Parser, text: Str)
```

[Source: `std/htmlparse.xo:812`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L812)

### append_text {#append_text}

```xo
fn append_text(var p: Parser, n: Int, text: Str)
```

appendText: text nodes grow by pieces joined when the parse ends (Go keeps a byte slice per node).

[Source: `std/htmlparse.xo:818`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L818)

### attr_compare {#attr_compare}

```xo
fn attr_compare(a: Attr, b: Attr) -> Int
```

[Source: `std/htmlparse.xo:830`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L830)

### sort_attrs {#sort_attrs}

```xo
fn sort_attrs(attrs: List[Attr]) -> List[Attr]
```

[Source: `std/htmlparse.xo:843`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L843)

### add_element {#add_element}

```xo
fn add_element(var p: Parser)
```

[Source: `std/htmlparse.xo:847`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L847)

### add_formatting_element {#add_formatting_element}

```xo
fn add_formatting_element(var p: Parser)
```

addFormattingElement: Noah's Ark clause (three identical elements at most), then the element joins afe.

[Source: `std/htmlparse.xo:854`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L854)

### clear_active_formatting_elements {#clear_active_formatting_elements}

```xo
fn clear_active_formatting_elements(var p: Parser)
```

[Source: `std/htmlparse.xo:893`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L893)

### reconstruct_active_formatting_elements {#reconstruct_active_formatting_elements}

```xo
fn reconstruct_active_formatting_elements(var p: Parser)
```

[Source: `std/htmlparse.xo:903`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L903)

### acknowledge_self_closing_tag {#acknowledge_self_closing_tag}

```xo
fn acknowledge_self_closing_tag(var p: Parser)
```

[Source: `std/htmlparse.xo:931`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L931)

### set_original_im {#set_original_im}

```xo
fn set_original_im(var p: Parser)
```

[Source: `std/htmlparse.xo:933`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L933)

### reset_insertion_mode {#reset_insertion_mode}

```xo
fn reset_insertion_mode(var p: Parser)
```

[Source: `std/htmlparse.xo:940`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L940)

### is_ws_byte {#is_ws_byte}

```xo
fn is_ws_byte(b: UInt8) -> Bool
```

[Source: `std/htmlparse.xo:995`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L995)

### only_ws {#only_ws}

```xo
fn only_ws(s: Str) -> Str
```

[Source: `std/htmlparse.xo:997`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L997)

### copy_attributes {#copy_attributes}

```xo
fn copy_attributes(var p: Parser, dst: Int, src: List[Attr])
```

[Source: `std/htmlparse.xo:1017`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1017)

### tok_has_attr_hidden {#tok_has_attr_hidden}

```xo
fn tok_has_attr_hidden(p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1033`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1033)

### pop_oe {#pop_oe}

```xo
fn pop_oe(var p: Parser) -> Int
```

[Source: `std/htmlparse.xo:1042`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1042)

### add_comment_doc {#add_comment_doc}

```xo
fn add_comment_doc(var p: Parser, doc: Int, text: Str)
```

[Source: `std/htmlparse.xo:1044`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1044)

### parse_doctype {#parse_doctype}

```xo
fn parse_doctype(var p: Parser, str: Str) -> Bool
```

parseDoctype (doctype.go): the doctype node and whether quirks mode applies.

[Source: `std/htmlparse.xo:1050`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1050)

### is_heading {#is_heading}

```xo
fn is_heading(d: Str) -> Bool
```

[Source: `std/htmlparse.xo:1125`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1125)

### call_im {#call_im}

```xo
fn call_im(var p: Parser, im: Int) -> Bool
```

[Source: `std/htmlparse.xo:1127`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1127)

### parse_implied_token {#parse_implied_token}

```xo
fn parse_implied_token(var p: Parser, typ: Int, data: Str)
```

[Source: `std/htmlparse.xo:1153`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1153)

### initial_im {#initial_im}

```xo
fn initial_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1163`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1163)

### before_html_im {#before_html_im}

```xo
fn before_html_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1183`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1183)

### before_head_im {#before_head_im}

```xo
fn before_head_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1213`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1213)

### close_template_end {#close_template_end}

```xo
fn close_template_end(var p: Parser)
```

[Source: `std/htmlparse.xo:1246`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1246)

### in_head_im {#in_head_im}

```xo
fn in_head_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1262`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1262)

### in_head_noscript_im {#in_head_noscript_im}

```xo
fn in_head_noscript_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1356`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1356)

### after_head_im {#after_head_im}

```xo
fn after_head_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1398`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1398)

### strip_leading_newline {#strip_leading_newline}

```xo
fn strip_leading_newline(d: Str) -> Str
```

[Source: `std/htmlparse.xo:1461`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1461)

### li_dd_loop {#li_dd_loop}

```xo
fn li_dd_loop(var p: Parser, a: Str, b: Str)
```

[Source: `std/htmlparse.xo:1472`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1472)

### in_body_im {#in_body_im}

```xo
fn in_body_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:1490`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1490)

### in_body_end_tag_formatting {#in_body_end_tag_formatting}

```xo
fn in_body_end_tag_formatting(var p: Parser, tag: Str)
```

The adoption agency algorithm (inBodyEndTagFormatting).

[Source: `std/htmlparse.xo:1874`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1874)

### in_body_end_tag_other {#in_body_end_tag_other}

```xo
fn in_body_end_tag_other(var p: Parser, tag: Str)
```

[Source: `std/htmlparse.xo:1986`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L1986)

### text_im {#text_im}

```xo
fn text_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2000`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2000)

### in_table_im {#in_table_im}

```xo
fn in_table_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2023`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2023)

### in_caption_im {#in_caption_im}

```xo
fn in_caption_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2121`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2121)

### in_column_group_im {#in_column_group_im}

```xo
fn in_column_group_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2162`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2162)

### in_table_body_im {#in_table_body_im}

```xo
fn in_table_body_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2223`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2223)

### in_row_im {#in_row_im}

```xo
fn in_row_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2276`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2276)

### in_cell_im {#in_cell_im}

```xo
fn in_cell_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2337`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2337)

### replace_template_top {#replace_template_top}

```xo
fn replace_template_top(var p: Parser, im: Int)
```

[Source: `std/htmlparse.xo:2381`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2381)

### in_template_im {#in_template_im}

```xo
fn in_template_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2387`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2387)

### after_body_im {#after_body_im}

```xo
fn after_body_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2433`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2433)

### in_frameset_im {#in_frameset_im}

```xo
fn in_frameset_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2465`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2465)

### after_frameset_im {#after_frameset_im}

```xo
fn after_frameset_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2507`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2507)

### after_after_body_im {#after_after_body_im}

```xo
fn after_after_body_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2532`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2532)

### after_after_frameset_im {#after_after_frameset_im}

```xo
fn after_after_frameset_im(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2555`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2555)

### adjust_attribute_names {#adjust_attribute_names}

```xo
fn adjust_attribute_names(attrs: List[Attr], math: Bool) -> List[Attr]
```

[Source: `std/htmlparse.xo:2578`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2578)

### adjust_foreign_attributes {#adjust_foreign_attributes}

```xo
fn adjust_foreign_attributes(attrs: List[Attr]) -> List[Attr]
```

[Source: `std/htmlparse.xo:2596`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2596)

### html_integration_point {#html_integration_point}

```xo
fn html_integration_point(p: Parser, n: Int) -> Bool
```

[Source: `std/htmlparse.xo:2617`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2617)

### mathml_text_integration_point {#mathml_text_integration_point}

```xo
fn mathml_text_integration_point(p: Parser, n: Int) -> Bool
```

[Source: `std/htmlparse.xo:2639`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2639)

### adjusted_current_node {#adjusted_current_node}

```xo
fn adjusted_current_node(p: Parser) -> Int
```

[Source: `std/htmlparse.xo:2647`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2647)

### in_foreign_content {#in_foreign_content}

```xo
fn in_foreign_content(p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2654`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2654)

### parse_foreign_content {#parse_foreign_content}

```xo
fn parse_foreign_content(var p: Parser) -> Bool
```

[Source: `std/htmlparse.xo:2684`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2684)

### parse_current_token {#parse_current_token}

```xo
fn parse_current_token(var p: Parser)
```

[Source: `std/htmlparse.xo:2763`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2763)

### convert_attrs {#convert_attrs}

```xo
fn convert_attrs(src: List[htmltok.Attribute]) -> List[Attr]
```

[Source: `std/htmlparse.xo:2777`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2777)

### kind_of {#kind_of}

```xo
fn kind_of(t: htmltok.TokenType) -> Int
```

[Source: `std/htmlparse.xo:2785`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2785)

### run {#run}

```xo
fn run(var p: Parser) -> Str
```

[Source: `std/htmlparse.xo:2797`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2797)

### new_parser {#new_parser}

```xo
fn new_parser(tz: htmltok.Tokenizer) -> Parser
```

[Source: `std/htmlparse.xo:2838`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2838)

### parse_tree {#parse_tree}

```xo
fn parse_tree(text: Str, scripting: Bool) -> Result[Tree, Str]
```

Parse (scripting on, as Go's default).

[Source: `std/htmlparse.xo:2845`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2845)

### parse_fragment_tree {#parse_fragment_tree}

```xo
fn parse_fragment_tree(text: Str, ctx_namespace: Str, ctx_tag: Str, scripting: Bool) -> Result[Tree, Str]
```

ParseFragment with a context element (an unattached node of that namespace and tag).

[Source: `std/htmlparse.xo:2857`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2857)

### indent {#indent}

```xo
fn indent(var sb: List[Str], level: Int)
```

[Source: `std/htmlparse.xo:2887`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2887)

### dump_level {#dump_level}

```xo
fn dump_level(t: Tree, var sb: List[Str], n: Int, lvl: Int)
```

[Source: `std/htmlparse.xo:2894`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2894)

### svg_tag_name {#svg_tag_name}

```xo
fn svg_tag_name(s: Str) -> Str
```

[Source: `std/htmlparse.xo:2953`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2953)

### mathml_attr_name {#mathml_attr_name}

```xo
fn mathml_attr_name(s: Str) -> Str
```

[Source: `std/htmlparse.xo:2995`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L2995)

### svg_attr_name {#svg_attr_name}

```xo
fn svg_attr_name(s: Str) -> Str
```

[Source: `std/htmlparse.xo:3002`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3002)

### is_breakout {#is_breakout}

```xo
fn is_breakout(s: Str) -> Bool
```

[Source: `std/htmlparse.xo:3066`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3066)

### quirky_ids {#quirky_ids}

```xo
fn quirky_ids() -> List[Str]
```

[Source: `std/htmlparse.xo:3073`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3073)

### escape_into {#escape_into}

```xo
fn escape_into(var out: StrBuilder, s: Str)
```

[Source: `std/htmlparse.xo:3135`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3135)

### escape_comment_into {#escape_comment_into}

```xo
fn escape_comment_into(var out: StrBuilder, s: Str)
```

escapeComment: every `&`, and a `>` at the start of the data or after `!` or `-`.

[Source: `std/htmlparse.xo:3166`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3166)

### is_void_element {#is_void_element}

```xo
fn is_void_element(d: Str) -> Bool
```

[Source: `std/htmlparse.xo:3202`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3202)

### child_text_nodes_are_literal {#child_text_nodes_are_literal}

```xo
fn child_text_nodes_are_literal(p: Tree, n: Int) -> Bool
```

childTextNodesAreLiteral: the text of a script-like element is written as is, when the parser would keep the
element in the html namespace on re-parse.

[Source: `std/htmlparse.xo:3212`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3212)

### html_integration_point_t {#html_integration_point_t}

```xo
fn html_integration_point_t(t: Tree, n: Int) -> Bool
```

[Source: `std/htmlparse.xo:3233`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3233)

### write_doctype_quoted {#write_doctype_quoted}

```xo
fn write_doctype_quoted(var out: StrBuilder, s: Str) -> Str
```

[Source: `std/htmlparse.xo:3253`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3253)

### render1 {#render1}

```xo
fn render1(t: Tree, var out: StrBuilder, n: Int) -> Str
```

render1: "" on success, PLAINTEXT_ABORT after a plaintext element, else the error text.

[Source: `std/htmlparse.xo:3270`](https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo#L3270)
