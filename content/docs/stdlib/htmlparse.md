---
title: "std/htmlparse"
linkTitle: "htmlparse"
description: "golang.org/x/net/html's tree builder on the tokens of std/htmltok: the HTML5 tree construction algorithm (insertion modes, the adoption agency algorithm, foster parenting, foreign content for svg and math, quirks mode from doctypes, fragment parsing with a context element) and Render."
toc: true
module: "std/htmlparse"
source: "https://github.com/xo-lang/xo/blob/main/std/htmlparse.xo"
generated: "scripts/sync-content.py from `xo doc std/htmlparse`; edit the doc comments in the Xo repo, not this file"
---
148 declarations that are not pub are not shown (`xo doc --all` shows them).

## Index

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
- fn [`parse`](#parse)
- fn [`parse_with`](#parse_with)
- fn [`parse_fragment`](#parse_fragment)
- fn [`parse_fragment_with`](#parse_fragment_with)
- fn [`escape`](#escape)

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
