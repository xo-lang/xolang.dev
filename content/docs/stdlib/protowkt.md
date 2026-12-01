---
title: "std/protowkt"
linkTitle: "protowkt"
description: "The well known types of protobuf's google/protobuf/*.proto as Xo values: Timestamp, Duration, Empty, FieldMask, Any and the nine wrappers derive Proto, and Struct, Value and ListValue, whose Value is a oneof enum that holds them recursively, keep codecs written by hand."
toc: true
module: "std/protowkt"
source: "https://github.com/xo-lang/xo/blob/main/std/protowkt.xo"
generated: "scripts/sync-content.py from `xo doc std/protowkt`; edit the doc comments in the Xo repo, not this file"
---
## Index

- type [`Timestamp`](#Timestamp)
  - method [`Timestamp.as_time`](#Timestamp.as_time)
  - method [`Timestamp.is_valid`](#Timestamp.is_valid)
  - method [`Timestamp.check_valid`](#Timestamp.check_valid)
- type [`Duration`](#Duration)
  - method [`Duration.as_nanos`](#Duration.as_nanos)
  - method [`Duration.is_valid`](#Duration.is_valid)
  - method [`Duration.check_valid`](#Duration.check_valid)
- type [`Empty`](#Empty)
- type [`FieldMask`](#FieldMask)
  - method [`FieldMask.normalize`](#FieldMask.normalize)
  - method [`FieldMask.append`](#FieldMask.append)
  - method [`FieldMask.is_valid`](#FieldMask.is_valid)
  - method [`FieldMask.append_paths`](#FieldMask.append_paths)
  - method [`FieldMask.is_valid_for`](#FieldMask.is_valid_for)
- type [`Any`](#Any)
  - method [`Any.unpack`](#Any.unpack)
  - method [`Any.message_is`](#Any.message_is)
  - method [`Any.message_name`](#Any.message_name)
- type [`DoubleValue`](#DoubleValue)
- type [`FloatValue`](#FloatValue)
- type [`Int64Value`](#Int64Value)
- type [`UInt64Value`](#UInt64Value)
- type [`Int32Value`](#Int32Value)
- type [`UInt32Value`](#UInt32Value)
- type [`BoolValue`](#BoolValue)
- type [`StringValue`](#StringValue)
- type [`BytesValue`](#BytesValue)
- type [`Value`](#Value)
  - method [`Value.to_json`](#Value.to_json)
- type [`Struct`](#Struct)
  - method [`Struct.to_json`](#Struct.to_json)
- type [`ListValue`](#ListValue)
  - method [`ListValue.to_json`](#ListValue.to_json)
- type [`WktErr`](#WktErr)
  - method [`WktErr.display`](#WktErr.display)
- fn [`encode_timestamp`](#encode_timestamp)
- fn [`decode_timestamp`](#decode_timestamp)
- fn [`encode_duration`](#encode_duration)
- fn [`decode_duration`](#decode_duration)
- fn [`encode_empty`](#encode_empty)
- fn [`decode_empty`](#decode_empty)
- fn [`encode_field_mask`](#encode_field_mask)
- fn [`decode_field_mask`](#decode_field_mask)
- fn [`encode_any`](#encode_any)
- fn [`decode_any`](#decode_any)
- fn [`encode_double_value`](#encode_double_value)
- fn [`decode_double_value`](#decode_double_value)
- fn [`encode_float_value`](#encode_float_value)
- fn [`decode_float_value`](#decode_float_value)
- fn [`encode_int64_value`](#encode_int64_value)
- fn [`decode_int64_value`](#decode_int64_value)
- fn [`encode_uint64_value`](#encode_uint64_value)
- fn [`decode_uint64_value`](#decode_uint64_value)
- fn [`encode_int32_value`](#encode_int32_value)
- fn [`decode_int32_value`](#decode_int32_value)
- fn [`encode_uint32_value`](#encode_uint32_value)
- fn [`decode_uint32_value`](#decode_uint32_value)
- fn [`encode_bool_value`](#encode_bool_value)
- fn [`decode_bool_value`](#decode_bool_value)
- fn [`encode_string_value`](#encode_string_value)
- fn [`decode_string_value`](#decode_string_value)
- fn [`encode_bytes_value`](#encode_bytes_value)
- fn [`decode_bytes_value`](#decode_bytes_value)
- fn [`encode_value`](#encode_value)
- fn [`decode_value`](#decode_value)
- fn [`encode_struct`](#encode_struct)
- fn [`decode_struct`](#decode_struct)
- fn [`encode_list_value`](#encode_list_value)
- fn [`decode_list_value`](#decode_list_value)
- fn [`proto_mergedepth__Value`](#proto_mergedepth__Value)
- fn [`proto_mergedepth__Struct`](#proto_mergedepth__Struct)
- fn [`proto_mergedepth__ListValue`](#proto_mergedepth__ListValue)
- fn [`proto_zero__Value`](#proto_zero__Value)
- fn [`proto_sizes__Value`](#proto_sizes__Value)
- fn [`proto_size__Value`](#proto_size__Value)
- fn [`proto_csize__Value`](#proto_csize__Value)
- fn [`proto_write__Value`](#proto_write__Value)
- fn [`proto_cwrite__Value`](#proto_cwrite__Value)
- fn [`proto_kwrite__Value`](#proto_kwrite__Value)
- fn [`proto_marshal__Value`](#proto_marshal__Value)
- fn [`proto_unmarshal__Value`](#proto_unmarshal__Value)
- fn [`proto_unmarshal_with__Value`](#proto_unmarshal_with__Value)
- fn [`proto_merge__Value`](#proto_merge__Value)
- fn [`proto_merge_from__Value`](#proto_merge_from__Value)
- fn [`proto_desc__Value`](#proto_desc__Value)
- fn [`proto_descriptor__Value`](#proto_descriptor__Value)
- fn [`proto_message_name__Value`](#proto_message_name__Value)
- fn [`proto_zero__Struct`](#proto_zero__Struct)
- fn [`proto_sizes__Struct`](#proto_sizes__Struct)
- fn [`proto_size__Struct`](#proto_size__Struct)
- fn [`proto_csize__Struct`](#proto_csize__Struct)
- fn [`proto_write__Struct`](#proto_write__Struct)
- fn [`proto_cwrite__Struct`](#proto_cwrite__Struct)
- fn [`proto_kwrite__Struct`](#proto_kwrite__Struct)
- fn [`proto_marshal__Struct`](#proto_marshal__Struct)
- fn [`proto_unmarshal__Struct`](#proto_unmarshal__Struct)
- fn [`proto_unmarshal_with__Struct`](#proto_unmarshal_with__Struct)
- fn [`proto_merge__Struct`](#proto_merge__Struct)
- fn [`proto_merge_from__Struct`](#proto_merge_from__Struct)
- fn [`proto_desc__Struct`](#proto_desc__Struct)
- fn [`proto_descriptor__Struct`](#proto_descriptor__Struct)
- fn [`proto_message_name__Struct`](#proto_message_name__Struct)
- fn [`proto_zero__ListValue`](#proto_zero__ListValue)
- fn [`proto_sizes__ListValue`](#proto_sizes__ListValue)
- fn [`proto_size__ListValue`](#proto_size__ListValue)
- fn [`proto_csize__ListValue`](#proto_csize__ListValue)
- fn [`proto_write__ListValue`](#proto_write__ListValue)
- fn [`proto_cwrite__ListValue`](#proto_cwrite__ListValue)
- fn [`proto_kwrite__ListValue`](#proto_kwrite__ListValue)
- fn [`proto_marshal__ListValue`](#proto_marshal__ListValue)
- fn [`proto_unmarshal__ListValue`](#proto_unmarshal__ListValue)
- fn [`proto_unmarshal_with__ListValue`](#proto_unmarshal_with__ListValue)
- fn [`proto_merge__ListValue`](#proto_merge__ListValue)
- fn [`proto_merge_from__ListValue`](#proto_merge_from__ListValue)
- fn [`proto_desc__ListValue`](#proto_desc__ListValue)
- fn [`proto_descriptor__ListValue`](#proto_descriptor__ListValue)
- fn [`proto_message_name__ListValue`](#proto_message_name__ListValue)
- fn [`wkt_fd`](#wkt_fd)
- fn [`wfix64`](#wfix64)
- fn [`secs_nanos_text`](#secs_nanos_text)
- fn [`timestamp_of`](#timestamp_of)
- fn [`duration_from_nanos`](#duration_from_nanos)
- fn [`pack_any`](#pack_any)
- fn [`valid_full_name`](#valid_full_name)
- fn [`ident_start`](#ident_start)
- fn [`union_masks`](#union_masks)
- fn [`intersect_masks`](#intersect_masks)
- fn [`normalize_paths`](#normalize_paths)
- fn [`has_path_prefix`](#has_path_prefix)
- fn [`less_path`](#less_path)
- fn [`value_from_json`](#value_from_json)
- fn [`struct_from_json`](#struct_from_json)
- fn [`list_from_json`](#list_from_json)
- fn [`new_mask`](#new_mask)
- fn [`new_field_mask`](#new_field_mask)
- fn [`desc_valid_paths`](#desc_valid_paths)
- fn [`mask_messages`](#mask_messages)
- fn [`add_mask_message`](#add_mask_message)
- fn [`valid_paths`](#valid_paths)
- fn [`mask_field`](#mask_field)
- fn [`group_name`](#group_name)
- fn [`proto_zero__Timestamp`](#proto_zero__Timestamp)
- fn [`proto_sizes__Timestamp`](#proto_sizes__Timestamp)
- fn [`proto_size__Timestamp`](#proto_size__Timestamp)
- fn [`proto_csize__Timestamp`](#proto_csize__Timestamp)
- fn [`proto_write__Timestamp`](#proto_write__Timestamp)
- fn [`proto_cwrite__Timestamp`](#proto_cwrite__Timestamp)
- fn [`proto_kwrite__Timestamp`](#proto_kwrite__Timestamp)
- fn [`proto_marshal__Timestamp`](#proto_marshal__Timestamp)
- fn [`proto_unmarshal__Timestamp`](#proto_unmarshal__Timestamp)
- fn [`proto_desc__Timestamp`](#proto_desc__Timestamp)
- fn [`proto_descriptor__Timestamp`](#proto_descriptor__Timestamp)
- fn [`proto_message_name__Timestamp`](#proto_message_name__Timestamp)
- fn [`proto_unmarshal_with__Timestamp`](#proto_unmarshal_with__Timestamp)
- fn [`proto_merge_from__Timestamp`](#proto_merge_from__Timestamp)
- fn [`proto_merge__Timestamp`](#proto_merge__Timestamp)
- fn [`proto_mergedepth__Timestamp`](#proto_mergedepth__Timestamp)
- fn [`proto_zero__Duration`](#proto_zero__Duration)
- fn [`proto_sizes__Duration`](#proto_sizes__Duration)
- fn [`proto_size__Duration`](#proto_size__Duration)
- fn [`proto_csize__Duration`](#proto_csize__Duration)
- fn [`proto_write__Duration`](#proto_write__Duration)
- fn [`proto_cwrite__Duration`](#proto_cwrite__Duration)
- fn [`proto_kwrite__Duration`](#proto_kwrite__Duration)
- fn [`proto_marshal__Duration`](#proto_marshal__Duration)
- fn [`proto_unmarshal__Duration`](#proto_unmarshal__Duration)
- fn [`proto_desc__Duration`](#proto_desc__Duration)
- fn [`proto_descriptor__Duration`](#proto_descriptor__Duration)
- fn [`proto_message_name__Duration`](#proto_message_name__Duration)
- fn [`proto_unmarshal_with__Duration`](#proto_unmarshal_with__Duration)
- fn [`proto_merge_from__Duration`](#proto_merge_from__Duration)
- fn [`proto_merge__Duration`](#proto_merge__Duration)
- fn [`proto_mergedepth__Duration`](#proto_mergedepth__Duration)
- fn [`proto_zero__Empty`](#proto_zero__Empty)
- fn [`proto_sizes__Empty`](#proto_sizes__Empty)
- fn [`proto_size__Empty`](#proto_size__Empty)
- fn [`proto_csize__Empty`](#proto_csize__Empty)
- fn [`proto_write__Empty`](#proto_write__Empty)
- fn [`proto_cwrite__Empty`](#proto_cwrite__Empty)
- fn [`proto_kwrite__Empty`](#proto_kwrite__Empty)
- fn [`proto_marshal__Empty`](#proto_marshal__Empty)
- fn [`proto_unmarshal__Empty`](#proto_unmarshal__Empty)
- fn [`proto_desc__Empty`](#proto_desc__Empty)
- fn [`proto_descriptor__Empty`](#proto_descriptor__Empty)
- fn [`proto_message_name__Empty`](#proto_message_name__Empty)
- fn [`proto_unmarshal_with__Empty`](#proto_unmarshal_with__Empty)
- fn [`proto_merge_from__Empty`](#proto_merge_from__Empty)
- fn [`proto_merge__Empty`](#proto_merge__Empty)
- fn [`proto_mergedepth__Empty`](#proto_mergedepth__Empty)
- fn [`proto_zero__FieldMask`](#proto_zero__FieldMask)
- fn [`proto_sizes__FieldMask`](#proto_sizes__FieldMask)
- fn [`proto_size__FieldMask`](#proto_size__FieldMask)
- fn [`proto_csize__FieldMask`](#proto_csize__FieldMask)
- fn [`proto_write__FieldMask`](#proto_write__FieldMask)
- fn [`proto_cwrite__FieldMask`](#proto_cwrite__FieldMask)
- fn [`proto_kwrite__FieldMask`](#proto_kwrite__FieldMask)
- fn [`proto_marshal__FieldMask`](#proto_marshal__FieldMask)
- fn [`proto_unmarshal__FieldMask`](#proto_unmarshal__FieldMask)
- fn [`proto_desc__FieldMask`](#proto_desc__FieldMask)
- fn [`proto_descriptor__FieldMask`](#proto_descriptor__FieldMask)
- fn [`proto_message_name__FieldMask`](#proto_message_name__FieldMask)
- fn [`proto_unmarshal_with__FieldMask`](#proto_unmarshal_with__FieldMask)
- fn [`proto_merge_from__FieldMask`](#proto_merge_from__FieldMask)
- fn [`proto_merge__FieldMask`](#proto_merge__FieldMask)
- fn [`proto_mergedepth__FieldMask`](#proto_mergedepth__FieldMask)
- fn [`proto_zero__Any`](#proto_zero__Any)
- fn [`proto_sizes__Any`](#proto_sizes__Any)
- fn [`proto_size__Any`](#proto_size__Any)
- fn [`proto_csize__Any`](#proto_csize__Any)
- fn [`proto_write__Any`](#proto_write__Any)
- fn [`proto_cwrite__Any`](#proto_cwrite__Any)
- fn [`proto_kwrite__Any`](#proto_kwrite__Any)
- fn [`proto_marshal__Any`](#proto_marshal__Any)
- fn [`proto_unmarshal__Any`](#proto_unmarshal__Any)
- fn [`proto_desc__Any`](#proto_desc__Any)
- fn [`proto_descriptor__Any`](#proto_descriptor__Any)
- fn [`proto_message_name__Any`](#proto_message_name__Any)
- fn [`proto_unmarshal_with__Any`](#proto_unmarshal_with__Any)
- fn [`proto_merge_from__Any`](#proto_merge_from__Any)
- fn [`proto_merge__Any`](#proto_merge__Any)
- fn [`proto_mergedepth__Any`](#proto_mergedepth__Any)
- fn [`proto_zero__DoubleValue`](#proto_zero__DoubleValue)
- fn [`proto_sizes__DoubleValue`](#proto_sizes__DoubleValue)
- fn [`proto_size__DoubleValue`](#proto_size__DoubleValue)
- fn [`proto_csize__DoubleValue`](#proto_csize__DoubleValue)
- fn [`proto_write__DoubleValue`](#proto_write__DoubleValue)
- fn [`proto_cwrite__DoubleValue`](#proto_cwrite__DoubleValue)
- fn [`proto_kwrite__DoubleValue`](#proto_kwrite__DoubleValue)
- fn [`proto_marshal__DoubleValue`](#proto_marshal__DoubleValue)
- fn [`proto_unmarshal__DoubleValue`](#proto_unmarshal__DoubleValue)
- fn [`proto_desc__DoubleValue`](#proto_desc__DoubleValue)
- fn [`proto_descriptor__DoubleValue`](#proto_descriptor__DoubleValue)
- fn [`proto_message_name__DoubleValue`](#proto_message_name__DoubleValue)
- fn [`proto_unmarshal_with__DoubleValue`](#proto_unmarshal_with__DoubleValue)
- fn [`proto_merge_from__DoubleValue`](#proto_merge_from__DoubleValue)
- fn [`proto_merge__DoubleValue`](#proto_merge__DoubleValue)
- fn [`proto_mergedepth__DoubleValue`](#proto_mergedepth__DoubleValue)
- fn [`proto_zero__FloatValue`](#proto_zero__FloatValue)
- fn [`proto_sizes__FloatValue`](#proto_sizes__FloatValue)
- fn [`proto_size__FloatValue`](#proto_size__FloatValue)
- fn [`proto_csize__FloatValue`](#proto_csize__FloatValue)
- fn [`proto_write__FloatValue`](#proto_write__FloatValue)
- fn [`proto_cwrite__FloatValue`](#proto_cwrite__FloatValue)
- fn [`proto_kwrite__FloatValue`](#proto_kwrite__FloatValue)
- fn [`proto_marshal__FloatValue`](#proto_marshal__FloatValue)
- fn [`proto_unmarshal__FloatValue`](#proto_unmarshal__FloatValue)
- fn [`proto_desc__FloatValue`](#proto_desc__FloatValue)
- fn [`proto_descriptor__FloatValue`](#proto_descriptor__FloatValue)
- fn [`proto_message_name__FloatValue`](#proto_message_name__FloatValue)
- fn [`proto_unmarshal_with__FloatValue`](#proto_unmarshal_with__FloatValue)
- fn [`proto_merge_from__FloatValue`](#proto_merge_from__FloatValue)
- fn [`proto_merge__FloatValue`](#proto_merge__FloatValue)
- fn [`proto_mergedepth__FloatValue`](#proto_mergedepth__FloatValue)
- fn [`proto_zero__Int64Value`](#proto_zero__Int64Value)
- fn [`proto_sizes__Int64Value`](#proto_sizes__Int64Value)
- fn [`proto_size__Int64Value`](#proto_size__Int64Value)
- fn [`proto_csize__Int64Value`](#proto_csize__Int64Value)
- fn [`proto_write__Int64Value`](#proto_write__Int64Value)
- fn [`proto_cwrite__Int64Value`](#proto_cwrite__Int64Value)
- fn [`proto_kwrite__Int64Value`](#proto_kwrite__Int64Value)
- fn [`proto_marshal__Int64Value`](#proto_marshal__Int64Value)
- fn [`proto_unmarshal__Int64Value`](#proto_unmarshal__Int64Value)
- fn [`proto_desc__Int64Value`](#proto_desc__Int64Value)
- fn [`proto_descriptor__Int64Value`](#proto_descriptor__Int64Value)
- fn [`proto_message_name__Int64Value`](#proto_message_name__Int64Value)
- fn [`proto_unmarshal_with__Int64Value`](#proto_unmarshal_with__Int64Value)
- fn [`proto_merge_from__Int64Value`](#proto_merge_from__Int64Value)
- fn [`proto_merge__Int64Value`](#proto_merge__Int64Value)
- fn [`proto_mergedepth__Int64Value`](#proto_mergedepth__Int64Value)
- fn [`proto_zero__UInt64Value`](#proto_zero__UInt64Value)
- fn [`proto_sizes__UInt64Value`](#proto_sizes__UInt64Value)
- fn [`proto_size__UInt64Value`](#proto_size__UInt64Value)
- fn [`proto_csize__UInt64Value`](#proto_csize__UInt64Value)
- fn [`proto_write__UInt64Value`](#proto_write__UInt64Value)
- fn [`proto_cwrite__UInt64Value`](#proto_cwrite__UInt64Value)
- fn [`proto_kwrite__UInt64Value`](#proto_kwrite__UInt64Value)
- fn [`proto_marshal__UInt64Value`](#proto_marshal__UInt64Value)
- fn [`proto_unmarshal__UInt64Value`](#proto_unmarshal__UInt64Value)
- fn [`proto_desc__UInt64Value`](#proto_desc__UInt64Value)
- fn [`proto_descriptor__UInt64Value`](#proto_descriptor__UInt64Value)
- fn [`proto_message_name__UInt64Value`](#proto_message_name__UInt64Value)
- fn [`proto_unmarshal_with__UInt64Value`](#proto_unmarshal_with__UInt64Value)
- fn [`proto_merge_from__UInt64Value`](#proto_merge_from__UInt64Value)
- fn [`proto_merge__UInt64Value`](#proto_merge__UInt64Value)
- fn [`proto_mergedepth__UInt64Value`](#proto_mergedepth__UInt64Value)
- fn [`proto_zero__Int32Value`](#proto_zero__Int32Value)
- fn [`proto_sizes__Int32Value`](#proto_sizes__Int32Value)
- fn [`proto_size__Int32Value`](#proto_size__Int32Value)
- fn [`proto_csize__Int32Value`](#proto_csize__Int32Value)
- fn [`proto_write__Int32Value`](#proto_write__Int32Value)
- fn [`proto_cwrite__Int32Value`](#proto_cwrite__Int32Value)
- fn [`proto_kwrite__Int32Value`](#proto_kwrite__Int32Value)
- fn [`proto_marshal__Int32Value`](#proto_marshal__Int32Value)
- fn [`proto_unmarshal__Int32Value`](#proto_unmarshal__Int32Value)
- fn [`proto_desc__Int32Value`](#proto_desc__Int32Value)
- fn [`proto_descriptor__Int32Value`](#proto_descriptor__Int32Value)
- fn [`proto_message_name__Int32Value`](#proto_message_name__Int32Value)
- fn [`proto_unmarshal_with__Int32Value`](#proto_unmarshal_with__Int32Value)
- fn [`proto_merge_from__Int32Value`](#proto_merge_from__Int32Value)
- fn [`proto_merge__Int32Value`](#proto_merge__Int32Value)
- fn [`proto_mergedepth__Int32Value`](#proto_mergedepth__Int32Value)
- fn [`proto_zero__UInt32Value`](#proto_zero__UInt32Value)
- fn [`proto_sizes__UInt32Value`](#proto_sizes__UInt32Value)
- fn [`proto_size__UInt32Value`](#proto_size__UInt32Value)
- fn [`proto_csize__UInt32Value`](#proto_csize__UInt32Value)
- fn [`proto_write__UInt32Value`](#proto_write__UInt32Value)
- fn [`proto_cwrite__UInt32Value`](#proto_cwrite__UInt32Value)
- fn [`proto_kwrite__UInt32Value`](#proto_kwrite__UInt32Value)
- fn [`proto_marshal__UInt32Value`](#proto_marshal__UInt32Value)
- fn [`proto_unmarshal__UInt32Value`](#proto_unmarshal__UInt32Value)
- fn [`proto_desc__UInt32Value`](#proto_desc__UInt32Value)
- fn [`proto_descriptor__UInt32Value`](#proto_descriptor__UInt32Value)
- fn [`proto_message_name__UInt32Value`](#proto_message_name__UInt32Value)
- fn [`proto_unmarshal_with__UInt32Value`](#proto_unmarshal_with__UInt32Value)
- fn [`proto_merge_from__UInt32Value`](#proto_merge_from__UInt32Value)
- fn [`proto_merge__UInt32Value`](#proto_merge__UInt32Value)
- fn [`proto_mergedepth__UInt32Value`](#proto_mergedepth__UInt32Value)
- fn [`proto_zero__BoolValue`](#proto_zero__BoolValue)
- fn [`proto_sizes__BoolValue`](#proto_sizes__BoolValue)
- fn [`proto_size__BoolValue`](#proto_size__BoolValue)
- fn [`proto_csize__BoolValue`](#proto_csize__BoolValue)
- fn [`proto_write__BoolValue`](#proto_write__BoolValue)
- fn [`proto_cwrite__BoolValue`](#proto_cwrite__BoolValue)
- fn [`proto_kwrite__BoolValue`](#proto_kwrite__BoolValue)
- fn [`proto_marshal__BoolValue`](#proto_marshal__BoolValue)
- fn [`proto_unmarshal__BoolValue`](#proto_unmarshal__BoolValue)
- fn [`proto_desc__BoolValue`](#proto_desc__BoolValue)
- fn [`proto_descriptor__BoolValue`](#proto_descriptor__BoolValue)
- fn [`proto_message_name__BoolValue`](#proto_message_name__BoolValue)
- fn [`proto_unmarshal_with__BoolValue`](#proto_unmarshal_with__BoolValue)
- fn [`proto_merge_from__BoolValue`](#proto_merge_from__BoolValue)
- fn [`proto_merge__BoolValue`](#proto_merge__BoolValue)
- fn [`proto_mergedepth__BoolValue`](#proto_mergedepth__BoolValue)
- fn [`proto_zero__StringValue`](#proto_zero__StringValue)
- fn [`proto_sizes__StringValue`](#proto_sizes__StringValue)
- fn [`proto_size__StringValue`](#proto_size__StringValue)
- fn [`proto_csize__StringValue`](#proto_csize__StringValue)
- fn [`proto_write__StringValue`](#proto_write__StringValue)
- fn [`proto_cwrite__StringValue`](#proto_cwrite__StringValue)
- fn [`proto_kwrite__StringValue`](#proto_kwrite__StringValue)
- fn [`proto_marshal__StringValue`](#proto_marshal__StringValue)
- fn [`proto_unmarshal__StringValue`](#proto_unmarshal__StringValue)
- fn [`proto_desc__StringValue`](#proto_desc__StringValue)
- fn [`proto_descriptor__StringValue`](#proto_descriptor__StringValue)
- fn [`proto_message_name__StringValue`](#proto_message_name__StringValue)
- fn [`proto_unmarshal_with__StringValue`](#proto_unmarshal_with__StringValue)
- fn [`proto_merge_from__StringValue`](#proto_merge_from__StringValue)
- fn [`proto_merge__StringValue`](#proto_merge__StringValue)
- fn [`proto_mergedepth__StringValue`](#proto_mergedepth__StringValue)
- fn [`proto_zero__BytesValue`](#proto_zero__BytesValue)
- fn [`proto_sizes__BytesValue`](#proto_sizes__BytesValue)
- fn [`proto_size__BytesValue`](#proto_size__BytesValue)
- fn [`proto_csize__BytesValue`](#proto_csize__BytesValue)
- fn [`proto_write__BytesValue`](#proto_write__BytesValue)
- fn [`proto_cwrite__BytesValue`](#proto_cwrite__BytesValue)
- fn [`proto_kwrite__BytesValue`](#proto_kwrite__BytesValue)
- fn [`proto_marshal__BytesValue`](#proto_marshal__BytesValue)
- fn [`proto_unmarshal__BytesValue`](#proto_unmarshal__BytesValue)
- fn [`proto_desc__BytesValue`](#proto_desc__BytesValue)
- fn [`proto_descriptor__BytesValue`](#proto_descriptor__BytesValue)
- fn [`proto_message_name__BytesValue`](#proto_message_name__BytesValue)
- fn [`proto_unmarshal_with__BytesValue`](#proto_unmarshal_with__BytesValue)
- fn [`proto_merge_from__BytesValue`](#proto_merge_from__BytesValue)
- fn [`proto_merge__BytesValue`](#proto_merge__BytesValue)
- fn [`proto_mergedepth__BytesValue`](#proto_mergedepth__BytesValue)

## Types

### Timestamp {#Timestamp}

```xo
pub struct Timestamp {
  pub seconds proto "1": Int = 0
  pub nanos proto "2": Int32 = 0
} derive Eq, Proto
```

[Source: `std/protowkt.xo:20`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L20)

#### Timestamp.as_time {#Timestamp.as_time}

```xo
pub fn (ts: Timestamp) as_time() -> Time?
```

timestamppb's AsTime: the instant, None when it is outside Time's range
(1677 to 2262; Go's time.Time reaches further). Nanos outside 0..1e9
carry into the seconds, as time.Unix does.

[Source: `std/protowkt.xo:412`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L412)

#### Timestamp.is_valid {#Timestamp.is_valid}

```xo
pub fn (ts: Timestamp) is_valid() -> Bool
```

timestamppb's IsValid: CheckValid finds nothing wrong.

[Source: `std/protowkt.xo:434`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L434)

#### Timestamp.check_valid {#Timestamp.check_valid}

```xo
pub fn (ts: Timestamp) check_valid() -> () ! WktErr
```

timestamppb's CheckValid: seconds from 0001-01-01 to 9999-12-31 and
nanos in 0..1e9.

[Source: `std/protowkt.xo:438`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L438)

### Duration {#Duration}

```xo
pub struct Duration {
  pub seconds proto "1": Int = 0
  pub nanos proto "2": Int32 = 0
} derive Eq, Proto
```

[Source: `std/protowkt.xo:25`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L25)

#### Duration.as_nanos {#Duration.as_nanos}

```xo
pub fn (dp: Duration) as_nanos() -> Int
```

durationpb's AsDuration as nanoseconds (`Duration.from_nanos(dp.as_nanos())`
elsewhere), saturating at Int.min or Int.max when it does not fit (by the
seconds' sign).

[Source: `std/protowkt.xo:463`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L463)

#### Duration.is_valid {#Duration.is_valid}

```xo
pub fn (dp: Duration) is_valid() -> Bool
```

durationpb's IsValid: CheckValid finds nothing wrong.

[Source: `std/protowkt.xo:477`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L477)

#### Duration.check_valid {#Duration.check_valid}

```xo
pub fn (dp: Duration) check_valid() -> () ! WktErr
```

durationpb's CheckValid: at most 10000 years either way, nanos within a
second and with the seconds' sign.

[Source: `std/protowkt.xo:481`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L481)

### Empty {#Empty}

```xo
pub struct Empty {
  pub unknown proto "unknown": Bytes = b""
} derive Eq, Proto
```

[Source: `std/protowkt.xo:30`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L30)

### FieldMask {#FieldMask}

```xo
pub struct FieldMask {
  pub paths proto "1": List[Str] = []
} derive Eq, Proto
```

[Source: `std/protowkt.xo:35`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L35)

#### FieldMask.normalize {#FieldMask.normalize}

```xo
pub fn (fm: FieldMask) normalize() -> FieldMask
```

fieldmaskpb's Normalize: the paths sorted (a `.` before any other byte)
without duplicates and without a path under another one.

[Source: `std/protowkt.xo:563`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L563)

#### FieldMask.append {#FieldMask.append}

```xo
pub fn (var fm: FieldMask) append(files: List[protodesc.FileDesc], name: Str, paths: List[Str]) -> () ! WktErr
```

fieldmaskpb's Append: adds `paths` up to the first one that is not a
path of message `name` (as `new_mask`), which is the error.

[Source: `std/protowkt.xo:733`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L733)

#### FieldMask.is_valid {#FieldMask.is_valid}

```xo
pub fn (fm: FieldMask) is_valid(files: List[protodesc.FileDesc], name: Str) -> Bool
```

fieldmaskpb's IsValid: every path is a path of message `name` of `files`
(as `new_mask`).

[Source: `std/protowkt.xo:749`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L749)

#### FieldMask.append_paths {#FieldMask.append_paths}

```xo
pub fn (var fm: FieldMask) append_paths(md: protobuf.MessageDesc, paths: List[Str]) -> () ! WktErr
```

fieldmaskpb's Append for a derive Proto message's descriptor
(`protobuf.descriptor[T]()`): adds `paths` up to the first one that is
not a path of the message (as `new_field_mask`), which is the error.
(`append` takes a message of std/protodesc files.)

[Source: `std/protowkt.xo:767`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L767)

#### FieldMask.is_valid_for {#FieldMask.is_valid_for}

```xo
pub fn (fm: FieldMask) is_valid_for(md: protobuf.MessageDesc) -> Bool
```

fieldmaskpb's IsValid for a derive Proto message's descriptor
(`protobuf.descriptor[T]()`): every path is a path of the message (as
`new_field_mask`).

[Source: `std/protowkt.xo:783`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L783)

### Any {#Any}

```xo
pub struct Any {
  pub type_url proto "1": Str = ""
  pub value proto "2": Bytes = b""
} derive Eq, Proto
```

google.protobuf.Any: `type_url` names the packed message (`type.googleapis.com/pkg.Msg`), `value` is
its wire bytes.

[Source: `std/protowkt.xo:41`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L41)

#### Any.unpack {#Any.unpack}

```xo
pub fn (a: Any) unpack(full_name: Str) -> Bytes ! WktErr
```

anypb's UnmarshalTo, its type check: the packed wire bytes when the Any
holds full_name (message_is), for `protobuf.unmarshal[T]`; else Go's
`mismatched message type` error.

[Source: `std/protowkt.xo:508`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L508)

#### Any.message_is {#Any.message_is}

```xo
pub fn (a: Any) message_is(full_name: Str) -> Bool
```

anypb's MessageIs: the type URL is full_name or ends in `/` + full_name.

[Source: `std/protowkt.xo:516`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L516)

#### Any.message_name {#Any.message_name}

```xo
pub fn (a: Any) message_name() -> Str
```

anypb's MessageName: the type URL after its last `/`, "" when that is
not a valid full name (dot separated identifiers).

[Source: `std/protowkt.xo:526`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L526)

### DoubleValue {#DoubleValue}

```xo
pub struct DoubleValue { pub value proto "1": Float = 0.0 } derive Proto
```

[Source: `std/protowkt.xo:46`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L46)

### FloatValue {#FloatValue}

```xo
pub struct FloatValue { pub value proto "1": Float32 = 0.0 } derive Proto
```

[Source: `std/protowkt.xo:48`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L48)

### Int64Value {#Int64Value}

```xo
pub struct Int64Value { pub value proto "1": Int = 0 } derive Eq, Proto
```

[Source: `std/protowkt.xo:50`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L50)

### UInt64Value {#UInt64Value}

```xo
pub struct UInt64Value { pub value proto "1": UInt64 = 0 } derive Eq, Proto
```

[Source: `std/protowkt.xo:52`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L52)

### Int32Value {#Int32Value}

```xo
pub struct Int32Value { pub value proto "1": Int32 = 0 } derive Eq, Proto
```

[Source: `std/protowkt.xo:54`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L54)

### UInt32Value {#UInt32Value}

```xo
pub struct UInt32Value { pub value proto "1": UInt32 = 0 } derive Eq, Proto
```

[Source: `std/protowkt.xo:56`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L56)

### BoolValue {#BoolValue}

```xo
pub struct BoolValue { pub value proto "1": Bool = false } derive Eq, Proto
```

[Source: `std/protowkt.xo:58`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L58)

### StringValue {#StringValue}

```xo
pub struct StringValue { pub value proto "1": Str = "" } derive Eq, Proto
```

[Source: `std/protowkt.xo:60`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L60)

### BytesValue {#BytesValue}

```xo
pub struct BytesValue { pub value proto "1": Bytes = b"" } derive Eq, Proto
```

[Source: `std/protowkt.xo:62`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L62)

### Value {#Value}

```xo
pub enum Value {
  Unset
  Null
  Number(v: Float)
  Text(v: Str)
  Flag(v: Bool)
  Object(v: Struct)
  Array(v: ListValue)
}
```

google.protobuf.Value: the kind that is set, `Unset` when none is.

[Source: `std/protowkt.xo:65`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L65)

#### Value.to_json {#Value.to_json}

```xo
pub fn (v: Value) to_json() -> json.Value
```

structpb's AsInterface as a JSON value: a number is a Num (Go's float64),
NaN and the infinities the strings "NaN", "Infinity" and "-Infinity" (as
AsInterface gives them), an object's fields sorted by key, an unset
Value null (Go's nil).

[Source: `std/protowkt.xo:682`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L682)

### Struct {#Struct}

```xo
pub struct Struct {
  pub fields: Map[Str, Value] = {}
}
```

[Source: `std/protowkt.xo:75`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L75)

#### Struct.to_json {#Struct.to_json}

```xo
pub fn (st: Struct) to_json() -> json.Value
```

structpb's AsMap as a JSON object, fields sorted by key.

[Source: `std/protowkt.xo:700`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L700)

### ListValue {#ListValue}

```xo
pub struct ListValue {
  pub values: List[Value] = []
}
```

[Source: `std/protowkt.xo:79`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L79)

#### ListValue.to_json {#ListValue.to_json}

```xo
pub fn (lv: ListValue) to_json() -> json.Value
```

structpb's AsSlice as a JSON list.

[Source: `std/protowkt.xo:714`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L714)

### WktErr {#WktErr}

```xo
pub struct WktErr {
  pub msg: Str
}
```

Why a well known value is not valid, or an Any did not unpack: displays
as protobuf-go's error text (`proto: timestamp (seconds:-62135596801)
before 0001-01-01`). A message's text is `field:value` pairs with one
space between them, where Go's prototext puts one or two at random.

[Source: `std/protowkt.xo:387`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L387)

#### WktErr.display {#WktErr.display}

```xo
pub fn (e: WktErr) display() -> Str
```

[Source: `std/protowkt.xo:391`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L391)

## Functions

### encode_timestamp {#encode_timestamp}

```xo
pub fn encode_timestamp(m: Timestamp) -> Bytes
```

[Source: `std/protowkt.xo:83`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L83)

### decode_timestamp {#decode_timestamp}

```xo
pub fn decode_timestamp(b: Bytes) -> Timestamp ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:85`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L85)

### encode_duration {#encode_duration}

```xo
pub fn encode_duration(m: Duration) -> Bytes
```

[Source: `std/protowkt.xo:87`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L87)

### decode_duration {#decode_duration}

```xo
pub fn decode_duration(b: Bytes) -> Duration ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:89`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L89)

### encode_empty {#encode_empty}

```xo
pub fn encode_empty(m: Empty) -> Bytes
```

[Source: `std/protowkt.xo:91`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L91)

### decode_empty {#decode_empty}

```xo
pub fn decode_empty(b: Bytes) -> Empty ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:93`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L93)

### encode_field_mask {#encode_field_mask}

```xo
pub fn encode_field_mask(m: FieldMask) -> Bytes
```

[Source: `std/protowkt.xo:95`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L95)

### decode_field_mask {#decode_field_mask}

```xo
pub fn decode_field_mask(b: Bytes) -> FieldMask ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:97`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L97)

### encode_any {#encode_any}

```xo
pub fn encode_any(m: Any) -> Bytes
```

[Source: `std/protowkt.xo:99`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L99)

### decode_any {#decode_any}

```xo
pub fn decode_any(b: Bytes) -> Any ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:101`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L101)

### encode_double_value {#encode_double_value}

```xo
pub fn encode_double_value(m: DoubleValue) -> Bytes
```

[Source: `std/protowkt.xo:103`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L103)

### decode_double_value {#decode_double_value}

```xo
pub fn decode_double_value(b: Bytes) -> DoubleValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:105`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L105)

### encode_float_value {#encode_float_value}

```xo
pub fn encode_float_value(m: FloatValue) -> Bytes
```

[Source: `std/protowkt.xo:107`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L107)

### decode_float_value {#decode_float_value}

```xo
pub fn decode_float_value(b: Bytes) -> FloatValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:109`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L109)

### encode_int64_value {#encode_int64_value}

```xo
pub fn encode_int64_value(m: Int64Value) -> Bytes
```

[Source: `std/protowkt.xo:111`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L111)

### decode_int64_value {#decode_int64_value}

```xo
pub fn decode_int64_value(b: Bytes) -> Int64Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:113`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L113)

### encode_uint64_value {#encode_uint64_value}

```xo
pub fn encode_uint64_value(m: UInt64Value) -> Bytes
```

[Source: `std/protowkt.xo:115`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L115)

### decode_uint64_value {#decode_uint64_value}

```xo
pub fn decode_uint64_value(b: Bytes) -> UInt64Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:117`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L117)

### encode_int32_value {#encode_int32_value}

```xo
pub fn encode_int32_value(m: Int32Value) -> Bytes
```

[Source: `std/protowkt.xo:119`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L119)

### decode_int32_value {#decode_int32_value}

```xo
pub fn decode_int32_value(b: Bytes) -> Int32Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:121`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L121)

### encode_uint32_value {#encode_uint32_value}

```xo
pub fn encode_uint32_value(m: UInt32Value) -> Bytes
```

[Source: `std/protowkt.xo:123`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L123)

### decode_uint32_value {#decode_uint32_value}

```xo
pub fn decode_uint32_value(b: Bytes) -> UInt32Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:125`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L125)

### encode_bool_value {#encode_bool_value}

```xo
pub fn encode_bool_value(m: BoolValue) -> Bytes
```

[Source: `std/protowkt.xo:127`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L127)

### decode_bool_value {#decode_bool_value}

```xo
pub fn decode_bool_value(b: Bytes) -> BoolValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:129`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L129)

### encode_string_value {#encode_string_value}

```xo
pub fn encode_string_value(m: StringValue) -> Bytes
```

[Source: `std/protowkt.xo:131`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L131)

### decode_string_value {#decode_string_value}

```xo
pub fn decode_string_value(b: Bytes) -> StringValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:133`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L133)

### encode_bytes_value {#encode_bytes_value}

```xo
pub fn encode_bytes_value(m: BytesValue) -> Bytes
```

[Source: `std/protowkt.xo:135`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L135)

### decode_bytes_value {#decode_bytes_value}

```xo
pub fn decode_bytes_value(b: Bytes) -> BytesValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:137`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L137)

### encode_value {#encode_value}

```xo
pub fn encode_value(m: Value) -> Bytes
```

A Struct's entries are written in key order (protobuf-go's Deterministic marshaling).

[Source: `std/protowkt.xo:140`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L140)

### decode_value {#decode_value}

```xo
pub fn decode_value(b: Bytes) -> Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:154`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L154)

### encode_struct {#encode_struct}

```xo
pub fn encode_struct(m: Struct) -> Bytes
```

[Source: `std/protowkt.xo:156`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L156)

### decode_struct {#decode_struct}

```xo
pub fn decode_struct(b: Bytes) -> Struct ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:168`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L168)

### encode_list_value {#encode_list_value}

```xo
pub fn encode_list_value(m: ListValue) -> Bytes
```

[Source: `std/protowkt.xo:170`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L170)

### decode_list_value {#decode_list_value}

```xo
pub fn decode_list_value(b: Bytes) -> ListValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:178`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L178)

### proto_mergedepth__Value {#proto_mergedepth__Value}

```xo
pub fn proto_mergedepth__Value(r0: Value, data: Bytes, d__: Int, du__: Bool) -> Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:188`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L188)

### proto_mergedepth__Struct {#proto_mergedepth__Struct}

```xo
pub fn proto_mergedepth__Struct(r0: Struct, data: Bytes, d__: Int, du__: Bool) -> Struct ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:217`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L217)

### proto_mergedepth__ListValue {#proto_mergedepth__ListValue}

```xo
pub fn proto_mergedepth__ListValue(r0: ListValue, data: Bytes, d__: Int, du__: Bool) -> ListValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:237`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L237)

### proto_zero__Value {#proto_zero__Value}

```xo
pub fn proto_zero__Value() -> Value
```

[Source: `std/protowkt.xo:248`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L248)

### proto_sizes__Value {#proto_sizes__Value}

```xo
pub fn proto_sizes__Value(v: Value, sz__: List[Int]) -> Int
```

[Source: `std/protowkt.xo:251`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L251)

### proto_size__Value {#proto_size__Value}

```xo
pub fn proto_size__Value(v: Value) -> Int
```

[Source: `std/protowkt.xo:255`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L255)

### proto_csize__Value {#proto_csize__Value}

```xo
pub fn proto_csize__Value(v: Value, var sz__: List[Int]) -> Int
```

[Source: `std/protowkt.xo:256`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L256)

### proto_write__Value {#proto_write__Value}

```xo
pub fn proto_write__Value(b0: BytesBuilder, v: Value, sz__: List[Int], at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:261`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L261)

### proto_cwrite__Value {#proto_cwrite__Value}

```xo
pub fn proto_cwrite__Value(b: BytesBuilder, v: Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:267`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L267)

### proto_kwrite__Value {#proto_kwrite__Value}

```xo
pub fn proto_kwrite__Value(b: BytesBuilder, key: Int, v: Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:272`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L272)

### proto_marshal__Value {#proto_marshal__Value}

```xo
pub fn proto_marshal__Value(v: Value) -> Bytes
```

[Source: `std/protowkt.xo:277`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L277)

### proto_unmarshal__Value {#proto_unmarshal__Value}

```xo
pub fn proto_unmarshal__Value(data: Bytes) -> Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:278`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L278)

### proto_unmarshal_with__Value {#proto_unmarshal_with__Value}

```xo
pub fn proto_unmarshal_with__Value(data: Bytes, o: protobuf.UnmarshalOptions) -> Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:279`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L279)

### proto_merge__Value {#proto_merge__Value}

```xo
pub fn proto_merge__Value(r0: Value, data: Bytes) -> Value ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:280`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L280)

### proto_merge_from__Value {#proto_merge_from__Value}

```xo
pub fn proto_merge_from__Value(dst: Value, src: Value) -> Value
```

[Source: `std/protowkt.xo:281`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L281)

### proto_desc__Value {#proto_desc__Value}

```xo
pub fn proto_desc__Value() -> protobuf.MessageDesc
```

[Source: `std/protowkt.xo:282`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L282)

### proto_descriptor__Value {#proto_descriptor__Value}

```xo
pub fn proto_descriptor__Value() -> protobuf.MessageDesc
```

[Source: `std/protowkt.xo:285`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L285)

### proto_message_name__Value {#proto_message_name__Value}

```xo
pub fn proto_message_name__Value() -> Str
```

[Source: `std/protowkt.xo:286`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L286)

### proto_zero__Struct {#proto_zero__Struct}

```xo
pub fn proto_zero__Struct() -> Struct
```

[Source: `std/protowkt.xo:288`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L288)

### proto_sizes__Struct {#proto_sizes__Struct}

```xo
pub fn proto_sizes__Struct(v: Struct, sz__: List[Int]) -> Int
```

[Source: `std/protowkt.xo:291`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L291)

### proto_size__Struct {#proto_size__Struct}

```xo
pub fn proto_size__Struct(v: Struct) -> Int
```

[Source: `std/protowkt.xo:295`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L295)

### proto_csize__Struct {#proto_csize__Struct}

```xo
pub fn proto_csize__Struct(v: Struct, var sz__: List[Int]) -> Int
```

[Source: `std/protowkt.xo:296`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L296)

### proto_write__Struct {#proto_write__Struct}

```xo
pub fn proto_write__Struct(b0: BytesBuilder, v: Struct, sz__: List[Int], at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:301`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L301)

### proto_cwrite__Struct {#proto_cwrite__Struct}

```xo
pub fn proto_cwrite__Struct(b: BytesBuilder, v: Struct, sz__: List[Int], var at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:307`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L307)

### proto_kwrite__Struct {#proto_kwrite__Struct}

```xo
pub fn proto_kwrite__Struct(b: BytesBuilder, key: Int, v: Struct, sz__: List[Int], var at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:312`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L312)

### proto_marshal__Struct {#proto_marshal__Struct}

```xo
pub fn proto_marshal__Struct(v: Struct) -> Bytes
```

[Source: `std/protowkt.xo:317`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L317)

### proto_unmarshal__Struct {#proto_unmarshal__Struct}

```xo
pub fn proto_unmarshal__Struct(data: Bytes) -> Struct ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:318`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L318)

### proto_unmarshal_with__Struct {#proto_unmarshal_with__Struct}

```xo
pub fn proto_unmarshal_with__Struct(data: Bytes, o: protobuf.UnmarshalOptions) -> Struct ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:319`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L319)

### proto_merge__Struct {#proto_merge__Struct}

```xo
pub fn proto_merge__Struct(r0: Struct, data: Bytes) -> Struct ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:320`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L320)

### proto_merge_from__Struct {#proto_merge_from__Struct}

```xo
pub fn proto_merge_from__Struct(dst: Struct, src: Struct) -> Struct
```

[Source: `std/protowkt.xo:321`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L321)

### proto_desc__Struct {#proto_desc__Struct}

```xo
pub fn proto_desc__Struct() -> protobuf.MessageDesc
```

[Source: `std/protowkt.xo:322`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L322)

### proto_descriptor__Struct {#proto_descriptor__Struct}

```xo
pub fn proto_descriptor__Struct() -> protobuf.MessageDesc
```

[Source: `std/protowkt.xo:325`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L325)

### proto_message_name__Struct {#proto_message_name__Struct}

```xo
pub fn proto_message_name__Struct() -> Str
```

[Source: `std/protowkt.xo:326`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L326)

### proto_zero__ListValue {#proto_zero__ListValue}

```xo
pub fn proto_zero__ListValue() -> ListValue
```

[Source: `std/protowkt.xo:328`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L328)

### proto_sizes__ListValue {#proto_sizes__ListValue}

```xo
pub fn proto_sizes__ListValue(v: ListValue, sz__: List[Int]) -> Int
```

[Source: `std/protowkt.xo:331`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L331)

### proto_size__ListValue {#proto_size__ListValue}

```xo
pub fn proto_size__ListValue(v: ListValue) -> Int
```

[Source: `std/protowkt.xo:335`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L335)

### proto_csize__ListValue {#proto_csize__ListValue}

```xo
pub fn proto_csize__ListValue(v: ListValue, var sz__: List[Int]) -> Int
```

[Source: `std/protowkt.xo:336`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L336)

### proto_write__ListValue {#proto_write__ListValue}

```xo
pub fn proto_write__ListValue(b0: BytesBuilder, v: ListValue, sz__: List[Int], at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:341`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L341)

### proto_cwrite__ListValue {#proto_cwrite__ListValue}

```xo
pub fn proto_cwrite__ListValue(b: BytesBuilder, v: ListValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:347`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L347)

### proto_kwrite__ListValue {#proto_kwrite__ListValue}

```xo
pub fn proto_kwrite__ListValue(b: BytesBuilder, key: Int, v: ListValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

[Source: `std/protowkt.xo:352`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L352)

### proto_marshal__ListValue {#proto_marshal__ListValue}

```xo
pub fn proto_marshal__ListValue(v: ListValue) -> Bytes
```

[Source: `std/protowkt.xo:357`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L357)

### proto_unmarshal__ListValue {#proto_unmarshal__ListValue}

```xo
pub fn proto_unmarshal__ListValue(data: Bytes) -> ListValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:358`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L358)

### proto_unmarshal_with__ListValue {#proto_unmarshal_with__ListValue}

```xo
pub fn proto_unmarshal_with__ListValue(data: Bytes, o: protobuf.UnmarshalOptions) -> ListValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:359`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L359)

### proto_merge__ListValue {#proto_merge__ListValue}

```xo
pub fn proto_merge__ListValue(r0: ListValue, data: Bytes) -> ListValue ! protobuf.ProtoErr
```

[Source: `std/protowkt.xo:360`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L360)

### proto_merge_from__ListValue {#proto_merge_from__ListValue}

```xo
pub fn proto_merge_from__ListValue(dst: ListValue, src: ListValue) -> ListValue
```

[Source: `std/protowkt.xo:361`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L361)

### proto_desc__ListValue {#proto_desc__ListValue}

```xo
pub fn proto_desc__ListValue() -> protobuf.MessageDesc
```

[Source: `std/protowkt.xo:362`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L362)

### proto_descriptor__ListValue {#proto_descriptor__ListValue}

```xo
pub fn proto_descriptor__ListValue() -> protobuf.MessageDesc
```

[Source: `std/protowkt.xo:365`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L365)

### proto_message_name__ListValue {#proto_message_name__ListValue}

```xo
pub fn proto_message_name__ListValue() -> Str
```

[Source: `std/protowkt.xo:366`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L366)

### wkt_fd {#wkt_fd}

```xo
fn wkt_fd(name: Str, json_name: Str, number: Int, kind: protobuf.FieldKind, card: protobuf.Cardinality, oneof: Str?, message: (fn() -> protobuf.MessageDesc)?) -> protobuf.FieldDesc
```

[Source: `std/protowkt.xo:368`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L368)

### wfix64 {#wfix64}

```xo
fn wfix64(var o: BytesBuilder, num: Int, v: Int)
```

[Source: `std/protowkt.xo:372`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L372)

### secs_nanos_text {#secs_nanos_text}

```xo
fn secs_nanos_text(secs: Int, nanos: Int) -> Str
```

[Source: `std/protowkt.xo:393`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L393)

### timestamp_of {#timestamp_of}

```xo
pub fn timestamp_of(t: Time) -> Timestamp
```

timestamppb.New: the seconds and nanoseconds of t since the Unix epoch.

[Source: `std/protowkt.xo:405`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L405)

### duration_from_nanos {#duration_from_nanos}

```xo
pub fn duration_from_nanos(ns: Int) -> Duration
```

durationpb.New of a Duration's nanoseconds (`duration_from_nanos(d.nanos())`;
this module's Duration hides the prelude's): whole seconds and the
nanoseconds left, both with the sign of ns.

[Source: `std/protowkt.xo:455`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L455)

### pack_any {#pack_any}

```xo
pub fn pack_any(full_name: Str, value: Bytes) -> Any
```

anypb.New and MarshalFrom: a message's wire bytes (`protobuf.marshal(m)`)
under the type URL `type.googleapis.com/` + full_name. A derive Proto
type has no descriptor, so the caller names it (`pkg.Msg`).

[Source: `std/protowkt.xo:501`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L501)

### valid_full_name {#valid_full_name}

```xo
fn valid_full_name(s: Str) -> Bool
```

protoreflect's FullName.IsValid.

[Source: `std/protowkt.xo:536`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L536)

### ident_start {#ident_start}

```xo
fn ident_start(c: UInt8) -> Bool
```

[Source: `std/protowkt.xo:559`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L559)

### union_masks {#union_masks}

```xo
pub fn union_masks(masks: List[FieldMask]) -> FieldMask
```

fieldmaskpb.Union: every path of the masks, normalized.

[Source: `std/protowkt.xo:566`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L566)

### intersect_masks {#intersect_masks}

```xo
pub fn intersect_masks(masks: List[FieldMask]) -> FieldMask
```

fieldmaskpb.Intersect: the paths every mask covers, normalized.

[Source: `std/protowkt.xo:577`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L577)

### normalize_paths {#normalize_paths}

```xo
fn normalize_paths(paths: List[Str]) -> List[Str]
```

[Source: `std/protowkt.xo:605`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L605)

### has_path_prefix {#has_path_prefix}

```xo
fn has_path_prefix(path: Str, prefix: Str) -> Bool
```

[Source: `std/protowkt.xo:619`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L619)

### less_path {#less_path}

```xo
fn less_path(x: Str, y: Str) -> Bool
```

Go's lessPath: bytes compared after subtracting `.` (mod 256), so `.`
sorts first; a prefix sorts before the longer path.

[Source: `std/protowkt.xo:625`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L625)

### value_from_json {#value_from_json}

```xo
pub fn value_from_json(v: json.Value) -> Value ! WktErr
```

structpb.NewValue over a JSON value: null, a bool, a number (an Int as
its Float, as Go converts integers), text, a list and an object become
the Value kinds (an object's later duplicate key wins, as a Go map keeps
one); any other json.Value is Go's `invalid type` error.

[Source: `std/protowkt.xo:642`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L642)

### struct_from_json {#struct_from_json}

```xo
pub fn struct_from_json(v: json.Value) -> Struct ! WktErr
```

structpb.NewStruct: an object's fields as a Struct; Go's `invalid type`
error for a value that is not an object or holds an unsupported one.

[Source: `std/protowkt.xo:657`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L657)

### list_from_json {#list_from_json}

```xo
pub fn list_from_json(items: List[json.Value]) -> ListValue ! WktErr
```

structpb.NewList: the items as a ListValue.

[Source: `std/protowkt.xo:670`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L670)

### new_mask {#new_mask}

```xo
pub fn new_mask(files: List[protodesc.FileDesc], name: Str, paths: List[Str]) -> FieldMask ! WktErr
```

fieldmaskpb.New: a mask of `paths`, each checked against message `name`
(`pkg.Msg`) of `files` (std/protodesc, with every file the message's
fields need). A path is field names joined by `.`, each a field of the
message the one before it holds; a repeated or map field may only come
last, and a group is named by its message's name. The first path that
is not is the error (`proto: invalid path "x" for message "pkg.Msg"`),
where Go's New also returns the paths before it.

[Source: `std/protowkt.xo:725`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L725)

### new_field_mask {#new_field_mask}

```xo
pub fn new_field_mask(md: protobuf.MessageDesc, paths: List[Str]) -> FieldMask ! WktErr
```

fieldmaskpb.New for a derive Proto message, from its descriptor
(`protowkt.new_field_mask(protobuf.descriptor[T](), paths)`, decision
0683): `paths` as `new_mask` checks them, the error naming the message's
full name.

[Source: `std/protowkt.xo:757`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L757)

### desc_valid_paths {#desc_valid_paths}

```xo
fn desc_valid_paths(md: protobuf.MessageDesc, paths: List[Str]) -> Int
```

numValidPaths over a derive Proto descriptor: how many of paths, from
the first, are paths of md. A field is found by its .proto name; a
repeated or map field, or one that holds no message, ends a path.

[Source: `std/protowkt.xo:790`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L790)

### mask_messages {#mask_messages}

```xo
fn mask_messages(files: List[protodesc.FileDesc]) -> Map[Str, protodesc.MessageDesc]
```

The messages of files by full name (`pkg.Outer.Inner`).

[Source: `std/protowkt.xo:825`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L825)

### add_mask_message {#add_mask_message}

```xo
fn add_mask_message(var out: Map[Str, protodesc.MessageDesc], prefix: Str, m: protodesc.MessageDesc)
```

[Source: `std/protowkt.xo:836`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L836)

### valid_paths {#valid_paths}

```xo
fn valid_paths(msgs: Map[Str, protodesc.MessageDesc], name: Str, paths: List[Str]) -> Int
```

numValidPaths: how many of paths, from the first, are paths of message name.

[Source: `std/protowkt.xo:845`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L845)

### mask_field {#mask_field}

```xo
fn mask_field(msgs: Map[Str, protodesc.MessageDesc], m: protodesc.MessageDesc, seg: Str) -> protodesc.FieldDesc?
```

The field of m that a path segment names: a field by its name, except a
group, whose segment is its message's name (the field's name lowercased).

[Source: `std/protowkt.xo:872`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L872)

### group_name {#group_name}

```xo
fn group_name(msgs: Map[Str, protodesc.MessageDesc], fd: protodesc.FieldDesc) -> Str
```

[Source: `std/protowkt.xo:890`](https://github.com/xo-lang/xo/blob/main/std/protowkt.xo#L890)

### proto_zero__Timestamp {#proto_zero__Timestamp}

```xo
pub fn proto_zero__Timestamp() -> Timestamp
```

Defined at std/protowkt.xo#derive:5:8.

### proto_sizes__Timestamp {#proto_sizes__Timestamp}

```xo
pub fn proto_sizes__Timestamp(v: Timestamp, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:6:8.

### proto_size__Timestamp {#proto_size__Timestamp}

```xo
pub fn proto_size__Timestamp(v: Timestamp) -> Int
```

Defined at std/protowkt.xo#derive:13:8.

### proto_csize__Timestamp {#proto_csize__Timestamp}

```xo
pub fn proto_csize__Timestamp(v: Timestamp, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:17:8.

### proto_write__Timestamp {#proto_write__Timestamp}

```xo
pub fn proto_write__Timestamp(b0: BytesBuilder, v: Timestamp, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:24:8.

### proto_cwrite__Timestamp {#proto_cwrite__Timestamp}

```xo
pub fn proto_cwrite__Timestamp(b: BytesBuilder, v: Timestamp, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:31:8.

### proto_kwrite__Timestamp {#proto_kwrite__Timestamp}

```xo
pub fn proto_kwrite__Timestamp(b: BytesBuilder, key: Int, v: Timestamp, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:36:8.

### proto_marshal__Timestamp {#proto_marshal__Timestamp}

```xo
pub fn proto_marshal__Timestamp(v: Timestamp) -> Bytes
```

Defined at std/protowkt.xo#derive:41:8.

### proto_unmarshal__Timestamp {#proto_unmarshal__Timestamp}

```xo
pub fn proto_unmarshal__Timestamp(data: Bytes) -> Timestamp ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:47:8.

### proto_desc__Timestamp {#proto_desc__Timestamp}

```xo
pub fn proto_desc__Timestamp() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:48:8.

### proto_descriptor__Timestamp {#proto_descriptor__Timestamp}

```xo
pub fn proto_descriptor__Timestamp() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:51:8.

### proto_message_name__Timestamp {#proto_message_name__Timestamp}

```xo
pub fn proto_message_name__Timestamp() -> Str
```

Defined at std/protowkt.xo#derive:52:8.

### proto_unmarshal_with__Timestamp {#proto_unmarshal_with__Timestamp}

```xo
pub fn proto_unmarshal_with__Timestamp(data: Bytes, o: protobuf.UnmarshalOptions) -> Timestamp ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:53:8.

### proto_merge_from__Timestamp {#proto_merge_from__Timestamp}

```xo
pub fn proto_merge_from__Timestamp(dst: Timestamp, src: Timestamp) -> Timestamp
```

Defined at std/protowkt.xo#derive:54:8.

### proto_merge__Timestamp {#proto_merge__Timestamp}

```xo
pub fn proto_merge__Timestamp(r0: Timestamp, data: Bytes) -> Timestamp ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:55:8.

### proto_mergedepth__Timestamp {#proto_mergedepth__Timestamp}

```xo
pub fn proto_mergedepth__Timestamp(r0: Timestamp, data: Bytes, d__: Int, du__: Bool) -> Timestamp ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:56:8.

### proto_zero__Duration {#proto_zero__Duration}

```xo
pub fn proto_zero__Duration() -> Duration
```

Defined at std/protowkt.xo#derive:79:8.

### proto_sizes__Duration {#proto_sizes__Duration}

```xo
pub fn proto_sizes__Duration(v: Duration, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:80:8.

### proto_size__Duration {#proto_size__Duration}

```xo
pub fn proto_size__Duration(v: Duration) -> Int
```

Defined at std/protowkt.xo#derive:87:8.

### proto_csize__Duration {#proto_csize__Duration}

```xo
pub fn proto_csize__Duration(v: Duration, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:91:8.

### proto_write__Duration {#proto_write__Duration}

```xo
pub fn proto_write__Duration(b0: BytesBuilder, v: Duration, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:98:8.

### proto_cwrite__Duration {#proto_cwrite__Duration}

```xo
pub fn proto_cwrite__Duration(b: BytesBuilder, v: Duration, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:105:8.

### proto_kwrite__Duration {#proto_kwrite__Duration}

```xo
pub fn proto_kwrite__Duration(b: BytesBuilder, key: Int, v: Duration, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:110:8.

### proto_marshal__Duration {#proto_marshal__Duration}

```xo
pub fn proto_marshal__Duration(v: Duration) -> Bytes
```

Defined at std/protowkt.xo#derive:115:8.

### proto_unmarshal__Duration {#proto_unmarshal__Duration}

```xo
pub fn proto_unmarshal__Duration(data: Bytes) -> Duration ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:121:8.

### proto_desc__Duration {#proto_desc__Duration}

```xo
pub fn proto_desc__Duration() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:122:8.

### proto_descriptor__Duration {#proto_descriptor__Duration}

```xo
pub fn proto_descriptor__Duration() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:125:8.

### proto_message_name__Duration {#proto_message_name__Duration}

```xo
pub fn proto_message_name__Duration() -> Str
```

Defined at std/protowkt.xo#derive:126:8.

### proto_unmarshal_with__Duration {#proto_unmarshal_with__Duration}

```xo
pub fn proto_unmarshal_with__Duration(data: Bytes, o: protobuf.UnmarshalOptions) -> Duration ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:127:8.

### proto_merge_from__Duration {#proto_merge_from__Duration}

```xo
pub fn proto_merge_from__Duration(dst: Duration, src: Duration) -> Duration
```

Defined at std/protowkt.xo#derive:128:8.

### proto_merge__Duration {#proto_merge__Duration}

```xo
pub fn proto_merge__Duration(r0: Duration, data: Bytes) -> Duration ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:129:8.

### proto_mergedepth__Duration {#proto_mergedepth__Duration}

```xo
pub fn proto_mergedepth__Duration(r0: Duration, data: Bytes, d__: Int, du__: Bool) -> Duration ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:130:8.

### proto_zero__Empty {#proto_zero__Empty}

```xo
pub fn proto_zero__Empty() -> Empty
```

Defined at std/protowkt.xo#derive:153:8.

### proto_sizes__Empty {#proto_sizes__Empty}

```xo
pub fn proto_sizes__Empty(v: Empty, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:154:8.

### proto_size__Empty {#proto_size__Empty}

```xo
pub fn proto_size__Empty(v: Empty) -> Int
```

Defined at std/protowkt.xo#derive:160:8.

### proto_csize__Empty {#proto_csize__Empty}

```xo
pub fn proto_csize__Empty(v: Empty, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:164:8.

### proto_write__Empty {#proto_write__Empty}

```xo
pub fn proto_write__Empty(b0: BytesBuilder, v: Empty, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:171:8.

### proto_cwrite__Empty {#proto_cwrite__Empty}

```xo
pub fn proto_cwrite__Empty(b: BytesBuilder, v: Empty, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:177:8.

### proto_kwrite__Empty {#proto_kwrite__Empty}

```xo
pub fn proto_kwrite__Empty(b: BytesBuilder, key: Int, v: Empty, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:182:8.

### proto_marshal__Empty {#proto_marshal__Empty}

```xo
pub fn proto_marshal__Empty(v: Empty) -> Bytes
```

Defined at std/protowkt.xo#derive:187:8.

### proto_unmarshal__Empty {#proto_unmarshal__Empty}

```xo
pub fn proto_unmarshal__Empty(data: Bytes) -> Empty ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:193:8.

### proto_desc__Empty {#proto_desc__Empty}

```xo
pub fn proto_desc__Empty() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:194:8.

### proto_descriptor__Empty {#proto_descriptor__Empty}

```xo
pub fn proto_descriptor__Empty() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:197:8.

### proto_message_name__Empty {#proto_message_name__Empty}

```xo
pub fn proto_message_name__Empty() -> Str
```

Defined at std/protowkt.xo#derive:198:8.

### proto_unmarshal_with__Empty {#proto_unmarshal_with__Empty}

```xo
pub fn proto_unmarshal_with__Empty(data: Bytes, o: protobuf.UnmarshalOptions) -> Empty ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:199:8.

### proto_merge_from__Empty {#proto_merge_from__Empty}

```xo
pub fn proto_merge_from__Empty(dst: Empty, src: Empty) -> Empty
```

Defined at std/protowkt.xo#derive:200:8.

### proto_merge__Empty {#proto_merge__Empty}

```xo
pub fn proto_merge__Empty(r0: Empty, data: Bytes) -> Empty ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:201:8.

### proto_mergedepth__Empty {#proto_mergedepth__Empty}

```xo
pub fn proto_mergedepth__Empty(r0: Empty, data: Bytes, d__: Int, du__: Bool) -> Empty ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:202:8.

### proto_zero__FieldMask {#proto_zero__FieldMask}

```xo
pub fn proto_zero__FieldMask() -> FieldMask
```

Defined at std/protowkt.xo#derive:225:8.

### proto_sizes__FieldMask {#proto_sizes__FieldMask}

```xo
pub fn proto_sizes__FieldMask(v: FieldMask, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:226:8.

### proto_size__FieldMask {#proto_size__FieldMask}

```xo
pub fn proto_size__FieldMask(v: FieldMask) -> Int
```

Defined at std/protowkt.xo#derive:232:8.

### proto_csize__FieldMask {#proto_csize__FieldMask}

```xo
pub fn proto_csize__FieldMask(v: FieldMask, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:236:8.

### proto_write__FieldMask {#proto_write__FieldMask}

```xo
pub fn proto_write__FieldMask(b0: BytesBuilder, v: FieldMask, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:243:8.

### proto_cwrite__FieldMask {#proto_cwrite__FieldMask}

```xo
pub fn proto_cwrite__FieldMask(b: BytesBuilder, v: FieldMask, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:249:8.

### proto_kwrite__FieldMask {#proto_kwrite__FieldMask}

```xo
pub fn proto_kwrite__FieldMask(b: BytesBuilder, key: Int, v: FieldMask, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:254:8.

### proto_marshal__FieldMask {#proto_marshal__FieldMask}

```xo
pub fn proto_marshal__FieldMask(v: FieldMask) -> Bytes
```

Defined at std/protowkt.xo#derive:259:8.

### proto_unmarshal__FieldMask {#proto_unmarshal__FieldMask}

```xo
pub fn proto_unmarshal__FieldMask(data: Bytes) -> FieldMask ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:265:8.

### proto_desc__FieldMask {#proto_desc__FieldMask}

```xo
pub fn proto_desc__FieldMask() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:266:8.

### proto_descriptor__FieldMask {#proto_descriptor__FieldMask}

```xo
pub fn proto_descriptor__FieldMask() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:269:8.

### proto_message_name__FieldMask {#proto_message_name__FieldMask}

```xo
pub fn proto_message_name__FieldMask() -> Str
```

Defined at std/protowkt.xo#derive:270:8.

### proto_unmarshal_with__FieldMask {#proto_unmarshal_with__FieldMask}

```xo
pub fn proto_unmarshal_with__FieldMask(data: Bytes, o: protobuf.UnmarshalOptions) -> FieldMask ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:271:8.

### proto_merge_from__FieldMask {#proto_merge_from__FieldMask}

```xo
pub fn proto_merge_from__FieldMask(dst: FieldMask, src: FieldMask) -> FieldMask
```

Defined at std/protowkt.xo#derive:272:8.

### proto_merge__FieldMask {#proto_merge__FieldMask}

```xo
pub fn proto_merge__FieldMask(r0: FieldMask, data: Bytes) -> FieldMask ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:273:8.

### proto_mergedepth__FieldMask {#proto_mergedepth__FieldMask}

```xo
pub fn proto_mergedepth__FieldMask(r0: FieldMask, data: Bytes, d__: Int, du__: Bool) -> FieldMask ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:274:8.

### proto_zero__Any {#proto_zero__Any}

```xo
pub fn proto_zero__Any() -> Any
```

Defined at std/protowkt.xo#derive:293:8.

### proto_sizes__Any {#proto_sizes__Any}

```xo
pub fn proto_sizes__Any(v: Any, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:294:8.

### proto_size__Any {#proto_size__Any}

```xo
pub fn proto_size__Any(v: Any) -> Int
```

Defined at std/protowkt.xo#derive:301:8.

### proto_csize__Any {#proto_csize__Any}

```xo
pub fn proto_csize__Any(v: Any, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:305:8.

### proto_write__Any {#proto_write__Any}

```xo
pub fn proto_write__Any(b0: BytesBuilder, v: Any, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:312:8.

### proto_cwrite__Any {#proto_cwrite__Any}

```xo
pub fn proto_cwrite__Any(b: BytesBuilder, v: Any, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:319:8.

### proto_kwrite__Any {#proto_kwrite__Any}

```xo
pub fn proto_kwrite__Any(b: BytesBuilder, key: Int, v: Any, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:324:8.

### proto_marshal__Any {#proto_marshal__Any}

```xo
pub fn proto_marshal__Any(v: Any) -> Bytes
```

Defined at std/protowkt.xo#derive:329:8.

### proto_unmarshal__Any {#proto_unmarshal__Any}

```xo
pub fn proto_unmarshal__Any(data: Bytes) -> Any ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:335:8.

### proto_desc__Any {#proto_desc__Any}

```xo
pub fn proto_desc__Any() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:336:8.

### proto_descriptor__Any {#proto_descriptor__Any}

```xo
pub fn proto_descriptor__Any() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:339:8.

### proto_message_name__Any {#proto_message_name__Any}

```xo
pub fn proto_message_name__Any() -> Str
```

Defined at std/protowkt.xo#derive:340:8.

### proto_unmarshal_with__Any {#proto_unmarshal_with__Any}

```xo
pub fn proto_unmarshal_with__Any(data: Bytes, o: protobuf.UnmarshalOptions) -> Any ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:341:8.

### proto_merge_from__Any {#proto_merge_from__Any}

```xo
pub fn proto_merge_from__Any(dst: Any, src: Any) -> Any
```

Defined at std/protowkt.xo#derive:342:8.

### proto_merge__Any {#proto_merge__Any}

```xo
pub fn proto_merge__Any(r0: Any, data: Bytes) -> Any ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:343:8.

### proto_mergedepth__Any {#proto_mergedepth__Any}

```xo
pub fn proto_mergedepth__Any(r0: Any, data: Bytes, d__: Int, du__: Bool) -> Any ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:344:8.

### proto_zero__DoubleValue {#proto_zero__DoubleValue}

```xo
pub fn proto_zero__DoubleValue() -> DoubleValue
```

Defined at std/protowkt.xo#derive:367:8.

### proto_sizes__DoubleValue {#proto_sizes__DoubleValue}

```xo
pub fn proto_sizes__DoubleValue(v: DoubleValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:368:8.

### proto_size__DoubleValue {#proto_size__DoubleValue}

```xo
pub fn proto_size__DoubleValue(v: DoubleValue) -> Int
```

Defined at std/protowkt.xo#derive:374:8.

### proto_csize__DoubleValue {#proto_csize__DoubleValue}

```xo
pub fn proto_csize__DoubleValue(v: DoubleValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:378:8.

### proto_write__DoubleValue {#proto_write__DoubleValue}

```xo
pub fn proto_write__DoubleValue(b0: BytesBuilder, v: DoubleValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:385:8.

### proto_cwrite__DoubleValue {#proto_cwrite__DoubleValue}

```xo
pub fn proto_cwrite__DoubleValue(b: BytesBuilder, v: DoubleValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:391:8.

### proto_kwrite__DoubleValue {#proto_kwrite__DoubleValue}

```xo
pub fn proto_kwrite__DoubleValue(b: BytesBuilder, key: Int, v: DoubleValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:396:8.

### proto_marshal__DoubleValue {#proto_marshal__DoubleValue}

```xo
pub fn proto_marshal__DoubleValue(v: DoubleValue) -> Bytes
```

Defined at std/protowkt.xo#derive:401:8.

### proto_unmarshal__DoubleValue {#proto_unmarshal__DoubleValue}

```xo
pub fn proto_unmarshal__DoubleValue(data: Bytes) -> DoubleValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:407:8.

### proto_desc__DoubleValue {#proto_desc__DoubleValue}

```xo
pub fn proto_desc__DoubleValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:408:8.

### proto_descriptor__DoubleValue {#proto_descriptor__DoubleValue}

```xo
pub fn proto_descriptor__DoubleValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:411:8.

### proto_message_name__DoubleValue {#proto_message_name__DoubleValue}

```xo
pub fn proto_message_name__DoubleValue() -> Str
```

Defined at std/protowkt.xo#derive:412:8.

### proto_unmarshal_with__DoubleValue {#proto_unmarshal_with__DoubleValue}

```xo
pub fn proto_unmarshal_with__DoubleValue(data: Bytes, o: protobuf.UnmarshalOptions) -> DoubleValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:413:8.

### proto_merge_from__DoubleValue {#proto_merge_from__DoubleValue}

```xo
pub fn proto_merge_from__DoubleValue(dst: DoubleValue, src: DoubleValue) -> DoubleValue
```

Defined at std/protowkt.xo#derive:414:8.

### proto_merge__DoubleValue {#proto_merge__DoubleValue}

```xo
pub fn proto_merge__DoubleValue(r0: DoubleValue, data: Bytes) -> DoubleValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:415:8.

### proto_mergedepth__DoubleValue {#proto_mergedepth__DoubleValue}

```xo
pub fn proto_mergedepth__DoubleValue(r0: DoubleValue, data: Bytes, d__: Int, du__: Bool) -> DoubleValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:416:8.

### proto_zero__FloatValue {#proto_zero__FloatValue}

```xo
pub fn proto_zero__FloatValue() -> FloatValue
```

Defined at std/protowkt.xo#derive:435:8.

### proto_sizes__FloatValue {#proto_sizes__FloatValue}

```xo
pub fn proto_sizes__FloatValue(v: FloatValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:436:8.

### proto_size__FloatValue {#proto_size__FloatValue}

```xo
pub fn proto_size__FloatValue(v: FloatValue) -> Int
```

Defined at std/protowkt.xo#derive:442:8.

### proto_csize__FloatValue {#proto_csize__FloatValue}

```xo
pub fn proto_csize__FloatValue(v: FloatValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:446:8.

### proto_write__FloatValue {#proto_write__FloatValue}

```xo
pub fn proto_write__FloatValue(b0: BytesBuilder, v: FloatValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:453:8.

### proto_cwrite__FloatValue {#proto_cwrite__FloatValue}

```xo
pub fn proto_cwrite__FloatValue(b: BytesBuilder, v: FloatValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:459:8.

### proto_kwrite__FloatValue {#proto_kwrite__FloatValue}

```xo
pub fn proto_kwrite__FloatValue(b: BytesBuilder, key: Int, v: FloatValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:464:8.

### proto_marshal__FloatValue {#proto_marshal__FloatValue}

```xo
pub fn proto_marshal__FloatValue(v: FloatValue) -> Bytes
```

Defined at std/protowkt.xo#derive:469:8.

### proto_unmarshal__FloatValue {#proto_unmarshal__FloatValue}

```xo
pub fn proto_unmarshal__FloatValue(data: Bytes) -> FloatValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:475:8.

### proto_desc__FloatValue {#proto_desc__FloatValue}

```xo
pub fn proto_desc__FloatValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:476:8.

### proto_descriptor__FloatValue {#proto_descriptor__FloatValue}

```xo
pub fn proto_descriptor__FloatValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:479:8.

### proto_message_name__FloatValue {#proto_message_name__FloatValue}

```xo
pub fn proto_message_name__FloatValue() -> Str
```

Defined at std/protowkt.xo#derive:480:8.

### proto_unmarshal_with__FloatValue {#proto_unmarshal_with__FloatValue}

```xo
pub fn proto_unmarshal_with__FloatValue(data: Bytes, o: protobuf.UnmarshalOptions) -> FloatValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:481:8.

### proto_merge_from__FloatValue {#proto_merge_from__FloatValue}

```xo
pub fn proto_merge_from__FloatValue(dst: FloatValue, src: FloatValue) -> FloatValue
```

Defined at std/protowkt.xo#derive:482:8.

### proto_merge__FloatValue {#proto_merge__FloatValue}

```xo
pub fn proto_merge__FloatValue(r0: FloatValue, data: Bytes) -> FloatValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:483:8.

### proto_mergedepth__FloatValue {#proto_mergedepth__FloatValue}

```xo
pub fn proto_mergedepth__FloatValue(r0: FloatValue, data: Bytes, d__: Int, du__: Bool) -> FloatValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:484:8.

### proto_zero__Int64Value {#proto_zero__Int64Value}

```xo
pub fn proto_zero__Int64Value() -> Int64Value
```

Defined at std/protowkt.xo#derive:503:8.

### proto_sizes__Int64Value {#proto_sizes__Int64Value}

```xo
pub fn proto_sizes__Int64Value(v: Int64Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:504:8.

### proto_size__Int64Value {#proto_size__Int64Value}

```xo
pub fn proto_size__Int64Value(v: Int64Value) -> Int
```

Defined at std/protowkt.xo#derive:510:8.

### proto_csize__Int64Value {#proto_csize__Int64Value}

```xo
pub fn proto_csize__Int64Value(v: Int64Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:514:8.

### proto_write__Int64Value {#proto_write__Int64Value}

```xo
pub fn proto_write__Int64Value(b0: BytesBuilder, v: Int64Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:521:8.

### proto_cwrite__Int64Value {#proto_cwrite__Int64Value}

```xo
pub fn proto_cwrite__Int64Value(b: BytesBuilder, v: Int64Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:527:8.

### proto_kwrite__Int64Value {#proto_kwrite__Int64Value}

```xo
pub fn proto_kwrite__Int64Value(b: BytesBuilder, key: Int, v: Int64Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:532:8.

### proto_marshal__Int64Value {#proto_marshal__Int64Value}

```xo
pub fn proto_marshal__Int64Value(v: Int64Value) -> Bytes
```

Defined at std/protowkt.xo#derive:537:8.

### proto_unmarshal__Int64Value {#proto_unmarshal__Int64Value}

```xo
pub fn proto_unmarshal__Int64Value(data: Bytes) -> Int64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:543:8.

### proto_desc__Int64Value {#proto_desc__Int64Value}

```xo
pub fn proto_desc__Int64Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:544:8.

### proto_descriptor__Int64Value {#proto_descriptor__Int64Value}

```xo
pub fn proto_descriptor__Int64Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:547:8.

### proto_message_name__Int64Value {#proto_message_name__Int64Value}

```xo
pub fn proto_message_name__Int64Value() -> Str
```

Defined at std/protowkt.xo#derive:548:8.

### proto_unmarshal_with__Int64Value {#proto_unmarshal_with__Int64Value}

```xo
pub fn proto_unmarshal_with__Int64Value(data: Bytes, o: protobuf.UnmarshalOptions) -> Int64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:549:8.

### proto_merge_from__Int64Value {#proto_merge_from__Int64Value}

```xo
pub fn proto_merge_from__Int64Value(dst: Int64Value, src: Int64Value) -> Int64Value
```

Defined at std/protowkt.xo#derive:550:8.

### proto_merge__Int64Value {#proto_merge__Int64Value}

```xo
pub fn proto_merge__Int64Value(r0: Int64Value, data: Bytes) -> Int64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:551:8.

### proto_mergedepth__Int64Value {#proto_mergedepth__Int64Value}

```xo
pub fn proto_mergedepth__Int64Value(r0: Int64Value, data: Bytes, d__: Int, du__: Bool) -> Int64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:552:8.

### proto_zero__UInt64Value {#proto_zero__UInt64Value}

```xo
pub fn proto_zero__UInt64Value() -> UInt64Value
```

Defined at std/protowkt.xo#derive:571:8.

### proto_sizes__UInt64Value {#proto_sizes__UInt64Value}

```xo
pub fn proto_sizes__UInt64Value(v: UInt64Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:572:8.

### proto_size__UInt64Value {#proto_size__UInt64Value}

```xo
pub fn proto_size__UInt64Value(v: UInt64Value) -> Int
```

Defined at std/protowkt.xo#derive:578:8.

### proto_csize__UInt64Value {#proto_csize__UInt64Value}

```xo
pub fn proto_csize__UInt64Value(v: UInt64Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:582:8.

### proto_write__UInt64Value {#proto_write__UInt64Value}

```xo
pub fn proto_write__UInt64Value(b0: BytesBuilder, v: UInt64Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:589:8.

### proto_cwrite__UInt64Value {#proto_cwrite__UInt64Value}

```xo
pub fn proto_cwrite__UInt64Value(b: BytesBuilder, v: UInt64Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:595:8.

### proto_kwrite__UInt64Value {#proto_kwrite__UInt64Value}

```xo
pub fn proto_kwrite__UInt64Value(b: BytesBuilder, key: Int, v: UInt64Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:600:8.

### proto_marshal__UInt64Value {#proto_marshal__UInt64Value}

```xo
pub fn proto_marshal__UInt64Value(v: UInt64Value) -> Bytes
```

Defined at std/protowkt.xo#derive:605:8.

### proto_unmarshal__UInt64Value {#proto_unmarshal__UInt64Value}

```xo
pub fn proto_unmarshal__UInt64Value(data: Bytes) -> UInt64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:611:8.

### proto_desc__UInt64Value {#proto_desc__UInt64Value}

```xo
pub fn proto_desc__UInt64Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:612:8.

### proto_descriptor__UInt64Value {#proto_descriptor__UInt64Value}

```xo
pub fn proto_descriptor__UInt64Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:615:8.

### proto_message_name__UInt64Value {#proto_message_name__UInt64Value}

```xo
pub fn proto_message_name__UInt64Value() -> Str
```

Defined at std/protowkt.xo#derive:616:8.

### proto_unmarshal_with__UInt64Value {#proto_unmarshal_with__UInt64Value}

```xo
pub fn proto_unmarshal_with__UInt64Value(data: Bytes, o: protobuf.UnmarshalOptions) -> UInt64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:617:8.

### proto_merge_from__UInt64Value {#proto_merge_from__UInt64Value}

```xo
pub fn proto_merge_from__UInt64Value(dst: UInt64Value, src: UInt64Value) -> UInt64Value
```

Defined at std/protowkt.xo#derive:618:8.

### proto_merge__UInt64Value {#proto_merge__UInt64Value}

```xo
pub fn proto_merge__UInt64Value(r0: UInt64Value, data: Bytes) -> UInt64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:619:8.

### proto_mergedepth__UInt64Value {#proto_mergedepth__UInt64Value}

```xo
pub fn proto_mergedepth__UInt64Value(r0: UInt64Value, data: Bytes, d__: Int, du__: Bool) -> UInt64Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:620:8.

### proto_zero__Int32Value {#proto_zero__Int32Value}

```xo
pub fn proto_zero__Int32Value() -> Int32Value
```

Defined at std/protowkt.xo#derive:639:8.

### proto_sizes__Int32Value {#proto_sizes__Int32Value}

```xo
pub fn proto_sizes__Int32Value(v: Int32Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:640:8.

### proto_size__Int32Value {#proto_size__Int32Value}

```xo
pub fn proto_size__Int32Value(v: Int32Value) -> Int
```

Defined at std/protowkt.xo#derive:646:8.

### proto_csize__Int32Value {#proto_csize__Int32Value}

```xo
pub fn proto_csize__Int32Value(v: Int32Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:650:8.

### proto_write__Int32Value {#proto_write__Int32Value}

```xo
pub fn proto_write__Int32Value(b0: BytesBuilder, v: Int32Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:657:8.

### proto_cwrite__Int32Value {#proto_cwrite__Int32Value}

```xo
pub fn proto_cwrite__Int32Value(b: BytesBuilder, v: Int32Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:663:8.

### proto_kwrite__Int32Value {#proto_kwrite__Int32Value}

```xo
pub fn proto_kwrite__Int32Value(b: BytesBuilder, key: Int, v: Int32Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:668:8.

### proto_marshal__Int32Value {#proto_marshal__Int32Value}

```xo
pub fn proto_marshal__Int32Value(v: Int32Value) -> Bytes
```

Defined at std/protowkt.xo#derive:673:8.

### proto_unmarshal__Int32Value {#proto_unmarshal__Int32Value}

```xo
pub fn proto_unmarshal__Int32Value(data: Bytes) -> Int32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:679:8.

### proto_desc__Int32Value {#proto_desc__Int32Value}

```xo
pub fn proto_desc__Int32Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:680:8.

### proto_descriptor__Int32Value {#proto_descriptor__Int32Value}

```xo
pub fn proto_descriptor__Int32Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:683:8.

### proto_message_name__Int32Value {#proto_message_name__Int32Value}

```xo
pub fn proto_message_name__Int32Value() -> Str
```

Defined at std/protowkt.xo#derive:684:8.

### proto_unmarshal_with__Int32Value {#proto_unmarshal_with__Int32Value}

```xo
pub fn proto_unmarshal_with__Int32Value(data: Bytes, o: protobuf.UnmarshalOptions) -> Int32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:685:8.

### proto_merge_from__Int32Value {#proto_merge_from__Int32Value}

```xo
pub fn proto_merge_from__Int32Value(dst: Int32Value, src: Int32Value) -> Int32Value
```

Defined at std/protowkt.xo#derive:686:8.

### proto_merge__Int32Value {#proto_merge__Int32Value}

```xo
pub fn proto_merge__Int32Value(r0: Int32Value, data: Bytes) -> Int32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:687:8.

### proto_mergedepth__Int32Value {#proto_mergedepth__Int32Value}

```xo
pub fn proto_mergedepth__Int32Value(r0: Int32Value, data: Bytes, d__: Int, du__: Bool) -> Int32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:688:8.

### proto_zero__UInt32Value {#proto_zero__UInt32Value}

```xo
pub fn proto_zero__UInt32Value() -> UInt32Value
```

Defined at std/protowkt.xo#derive:707:8.

### proto_sizes__UInt32Value {#proto_sizes__UInt32Value}

```xo
pub fn proto_sizes__UInt32Value(v: UInt32Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:708:8.

### proto_size__UInt32Value {#proto_size__UInt32Value}

```xo
pub fn proto_size__UInt32Value(v: UInt32Value) -> Int
```

Defined at std/protowkt.xo#derive:714:8.

### proto_csize__UInt32Value {#proto_csize__UInt32Value}

```xo
pub fn proto_csize__UInt32Value(v: UInt32Value, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:718:8.

### proto_write__UInt32Value {#proto_write__UInt32Value}

```xo
pub fn proto_write__UInt32Value(b0: BytesBuilder, v: UInt32Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:725:8.

### proto_cwrite__UInt32Value {#proto_cwrite__UInt32Value}

```xo
pub fn proto_cwrite__UInt32Value(b: BytesBuilder, v: UInt32Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:731:8.

### proto_kwrite__UInt32Value {#proto_kwrite__UInt32Value}

```xo
pub fn proto_kwrite__UInt32Value(b: BytesBuilder, key: Int, v: UInt32Value, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:736:8.

### proto_marshal__UInt32Value {#proto_marshal__UInt32Value}

```xo
pub fn proto_marshal__UInt32Value(v: UInt32Value) -> Bytes
```

Defined at std/protowkt.xo#derive:741:8.

### proto_unmarshal__UInt32Value {#proto_unmarshal__UInt32Value}

```xo
pub fn proto_unmarshal__UInt32Value(data: Bytes) -> UInt32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:747:8.

### proto_desc__UInt32Value {#proto_desc__UInt32Value}

```xo
pub fn proto_desc__UInt32Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:748:8.

### proto_descriptor__UInt32Value {#proto_descriptor__UInt32Value}

```xo
pub fn proto_descriptor__UInt32Value() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:751:8.

### proto_message_name__UInt32Value {#proto_message_name__UInt32Value}

```xo
pub fn proto_message_name__UInt32Value() -> Str
```

Defined at std/protowkt.xo#derive:752:8.

### proto_unmarshal_with__UInt32Value {#proto_unmarshal_with__UInt32Value}

```xo
pub fn proto_unmarshal_with__UInt32Value(data: Bytes, o: protobuf.UnmarshalOptions) -> UInt32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:753:8.

### proto_merge_from__UInt32Value {#proto_merge_from__UInt32Value}

```xo
pub fn proto_merge_from__UInt32Value(dst: UInt32Value, src: UInt32Value) -> UInt32Value
```

Defined at std/protowkt.xo#derive:754:8.

### proto_merge__UInt32Value {#proto_merge__UInt32Value}

```xo
pub fn proto_merge__UInt32Value(r0: UInt32Value, data: Bytes) -> UInt32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:755:8.

### proto_mergedepth__UInt32Value {#proto_mergedepth__UInt32Value}

```xo
pub fn proto_mergedepth__UInt32Value(r0: UInt32Value, data: Bytes, d__: Int, du__: Bool) -> UInt32Value ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:756:8.

### proto_zero__BoolValue {#proto_zero__BoolValue}

```xo
pub fn proto_zero__BoolValue() -> BoolValue
```

Defined at std/protowkt.xo#derive:775:8.

### proto_sizes__BoolValue {#proto_sizes__BoolValue}

```xo
pub fn proto_sizes__BoolValue(v: BoolValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:776:8.

### proto_size__BoolValue {#proto_size__BoolValue}

```xo
pub fn proto_size__BoolValue(v: BoolValue) -> Int
```

Defined at std/protowkt.xo#derive:782:8.

### proto_csize__BoolValue {#proto_csize__BoolValue}

```xo
pub fn proto_csize__BoolValue(v: BoolValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:786:8.

### proto_write__BoolValue {#proto_write__BoolValue}

```xo
pub fn proto_write__BoolValue(b0: BytesBuilder, v: BoolValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:793:8.

### proto_cwrite__BoolValue {#proto_cwrite__BoolValue}

```xo
pub fn proto_cwrite__BoolValue(b: BytesBuilder, v: BoolValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:799:8.

### proto_kwrite__BoolValue {#proto_kwrite__BoolValue}

```xo
pub fn proto_kwrite__BoolValue(b: BytesBuilder, key: Int, v: BoolValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:804:8.

### proto_marshal__BoolValue {#proto_marshal__BoolValue}

```xo
pub fn proto_marshal__BoolValue(v: BoolValue) -> Bytes
```

Defined at std/protowkt.xo#derive:809:8.

### proto_unmarshal__BoolValue {#proto_unmarshal__BoolValue}

```xo
pub fn proto_unmarshal__BoolValue(data: Bytes) -> BoolValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:815:8.

### proto_desc__BoolValue {#proto_desc__BoolValue}

```xo
pub fn proto_desc__BoolValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:816:8.

### proto_descriptor__BoolValue {#proto_descriptor__BoolValue}

```xo
pub fn proto_descriptor__BoolValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:819:8.

### proto_message_name__BoolValue {#proto_message_name__BoolValue}

```xo
pub fn proto_message_name__BoolValue() -> Str
```

Defined at std/protowkt.xo#derive:820:8.

### proto_unmarshal_with__BoolValue {#proto_unmarshal_with__BoolValue}

```xo
pub fn proto_unmarshal_with__BoolValue(data: Bytes, o: protobuf.UnmarshalOptions) -> BoolValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:821:8.

### proto_merge_from__BoolValue {#proto_merge_from__BoolValue}

```xo
pub fn proto_merge_from__BoolValue(dst: BoolValue, src: BoolValue) -> BoolValue
```

Defined at std/protowkt.xo#derive:822:8.

### proto_merge__BoolValue {#proto_merge__BoolValue}

```xo
pub fn proto_merge__BoolValue(r0: BoolValue, data: Bytes) -> BoolValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:823:8.

### proto_mergedepth__BoolValue {#proto_mergedepth__BoolValue}

```xo
pub fn proto_mergedepth__BoolValue(r0: BoolValue, data: Bytes, d__: Int, du__: Bool) -> BoolValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:824:8.

### proto_zero__StringValue {#proto_zero__StringValue}

```xo
pub fn proto_zero__StringValue() -> StringValue
```

Defined at std/protowkt.xo#derive:843:8.

### proto_sizes__StringValue {#proto_sizes__StringValue}

```xo
pub fn proto_sizes__StringValue(v: StringValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:844:8.

### proto_size__StringValue {#proto_size__StringValue}

```xo
pub fn proto_size__StringValue(v: StringValue) -> Int
```

Defined at std/protowkt.xo#derive:850:8.

### proto_csize__StringValue {#proto_csize__StringValue}

```xo
pub fn proto_csize__StringValue(v: StringValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:854:8.

### proto_write__StringValue {#proto_write__StringValue}

```xo
pub fn proto_write__StringValue(b0: BytesBuilder, v: StringValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:861:8.

### proto_cwrite__StringValue {#proto_cwrite__StringValue}

```xo
pub fn proto_cwrite__StringValue(b: BytesBuilder, v: StringValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:867:8.

### proto_kwrite__StringValue {#proto_kwrite__StringValue}

```xo
pub fn proto_kwrite__StringValue(b: BytesBuilder, key: Int, v: StringValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:872:8.

### proto_marshal__StringValue {#proto_marshal__StringValue}

```xo
pub fn proto_marshal__StringValue(v: StringValue) -> Bytes
```

Defined at std/protowkt.xo#derive:877:8.

### proto_unmarshal__StringValue {#proto_unmarshal__StringValue}

```xo
pub fn proto_unmarshal__StringValue(data: Bytes) -> StringValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:883:8.

### proto_desc__StringValue {#proto_desc__StringValue}

```xo
pub fn proto_desc__StringValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:884:8.

### proto_descriptor__StringValue {#proto_descriptor__StringValue}

```xo
pub fn proto_descriptor__StringValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:887:8.

### proto_message_name__StringValue {#proto_message_name__StringValue}

```xo
pub fn proto_message_name__StringValue() -> Str
```

Defined at std/protowkt.xo#derive:888:8.

### proto_unmarshal_with__StringValue {#proto_unmarshal_with__StringValue}

```xo
pub fn proto_unmarshal_with__StringValue(data: Bytes, o: protobuf.UnmarshalOptions) -> StringValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:889:8.

### proto_merge_from__StringValue {#proto_merge_from__StringValue}

```xo
pub fn proto_merge_from__StringValue(dst: StringValue, src: StringValue) -> StringValue
```

Defined at std/protowkt.xo#derive:890:8.

### proto_merge__StringValue {#proto_merge__StringValue}

```xo
pub fn proto_merge__StringValue(r0: StringValue, data: Bytes) -> StringValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:891:8.

### proto_mergedepth__StringValue {#proto_mergedepth__StringValue}

```xo
pub fn proto_mergedepth__StringValue(r0: StringValue, data: Bytes, d__: Int, du__: Bool) -> StringValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:892:8.

### proto_zero__BytesValue {#proto_zero__BytesValue}

```xo
pub fn proto_zero__BytesValue() -> BytesValue
```

Defined at std/protowkt.xo#derive:911:8.

### proto_sizes__BytesValue {#proto_sizes__BytesValue}

```xo
pub fn proto_sizes__BytesValue(v: BytesValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:912:8.

### proto_size__BytesValue {#proto_size__BytesValue}

```xo
pub fn proto_size__BytesValue(v: BytesValue) -> Int
```

Defined at std/protowkt.xo#derive:918:8.

### proto_csize__BytesValue {#proto_csize__BytesValue}

```xo
pub fn proto_csize__BytesValue(v: BytesValue, var sz__: List[Int]) -> Int
```

Defined at std/protowkt.xo#derive:922:8.

### proto_write__BytesValue {#proto_write__BytesValue}

```xo
pub fn proto_write__BytesValue(b0: BytesBuilder, v: BytesValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:929:8.

### proto_cwrite__BytesValue {#proto_cwrite__BytesValue}

```xo
pub fn proto_cwrite__BytesValue(b: BytesBuilder, v: BytesValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:935:8.

### proto_kwrite__BytesValue {#proto_kwrite__BytesValue}

```xo
pub fn proto_kwrite__BytesValue(b: BytesBuilder, key: Int, v: BytesValue, sz__: List[Int], var at__: Int) -> BytesBuilder
```

Defined at std/protowkt.xo#derive:940:8.

### proto_marshal__BytesValue {#proto_marshal__BytesValue}

```xo
pub fn proto_marshal__BytesValue(v: BytesValue) -> Bytes
```

Defined at std/protowkt.xo#derive:945:8.

### proto_unmarshal__BytesValue {#proto_unmarshal__BytesValue}

```xo
pub fn proto_unmarshal__BytesValue(data: Bytes) -> BytesValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:951:8.

### proto_desc__BytesValue {#proto_desc__BytesValue}

```xo
pub fn proto_desc__BytesValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:952:8.

### proto_descriptor__BytesValue {#proto_descriptor__BytesValue}

```xo
pub fn proto_descriptor__BytesValue() -> protobuf.MessageDesc
```

Defined at std/protowkt.xo#derive:955:8.

### proto_message_name__BytesValue {#proto_message_name__BytesValue}

```xo
pub fn proto_message_name__BytesValue() -> Str
```

Defined at std/protowkt.xo#derive:956:8.

### proto_unmarshal_with__BytesValue {#proto_unmarshal_with__BytesValue}

```xo
pub fn proto_unmarshal_with__BytesValue(data: Bytes, o: protobuf.UnmarshalOptions) -> BytesValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:957:8.

### proto_merge_from__BytesValue {#proto_merge_from__BytesValue}

```xo
pub fn proto_merge_from__BytesValue(dst: BytesValue, src: BytesValue) -> BytesValue
```

Defined at std/protowkt.xo#derive:958:8.

### proto_merge__BytesValue {#proto_merge__BytesValue}

```xo
pub fn proto_merge__BytesValue(r0: BytesValue, data: Bytes) -> BytesValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:959:8.

### proto_mergedepth__BytesValue {#proto_mergedepth__BytesValue}

```xo
pub fn proto_mergedepth__BytesValue(r0: BytesValue, data: Bytes, d__: Int, du__: Bool) -> BytesValue ! protobuf.ProtoErr
```

Defined at std/protowkt.xo#derive:960:8.
