---
title: "std/ndarray"
linkTitle: "ndarray"
description: "Shaped N-dimensional tensor views over Packed numeric buffers (Float, Float32, Float16, BFloat16, Int, and sized ints)."
toc: true
module: "std/ndarray"
source: "https://github.com/xo-lang/xo/blob/main/std/ndarray.xo"
generated: "scripts/sync-content.py from `xo doc std/ndarray`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`DYN`](#DYN)
- type [`NdArray`](#NdArray)
  - method [`NdArray.zeros`](#NdArray.zeros)
  - method [`NdArray.full`](#NdArray.full)
  - method [`NdArray.from_list`](#NdArray.from_list)
  - method [`NdArray.from_view`](#NdArray.from_view)
  - method [`NdArray.from_bytes`](#NdArray.from_bytes)
  - method [`NdArray.from_region`](#NdArray.from_region)
  - method [`NdArray.from_mmap`](#NdArray.from_mmap)
  - method [`NdArray.ndim`](#NdArray.ndim)
  - method [`NdArray.shape`](#NdArray.shape)
  - method [`NdArray.dim`](#NdArray.dim)
  - method [`NdArray.strides`](#NdArray.strides)
  - method [`NdArray.offset`](#NdArray.offset)
  - method [`NdArray.numel`](#NdArray.numel)
  - method [`NdArray.is_empty`](#NdArray.is_empty)
  - method [`NdArray.is_contiguous`](#NdArray.is_contiguous)
  - method [`NdArray.dyn`](#NdArray.dyn)
  - method [`NdArray.checked_flat_offset`](#NdArray.checked_flat_offset)
  - method [`NdArray.at`](#NdArray.at)
  - method [`NdArray.get`](#NdArray.get)
  - method [`NdArray.at1`](#NdArray.at1)
  - method [`NdArray.at2`](#NdArray.at2)
  - method [`NdArray.at3`](#NdArray.at3)
  - method [`NdArray.flat_at`](#NdArray.flat_at)
  - method [`NdArray.index_axis`](#NdArray.index_axis)
  - method [`NdArray.row`](#NdArray.row)
  - method [`NdArray.slice_axis`](#NdArray.slice_axis)
  - method [`NdArray.slice`](#NdArray.slice)
  - method [`NdArray.swap_axes`](#NdArray.swap_axes)
  - method [`NdArray.transpose`](#NdArray.transpose)
  - method [`NdArray.permute`](#NdArray.permute)
  - method [`NdArray.squeeze`](#NdArray.squeeze)
  - method [`NdArray.unsqueeze`](#NdArray.unsqueeze)
  - method [`NdArray.broadcast_to`](#NdArray.broadcast_to)
  - method [`NdArray.reshape_view`](#NdArray.reshape_view)
  - method [`NdArray.reshape`](#NdArray.reshape)
  - method [`NdArray.contiguous`](#NdArray.contiguous)
  - method [`NdArray.into_unique_buf`](#NdArray.into_unique_buf)
  - method [`NdArray.set`](#NdArray.set)
  - method [`NdArray.set1`](#NdArray.set1)
  - method [`NdArray.set2`](#NdArray.set2)
  - method [`NdArray.set3`](#NdArray.set3)
  - method [`NdArray.fill`](#NdArray.fill)
  - method [`NdArray.copy_from`](#NdArray.copy_from)
  - method [`NdArray.as_view`](#NdArray.as_view)
  - method [`NdArray.as_bytes`](#NdArray.as_bytes)
  - method [`NdArray.to_list`](#NdArray.to_list)
  - method [`NdArray.to_f16`](#NdArray.to_f16)
  - method [`NdArray.to_bf16`](#NdArray.to_bf16)
  - method [`NdArray.to_f64`](#NdArray.to_f64)
  - method [`NdArray.to_f32`](#NdArray.to_f32)
  - method [`NdArray.matmul`](#NdArray.matmul)
  - method [`NdArray.scale`](#NdArray.scale)
  - method [`NdArray.add_ip`](#NdArray.add_ip)
  - method [`NdArray.scale_ip`](#NdArray.scale_ip)
  - method [`NdArray.axpy_ip`](#NdArray.axpy_ip)
  - method [`NdArray.sum`](#NdArray.sum)
  - method [`NdArray.sum_axis`](#NdArray.sum_axis)
  - method [`NdArray.mean_axis`](#NdArray.mean_axis)
  - method [`NdArray.max_axis`](#NdArray.max_axis)
  - method [`NdArray.sum_last`](#NdArray.sum_last)
- type [`QTensor`](#QTensor)
- fn [`nd_fault`](#nd_fault)
- fn [`validate_shape_and_numel`](#validate_shape_and_numel)
- fn [`row_major_strides`](#row_major_strides)
- fn [`check_same_nonneg`](#check_same_nonneg)
- fn [`norm_axis`](#norm_axis)
- fn [`is_row_major_contiguous`](#is_row_major_contiguous)
- fn [`flat_to_coords`](#flat_to_coords)
- fn [`coords_offset`](#coords_offset)
- fn [`zeros`](#zeros)
- fn [`full`](#full)
- fn [`from_list`](#from_list)
- fn [`from_view`](#from_view)
- fn [`from_bytes`](#from_bytes)
- fn [`from_strided`](#from_strided)
- fn [`from_region`](#from_region)
- fn [`from_mmap`](#from_mmap)
- fn [`ones_f32`](#ones_f32)
- fn [`ones_f64`](#ones_f64)
- fn [`eye_f32`](#eye_f32)
- fn [`eye_f64`](#eye_f64)
- fn [`randn_f32`](#randn_f32)
- fn [`resolve_reshape_target`](#resolve_reshape_target)
- fn [`f16_to_f32`](#f16_to_f32)
- fn [`bf16_to_f32`](#bf16_to_f32)
- fn [`new_qtensor`](#new_qtensor)
- fn [`broadcast_pair_shape`](#broadcast_pair_shape)
- fn [`matmul`](#matmul)
- fn [`elem_binop_f32`](#elem_binop_f32)
- fn [`add`](#add)
- fn [`sub`](#sub)
- fn [`mul`](#mul)
- fn [`axis_reduce_f32`](#axis_reduce_f32)
- fn [`silu`](#silu)
- fn [`softmax`](#softmax)
- fn [`rmsnorm`](#rmsnorm)
- fn [`matmul_f64`](#matmul_f64)

## Constants

### DYN {#DYN}

```xo
pub const DYN: Int = -1
```

Sentinel for an inferred dimension in `reshape` or a dynamic dimension in
runtime shape checks.

[Source: `std/ndarray.xo:17`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L17)

## Types

### NdArray {#NdArray}

```xo
pub struct NdArray[T: Packed] {
  buf: View[T]
  off: Int
  dims: List[Int]
  str: List[Int]
}
```

Shaped N-dimensional array/tensor view over packed values of type `T`.

[Source: `std/ndarray.xo:20`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L20)

#### NdArray.zeros {#NdArray.zeros}

```xo
pub fn (static: NdArray[T]) zeros(shape: List[Int]) -> NdArray[T]
```

Static constructor alias for `zeros[T](shape)`.

[Source: `std/ndarray.xo:143`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L143)

#### NdArray.full {#NdArray.full}

```xo
pub fn (static: NdArray[T]) full(shape: List[Int], val: T) -> NdArray[T]
```

Static constructor alias for `full[T](shape, val)`.

[Source: `std/ndarray.xo:158`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L158)

#### NdArray.from_list {#NdArray.from_list}

```xo
pub fn (static: NdArray[T]) from_list(xs: List[T], shape: List[Int]) -> NdArray[T] ! Str
```

Static constructor alias for `from_list[T](xs, shape)`.

[Source: `std/ndarray.xo:173`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L173)

#### NdArray.from_view {#NdArray.from_view}

```xo
pub fn (static: NdArray[T]) from_view(v: View[T], shape: List[Int]) -> NdArray[T] ! Str
```

Static constructor alias for `from_view[T](v, shape)`.

[Source: `std/ndarray.xo:187`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L187)

#### NdArray.from_bytes {#NdArray.from_bytes}

```xo
pub fn (static: NdArray[T]) from_bytes(b: Bytes, shape: List[Int]) -> NdArray[T] ! Str
```

Static constructor alias for `from_bytes[T](b, shape)`.

[Source: `std/ndarray.xo:202`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L202)

#### NdArray.from_region {#NdArray.from_region}

```xo
pub fn (static: NdArray[T]) from_region(r: region.Region, byte_offset: Int, shape: List[Int]) -> NdArray[T] ! Str
```

Static constructor alias for `from_region[T](r, byte_offset, shape)`.

[Source: `std/ndarray.xo:251`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L251)

#### NdArray.from_mmap {#NdArray.from_mmap}

```xo
pub fn (static: NdArray[T]) from_mmap(m: mmap.Mmap, byte_offset: Int, shape: List[Int]) -> NdArray[T] ! Str
```

Static constructor alias for `from_mmap[T](m, byte_offset, shape)`.

[Source: `std/ndarray.xo:263`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L263)

#### NdArray.ndim {#NdArray.ndim}

```xo
pub fn (a: NdArray[T]) ndim() -> Int
```

Number of dimensions (rank).

[Source: `std/ndarray.xo:330`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L330)

#### NdArray.shape {#NdArray.shape}

```xo
pub fn (a: NdArray[T]) shape() -> List[Int]
```

Copy of the shape dimensions list.

[Source: `std/ndarray.xo:333`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L333)

#### NdArray.dim {#NdArray.dim}

```xo
pub fn (a: NdArray[T]) dim(axis: Int) -> Int
```

Size of dimension `axis` (supports negative indexing).

[Source: `std/ndarray.xo:336`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L336)

#### NdArray.strides {#NdArray.strides}

```xo
pub fn (a: NdArray[T]) strides() -> List[Int]
```

Copy of the element strides list.

[Source: `std/ndarray.xo:341`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L341)

#### NdArray.offset {#NdArray.offset}

```xo
pub fn (a: NdArray[T]) offset() -> Int
```

Element offset into the underlying `View[T]`.

[Source: `std/ndarray.xo:344`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L344)

#### NdArray.numel {#NdArray.numel}

```xo
pub fn (a: NdArray[T]) numel() -> Int
```

Total number of elements (`product(shape)`, 1 for 0-D scalars).

[Source: `std/ndarray.xo:347`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L347)

#### NdArray.is_empty {#NdArray.is_empty}

```xo
pub fn (a: NdArray[T]) is_empty() -> Bool
```

Whether `numel() == 0`.

[Source: `std/ndarray.xo:356`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L356)

#### NdArray.is_contiguous {#NdArray.is_contiguous}

```xo
pub fn (a: NdArray[T]) is_contiguous() -> Bool
```

Whether elements are stored in dense row-major order.

[Source: `std/ndarray.xo:359`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L359)

#### NdArray.dyn {#NdArray.dyn}

```xo
pub fn (a: NdArray[T]) dyn() -> NdArray[T]
```

Dynamic shape escape hatch: returns `a` unchanged at runtime while erasing
static compile-time shape constraints in the checker.

[Source: `std/ndarray.xo:365`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L365)

#### NdArray.checked_flat_offset {#NdArray.checked_flat_offset}

```xo
fn (a: NdArray[T]) checked_flat_offset(idx: List[Int]) -> Int
```

[Source: `std/ndarray.xo:370`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L370)

#### NdArray.at {#NdArray.at}

```xo
pub fn (a: NdArray[T]) at(idx: List[Int]) -> T
```

Element at N-dimensional coordinate `idx`. Faults on rank or bounds mismatch.

[Source: `std/ndarray.xo:388`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L388)

#### NdArray.get {#NdArray.get}

```xo
pub fn (a: NdArray[T]) get(idx: List[Int]) -> T?
```

Element at N-dimensional coordinate `idx`, or `None` if rank/bounds mismatch.

[Source: `std/ndarray.xo:393`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L393)

#### NdArray.at1 {#NdArray.at1}

```xo
pub fn (a: NdArray[T]) at1(i: Int) -> T
```

Fast 1D element read.

[Source: `std/ndarray.xo:411`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L411)

#### NdArray.at2 {#NdArray.at2}

```xo
pub fn (a: NdArray[T]) at2(i: Int, j: Int) -> T
```

Fast 2D element read.

[Source: `std/ndarray.xo:422`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L422)

#### NdArray.at3 {#NdArray.at3}

```xo
pub fn (a: NdArray[T]) at3(i: Int, j: Int, k: Int) -> T
```

Fast 3D element read.

[Source: `std/ndarray.xo:433`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L433)

#### NdArray.flat_at {#NdArray.flat_at}

```xo
pub fn (a: NdArray[T]) flat_at(flat: Int) -> T
```

Reads element `flat` in logical row-major traversal order.

[Source: `std/ndarray.xo:444`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L444)

#### NdArray.index_axis {#NdArray.index_axis}

```xo
pub fn (a: NdArray[T]) index_axis(axis: Int, idx: Int) -> NdArray[T]
```

Returns a zero-copy row-major sub-view with axis `axis` fixed at `idx` (rank - 1).

[Source: `std/ndarray.xo:459`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L459)

#### NdArray.row {#NdArray.row}

```xo
pub fn (a: NdArray[T]) row(i: Int) -> NdArray[T]
```

Zero-copy slice along axis 0 at index `i` (`a.index_axis(0, i)`).

[Source: `std/ndarray.xo:478`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L478)

#### NdArray.slice_axis {#NdArray.slice_axis}

```xo
pub fn (a: NdArray[T]) slice_axis(axis: Int, lo: Int, hi: Int) -> NdArray[T]
```

Zero-copy slice `[lo..hi)` along `axis`.

[Source: `std/ndarray.xo:483`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L483)

#### NdArray.slice {#NdArray.slice}

```xo
pub fn (a: NdArray[T]) slice(ranges: List[(Int, Int)]) -> NdArray[T]
```

Zero-copy multi-axis slice `[(lo, hi), ...]`.

[Source: `std/ndarray.xo:496`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L496)

#### NdArray.swap_axes {#NdArray.swap_axes}

```xo
pub fn (a: NdArray[T]) swap_axes(ax0: Int, ax1: Int) -> NdArray[T]
```

Zero-copy swap of axes `ax0` and `ax1`.

[Source: `std/ndarray.xo:516`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L516)

#### NdArray.transpose {#NdArray.transpose}

```xo
pub fn (a: NdArray[T]) transpose() -> NdArray[T]
```

Zero-copy matrix transpose (swaps the last two axes; 1D/0D returned unchanged).

[Source: `std/ndarray.xo:530`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L530)

#### NdArray.permute {#NdArray.permute}

```xo
pub fn (a: NdArray[T]) permute(axes: List[Int]) -> NdArray[T]
```

Zero-copy arbitrary axis permutation (e.g. `[0, 2, 1]` for `[M, R, I]` -> `[M, I, R]`).

[Source: `std/ndarray.xo:539`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L539)

#### NdArray.squeeze {#NdArray.squeeze}

```xo
pub fn (a: NdArray[T]) squeeze(axis: Int) -> NdArray[T]
```

Zero-copy removal of a size-1 axis.

[Source: `std/ndarray.xo:563`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L563)

#### NdArray.unsqueeze {#NdArray.unsqueeze}

```xo
pub fn (a: NdArray[T]) unsqueeze(axis: Int) -> NdArray[T]
```

Zero-copy insertion of a size-1 axis at `axis` (in `[0, ndim]`).

[Source: `std/ndarray.xo:581`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L581)

#### NdArray.broadcast_to {#NdArray.broadcast_to}

```xo
pub fn (a: NdArray[T]) broadcast_to(target_shape: List[Int]) -> NdArray[T] ! Str
```

Zero-copy NumPy-style broadcast to `target_shape` (stride 0 for broadcast axes).

[Source: `std/ndarray.xo:604`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L604)

#### NdArray.reshape_view {#NdArray.reshape_view}

```xo
pub fn (a: NdArray[T]) reshape_view(spec: List[Int]) -> NdArray[T] ! Str
```

Zero-copy reshape (requires row-major contiguous layout; fails otherwise).

[Source: `std/ndarray.xo:659`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L659)

#### NdArray.reshape {#NdArray.reshape}

```xo
pub fn (a: NdArray[T]) reshape(spec: List[Int]) -> NdArray[T] ! Str
```

Reshape supporting one `-1`/`DYN` dimension; zero-copy when contiguous, else copies once.

[Source: `std/ndarray.xo:668`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L668)

#### NdArray.contiguous {#NdArray.contiguous}

```xo
pub fn (a: NdArray[T]) contiguous() -> NdArray[T]
```

Returns a dense, row-major contiguous array starting at `offset() == 0` with
exact backing length (`self` without copying if already in that form).

[Source: `std/ndarray.xo:679`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L679)

#### NdArray.into_unique_buf {#NdArray.into_unique_buf}

```xo
fn (var a: NdArray[T]) into_unique_buf() -> NumBuf[T]
```

[Source: `std/ndarray.xo:732`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L732)

#### NdArray.set {#NdArray.set}

```xo
pub fn (var a: NdArray[T]) set(idx: List[Int], val: T)
```

Mutates element at `idx` with copy-on-write semantics.

[Source: `std/ndarray.xo:747`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L747)

#### NdArray.set1 {#NdArray.set1}

```xo
pub fn (var a: NdArray[T]) set1(i: Int, val: T)
```

Mutates 1D element `i` with CoW semantics.

[Source: `std/ndarray.xo:764`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L764)

#### NdArray.set2 {#NdArray.set2}

```xo
pub fn (var a: NdArray[T]) set2(i: Int, j: Int, val: T)
```

Mutates 2D element `(i, j)` with CoW semantics.

[Source: `std/ndarray.xo:777`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L777)

#### NdArray.set3 {#NdArray.set3}

```xo
pub fn (var a: NdArray[T]) set3(i: Int, j: Int, k: Int, val: T)
```

Mutates 3D element `(i, j, k)` with CoW semantics.

[Source: `std/ndarray.xo:790`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L790)

#### NdArray.fill {#NdArray.fill}

```xo
pub fn (var a: NdArray[T]) fill(val: T)
```

Fills all elements with `val` using CoW semantics.

[Source: `std/ndarray.xo:803`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L803)

#### NdArray.copy_from {#NdArray.copy_from}

```xo
pub fn (var a: NdArray[T]) copy_from(src: NdArray[T]) ! Str
```

Copies elements from `src` (broadcasting `src` if broadcastable) into `a` via CoW.

[Source: `std/ndarray.xo:813`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L813)

#### NdArray.as_view {#NdArray.as_view}

```xo
pub fn (a: NdArray[T]) as_view() -> View[T]
```

Exports a contiguous `View[T]` (zero-copy when already dense and aligned).

[Source: `std/ndarray.xo:828`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L828)

#### NdArray.as_bytes {#NdArray.as_bytes}

```xo
pub fn (a: NdArray[T]) as_bytes() -> Bytes
```

Exports contiguous packed little-endian `Bytes` for GPU buffer upload
(`mg.xg_buffer(a.as_bytes())` or `vk.xv_buffer(a.as_bytes())`).

[Source: `std/ndarray.xo:834`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L834)

#### NdArray.to_list {#NdArray.to_list}

```xo
pub fn (a: NdArray[T]) to_list() -> List[T]
```

Exports logical elements in row-major order as a `List[T]`.

[Source: `std/ndarray.xo:839`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L839)

#### NdArray.to_f16 {#NdArray.to_f16}

```xo
pub fn (a: NdArray[Float32]) to_f16() -> NdArray[Float16]
```

Narrows a `Float32` tensor to `Float16` (decision 0755 exact round-to-nearest-even).

[Source: `std/ndarray.xo:866`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L866)

#### NdArray.to_bf16 {#NdArray.to_bf16}

```xo
pub fn (a: NdArray[Float32]) to_bf16() -> NdArray[BFloat16]
```

Narrows a `Float32` tensor to `BFloat16` (decision 0755 exact round-to-nearest-even).

[Source: `std/ndarray.xo:877`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L877)

#### NdArray.to_f64 {#NdArray.to_f64}

```xo
pub fn (a: NdArray[Float32]) to_f64() -> NdArray[Float]
```

Widens a `Float32` tensor to `Float` (`Float64`).

[Source: `std/ndarray.xo:888`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L888)

#### NdArray.to_f32 {#NdArray.to_f32}

```xo
pub fn (a: NdArray[Float]) to_f32() -> NdArray[Float32]
```

Narrows a `Float` tensor to `Float32`.

[Source: `std/ndarray.xo:899`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L899)

#### NdArray.matmul {#NdArray.matmul}

```xo
pub fn (a: NdArray[Float32]) matmul(b: NdArray[Float32]) -> NdArray[Float32]
```

Method alias `a.matmul(b)` for `Float32`.

[Source: `std/ndarray.xo:1011`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1011)

#### NdArray.scale {#NdArray.scale}

```xo
pub fn (a: NdArray[Float32]) scale(s: Float32) -> NdArray[Float32]
```

Scales all elements by scalar `s` (`Float32`).

[Source: `std/ndarray.xo:1053`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1053)

#### NdArray.add_ip {#NdArray.add_ip}

```xo
pub fn (var a: NdArray[Float32]) add_ip(b: NdArray[Float32])
```

In-place CoW `a += b` (same shape or broadcastable from `b` to `a`, `Float32`).

[Source: `std/ndarray.xo:1066`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1066)

#### NdArray.scale_ip {#NdArray.scale_ip}

```xo
pub fn (var a: NdArray[Float32]) scale_ip(s: Float32)
```

In-place CoW `a *= s` (`Float32`).

[Source: `std/ndarray.xo:1077`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1077)

#### NdArray.axpy_ip {#NdArray.axpy_ip}

```xo
pub fn (var a: NdArray[Float32]) axpy_ip(alpha: Float32, x: NdArray[Float32])
```

In-place CoW `a += alpha * x` (`Float32`, uses `NumBuf.axpy` SIMD fast path when contiguous).

[Source: `std/ndarray.xo:1087`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1087)

#### NdArray.sum {#NdArray.sum}

```xo
pub fn (a: NdArray[Float32]) sum() -> Float
```

Sum of all elements (`Float32`, accumulated in `Float`).

[Source: `std/ndarray.xo:1098`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1098)

#### NdArray.sum_axis {#NdArray.sum_axis}

```xo
pub fn (a: NdArray[Float32]) sum_axis(axis: Int, keep_dims: Bool = false) -> NdArray[Float32]
```

Sum along any `axis`, keeping a size-1 dim when `keep_dims` is true.

[Source: `std/ndarray.xo:1163`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1163)

#### NdArray.mean_axis {#NdArray.mean_axis}

```xo
pub fn (a: NdArray[Float32]) mean_axis(axis: Int, keep_dims: Bool = false) -> NdArray[Float32]
```

Arithmetic mean along any `axis`, keeping a size-1 dim when `keep_dims` is true.

[Source: `std/ndarray.xo:1168`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1168)

#### NdArray.max_axis {#NdArray.max_axis}

```xo
pub fn (a: NdArray[Float32]) max_axis(axis: Int, keep_dims: Bool = false) -> NdArray[Float32]
```

Maximum value along any `axis`, keeping a size-1 dim when `keep_dims` is true.

[Source: `std/ndarray.xo:1173`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1173)

#### NdArray.sum_last {#NdArray.sum_last}

```xo
pub fn (a: NdArray[Float32]) sum_last(keep_dims: Bool = false) -> NdArray[Float32]
```

Sum along the last axis, keeping rank if `keep_dims` or dropping it otherwise.

[Source: `std/ndarray.xo:1178`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1178)

### QTensor {#QTensor}

```xo
pub struct QTensor {
  pub w: NdArray[UInt32]
  pub scales: NdArray[UInt16]
  pub biases: NdArray[UInt16]
  pub bits: Int
  pub group_size: Int
  pub logical_shape: List[Int]
}
```

Quantized affine weight descriptor (Q4/Q5/Q8 packed words + group scales
and biases, matching MLX / Safetensors layouts).

[Source: `std/ndarray.xo:29`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L29)

## Functions

### nd_fault {#nd_fault}

```xo
fn nd_fault(msg: Str) -> Never
```

[Source: `std/ndarray.xo:38`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L38)

### validate_shape_and_numel {#validate_shape_and_numel}

```xo
fn validate_shape_and_numel(shape: List[Int]) -> Int ! Str
```

[Source: `std/ndarray.xo:42`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L42)

### row_major_strides {#row_major_strides}

```xo
fn row_major_strides(shape: List[Int]) -> List[Int]
```

[Source: `std/ndarray.xo:53`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L53)

### check_same_nonneg {#check_same_nonneg}

```xo
fn check_same_nonneg(shape: List[Int]) -> Int
```

[Source: `std/ndarray.xo:72`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L72)

### norm_axis {#norm_axis}

```xo
fn norm_axis(axis: Int, ndim: Int) -> Int
```

[Source: `std/ndarray.xo:79`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L79)

### is_row_major_contiguous {#is_row_major_contiguous}

```xo
fn is_row_major_contiguous(dims: List[Int], str: List[Int]) -> Bool
```

[Source: `std/ndarray.xo:87`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L87)

### flat_to_coords {#flat_to_coords}

```xo
fn flat_to_coords(flat: Int, shape: List[Int]) -> List[Int]
```

[Source: `std/ndarray.xo:105`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L105)

### coords_offset {#coords_offset}

```xo
fn coords_offset(off: Int, str: List[Int], coords: List[Int]) -> Int
```

[Source: `std/ndarray.xo:124`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L124)

### zeros {#zeros}

```xo
pub fn zeros[T: Packed](shape: List[Int]) -> NdArray[T]
```

Creates a contiguous zero-initialized `NdArray[T]` of the given shape.

[Source: `std/ndarray.xo:136`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L136)

### full {#full}

```xo
pub fn full[T: Packed](shape: List[Int], val: T) -> NdArray[T]
```

Creates a contiguous `NdArray[T]` filled with `val`.

[Source: `std/ndarray.xo:148`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L148)

### from_list {#from_list}

```xo
pub fn from_list[T: Packed](xs: List[T], shape: List[Int]) -> NdArray[T] ! Str
```

Creates a contiguous `NdArray[T]` from a flat `List[T]` and `shape`.

[Source: `std/ndarray.xo:163`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L163)

### from_view {#from_view}

```xo
pub fn from_view[T: Packed](v: View[T], shape: List[Int]) -> NdArray[T] ! Str
```

Zero-copy view over an existing `View[T]`.

[Source: `std/ndarray.xo:178`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L178)

### from_bytes {#from_bytes}

```xo
pub fn from_bytes[T: Packed](b: Bytes, shape: List[Int]) -> NdArray[T] ! Str
```

Zero-copy view over packed little-endian `Bytes`.

[Source: `std/ndarray.xo:192`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L192)

### from_strided {#from_strided}

```xo
pub fn from_strided[T: Packed](v: View[T], offset: Int, shape: List[Int], strides: List[Int]) -> NdArray[T] ! Str
```

Zero-copy view from explicit offset and strides (validates bounds of every corner).

[Source: `std/ndarray.xo:207`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L207)

### from_region {#from_region}

```xo
pub fn from_region[T: Packed](r: region.Region, byte_offset: Int, shape: List[Int]) -> NdArray[T] ! Str
```

Zero-copy view over a `std/region.Region` byte range (shares mapped pages when in one chunk).

[Source: `std/ndarray.xo:240`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L240)

### from_mmap {#from_mmap}

```xo
pub fn from_mmap[T: Packed](m: mmap.Mmap, byte_offset: Int, shape: List[Int]) -> NdArray[T] ! Str
```

Zero-copy shaped view over an effect-tracked `std/mmap.Mmap` byte range.

[Source: `std/ndarray.xo:256`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L256)

### ones_f32 {#ones_f32}

```xo
pub fn ones_f32(shape: List[Int]) -> NdArray[Float32]
```

Creates a Float32 array filled with 1.0.

[Source: `std/ndarray.xo:268`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L268)

### ones_f64 {#ones_f64}

```xo
pub fn ones_f64(shape: List[Int]) -> NdArray[Float]
```

Creates a Float array filled with 1.0.

[Source: `std/ndarray.xo:273`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L273)

### eye_f32 {#eye_f32}

```xo
pub fn eye_f32(n: Int) -> NdArray[Float32]
```

Creates a Float32 identity matrix `[n, n]`.

[Source: `std/ndarray.xo:278`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L278)

### eye_f64 {#eye_f64}

```xo
pub fn eye_f64(n: Int) -> NdArray[Float]
```

Creates a Float identity matrix `[n, n]`.

[Source: `std/ndarray.xo:290`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L290)

### randn_f32 {#randn_f32}

```xo
pub fn randn_f32(shape: List[Int], std: Float, seed: Int) -> NdArray[Float32]
```

Deterministic Box-Muller normal initialization in `Float32`.

[Source: `std/ndarray.xo:302`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L302)

### resolve_reshape_target {#resolve_reshape_target}

```xo
fn resolve_reshape_target(numel: Int, spec: List[Int]) -> List[Int] ! Str
```

[Source: `std/ndarray.xo:631`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L631)

### f16_to_f32 {#f16_to_f32}

```xo
pub fn f16_to_f32(a: NdArray[Float16]) -> NdArray[Float32]
```

Widens a `Float16` tensor to `Float32` (preserving shape).

[Source: `std/ndarray.xo:844`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L844)

### bf16_to_f32 {#bf16_to_f32}

```xo
pub fn bf16_to_f32(a: NdArray[BFloat16]) -> NdArray[Float32]
```

Widens a `BFloat16` tensor to `Float32` (preserving shape).

[Source: `std/ndarray.xo:855`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L855)

### new_qtensor {#new_qtensor}

```xo
pub fn new_qtensor(
  w: NdArray[UInt32],
  scales: NdArray[UInt16],
  biases: NdArray[UInt16],
  bits: Int,
  group_size: Int,
) -> QTensor ! Str
```

Validates and constructs an affine quantized tensor descriptor (`bits` in 4, 5, 8).

[Source: `std/ndarray.xo:910`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L910)

### broadcast_pair_shape {#broadcast_pair_shape}

```xo
fn broadcast_pair_shape(a: List[Int], b: List[Int]) -> List[Int]
```

[Source: `std/ndarray.xo:951`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L951)

### matmul {#matmul}

```xo
pub fn matmul(a: NdArray[Float32], b: NdArray[Float32]) -> NdArray[Float32]
```

2D matrix multiplication `a @ b` over `Float32` views (supports transposed/strided views without copying).

@shape a: [M, K]
@shape b: [K, N]
@shape return: [M, N]

[Source: `std/ndarray.xo:979`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L979)

### elem_binop_f32 {#elem_binop_f32}

```xo
fn elem_binop_f32(a: NdArray[Float32], b: NdArray[Float32], op: Int) -> NdArray[Float32]
```

[Source: `std/ndarray.xo:1015`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1015)

### add {#add}

```xo
pub fn add(a: NdArray[Float32], b: NdArray[Float32]) -> NdArray[Float32]
```

Elementwise addition `a + b` with NumPy broadcasting (`Float32`).

[Source: `std/ndarray.xo:1038`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1038)

### sub {#sub}

```xo
pub fn sub(a: NdArray[Float32], b: NdArray[Float32]) -> NdArray[Float32]
```

Elementwise subtraction `a - b` with NumPy broadcasting (`Float32`).

[Source: `std/ndarray.xo:1043`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1043)

### mul {#mul}

```xo
pub fn mul(a: NdArray[Float32], b: NdArray[Float32]) -> NdArray[Float32]
```

Elementwise multiplication `a * b` with NumPy broadcasting (`Float32`).

[Source: `std/ndarray.xo:1048`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1048)

### axis_reduce_f32 {#axis_reduce_f32}

```xo
fn axis_reduce_f32(a: NdArray[Float32], axis: Int, keep_dims: Bool, mode: Int) -> NdArray[Float32]
```

[Source: `std/ndarray.xo:1107`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1107)

### silu {#silu}

```xo
pub fn silu(a: NdArray[Float32]) -> NdArray[Float32]
```

Elementwise SiLU activation `x * sigmoid(x) = x / (1 + exp(-x))` over `Float32` views.

@shape a: [...]
@shape return: [...]

[Source: `std/ndarray.xo:1189`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1189)

### softmax {#softmax}

```xo
pub fn softmax(a: NdArray[Float32], axis: Int = -1) -> NdArray[Float32]
```

Numerically stable softmax along `axis` (defaults to `-1`, the last axis).

@shape a: [...]
@shape return: [...]

[Source: `std/ndarray.xo:1205`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1205)

### rmsnorm {#rmsnorm}

```xo
pub fn rmsnorm(x: NdArray[Float32], w: NdArray[Float32], eps: Float32, plus_one: Bool) -> NdArray[Float32]
```

Pure-Xo RMSNorm forward over shaped tensor views:
`x: [T, D]` (or `[..., D]`), `w: [D]` -> `[T, D]` (`[..., D]`).
When `plus_one` is true (Gemma/Qwen4 style), computes `x * inv_rms * (1 + w)`.

@shape x: [..., D]
@shape w: [D]
@shape return: [..., D]

[Source: `std/ndarray.xo:1256`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1256)

### matmul_f64 {#matmul_f64}

```xo
pub fn matmul_f64(a: NdArray[Float], b: NdArray[Float]) -> NdArray[Float]
```

2D matrix multiplication `a @ b` for `Float` (`Float64`), supporting transposed/strided views.

@shape a: [M, K]
@shape b: [K, N]
@shape return: [M, N]

[Source: `std/ndarray.xo:1290`](https://github.com/xo-lang/xo/blob/main/std/ndarray.xo#L1290)
