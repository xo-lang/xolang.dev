---
title: "std/grpchealth"
linkTitle: "grpchealth"
description: "The gRPC health checking service, grpc.health.v1.Health: Check, List and Watch served on a grpc.Server with a status per service, and a client for the three."
toc: true
module: "std/grpchealth"
source: "https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo"
generated: "scripts/sync-content.py from `xo doc std/grpchealth`; edit the doc comments in the Xo repo, not this file"
---
## Index

- const [`CHECK`](#CHECK)
- const [`LIST`](#LIST)
- const [`WATCH`](#WATCH)
- const [`MAX_LIST`](#MAX_LIST)
- type [`ServingStatus`](#ServingStatus)
  - method [`ServingStatus.number`](#ServingStatus.number)
  - method [`ServingStatus.name`](#ServingStatus.name)
- type [`Watcher`](#Watcher)
- type [`State`](#State)
- type [`Health`](#Health)
  - method [`Health.set_serving_status`](#Health.set_serving_status)
  - method [`Health.shutdown`](#Health.shutdown)
  - method [`Health.resume`](#Health.resume)
  - method [`Health.check`](#Health.check)
  - method [`Health.list`](#Health.list)
  - method [`Health.register`](#Health.register)
- fn [`status_of`](#status_of)
- fn [`new`](#new)
- fn [`set_locked`](#set_locked)
- fn [`unmarshal_err`](#unmarshal_err)
- fn [`read_request`](#read_request)
- fn [`request`](#request)
- fn [`response`](#response)
- fn [`read_response`](#read_response)
- fn [`check`](#check)
- fn [`list`](#list)
- fn [`read_list`](#read_list)
- fn [`watch`](#watch)

## Constants

### CHECK {#CHECK}

```xo
pub const CHECK: Str = "/grpc.health.v1.Health/Check"
```

The full method names of the service.

[Source: `std/grpchealth.xo:13`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L13)

### LIST {#LIST}

```xo
pub const LIST: Str = "/grpc.health.v1.Health/List"
```

[Source: `std/grpchealth.xo:14`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L14)

### WATCH {#WATCH}

```xo
pub const WATCH: Str = "/grpc.health.v1.Health/Watch"
```

[Source: `std/grpchealth.xo:15`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L15)

### MAX_LIST {#MAX_LIST}

```xo
const MAX_LIST: Int = 100
```

grpc-go's maxAllowedServices: a List of more services is ResourceExhausted.

[Source: `std/grpchealth.xo:18`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L18)

## Types

### ServingStatus {#ServingStatus}

```xo
pub enum ServingStatus {
  Unknown
  Serving
  NotServing
  ServiceUnknown
  Other(n: Int)
}
```

A service's serving status (HealthCheckResponse.ServingStatus). `Other`
holds a number the enum does not name, as an open proto3 enum keeps it.

[Source: `std/grpchealth.xo:22`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L22)

#### ServingStatus.number {#ServingStatus.number}

```xo
pub fn (s: ServingStatus) number() -> Int
```

The status's number on the wire.

[Source: `std/grpchealth.xo:32`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L32)

#### ServingStatus.name {#ServingStatus.name}

```xo
pub fn (s: ServingStatus) name() -> Str
```

The enum value's name as grpc-go prints it (`SERVING`), the number for one it does not name.

[Source: `std/grpchealth.xo:54`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L54)

### Watcher {#Watcher}

```xo
struct Watcher {
  id: Int
  ch: Chan[Int]
}
```

[Source: `std/grpchealth.xo:64`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L64)

### State {#State}

```xo
struct State {
  shutdown: Bool
  statuses: Map[Str, Int]
  watchers: Map[Str, List[Watcher]]
  next: Int
}
```

[Source: `std/grpchealth.xo:69`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L69)

### Health {#Health}

```xo
pub struct Health {
  st: Mutex[State]
}
```

The health service's state: a status for each service ("" is the
server as a whole, SERVING from the start), shared by every copy.

[Source: `std/grpchealth.xo:78`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L78)

#### Health.set_serving_status {#Health.set_serving_status}

```xo
pub fn (h: Health) set_serving_status(service: Str, status: ServingStatus)
```

Sets service's status and tells its watchers. Ignored after `shutdown` until `resume`.

[Source: `std/grpchealth.xo:88`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L88)

#### Health.shutdown {#Health.shutdown}

```xo
pub fn (h: Health) shutdown()
```

Sets every service NOT_SERVING and ignores later `set_serving_status` calls until `resume`
(for a server going down: clients move to other backends).

[Source: `std/grpchealth.xo:107`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L107)

#### Health.resume {#Health.resume}

```xo
pub fn (h: Health) resume()
```

Sets every service SERVING and takes `set_serving_status` calls again.

[Source: `std/grpchealth.xo:117`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L117)

#### Health.check {#Health.check}

```xo
pub fn (h: Health) check(service: Str) -> ServingStatus ! grpc.Status
```

service's status, as Check answers it: `NotFound` "unknown service" for one never set.

[Source: `std/grpchealth.xo:127`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L127)

#### Health.list {#Health.list}

```xo
pub fn (h: Health) list() -> Map[Str, ServingStatus] ! grpc.Status
```

Every service's status, as List answers it: `ResourceExhausted` past 100 services.

[Source: `std/grpchealth.xo:135`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L135)

#### Health.register {#Health.register}

```xo
pub fn (h: Health) register(var s: grpc.Server) uses clock
```

Registers Check, List and Watch on s. Watch sends the service's status
at once (SERVICE_UNKNOWN for one never set) and then each change, until
the client goes. A watcher whose client went is dropped at the next
change of its service, when its send fails (grpc-go drops it when the
stream's context ends).

[Source: `std/grpchealth.xo:152`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L152)

## Functions

### status_of {#status_of}

```xo
pub fn status_of(n: Int) -> ServingStatus
```

The status of a wire number.

[Source: `std/grpchealth.xo:43`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L43)

### new {#new}

```xo
pub fn new() -> Health
```

A health service whose overall status ("") is SERVING (grpc-go's NewServer).

[Source: `std/grpchealth.xo:83`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L83)

### set_locked {#set_locked}

```xo
fn set_locked(var s: State, service: Str, n: Int)
```

[Source: `std/grpchealth.xo:96`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L96)

### unmarshal_err {#unmarshal_err}

```xo
fn unmarshal_err(e: protobuf.ProtoErr) -> grpc.Status
```

[Source: `std/grpchealth.xo:220`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L220)

### read_request {#read_request}

```xo
fn read_request(req: Bytes) -> Str ! grpc.Status
```

HealthCheckRequest's service (field 1, the last one on the wire wins).

[Source: `std/grpchealth.xo:225`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L225)

### request {#request}

```xo
fn request(service: Str) -> Bytes
```

[Source: `std/grpchealth.xo:242`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L242)

### response {#response}

```xo
fn response(n: Int) -> Bytes
```

HealthCheckResponse with status n (proto3: UNKNOWN is left out).

[Source: `std/grpchealth.xo:249`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L249)

### read_response {#read_response}

```xo
fn read_response(b: Bytes) -> ServingStatus ! grpc.Status
```

The status in a HealthCheckResponse (the last field 1 wins).

[Source: `std/grpchealth.xo:256`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L256)

### check {#check}

```xo
pub fn check(c: grpc.Client, service: Str, timeout: Duration? = None) -> ServingStatus ! grpc.Status uses net.dial
```

Asks the server for service's status ("" for the server as a whole).

[Source: `std/grpchealth.xo:271`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L271)

### list {#list}

```xo
pub fn list(c: grpc.Client, timeout: Duration? = None) -> Map[Str, ServingStatus] ! grpc.Status uses net.dial
```

Asks the server for every service's status.

[Source: `std/grpchealth.xo:276`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L276)

### read_list {#read_list}

```xo
fn read_list(b: Bytes) -> Map[Str, ServingStatus] ! grpc.Status
```

The statuses in a HealthListResponse: a map field, its entries' keys
checked as UTF-8 and its values read as HealthCheckResponses (the last
entry of a key wins).

[Source: `std/grpchealth.xo:283`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L283)

### watch {#watch}

```xo
pub fn watch[fx: Effects](c: grpc.Client, service: Str, f: fn(ServingStatus) -> Bool uses fx) -> () ! grpc.Status uses (fx, net.dial)
```

Watches service: f gets the status at once and then each change, and
returns false to stop watching (the call ends OK). The server's end of
the stream is its status as an error.

[Source: `std/grpchealth.xo:318`](https://github.com/xo-lang/xo/blob/main/std/grpchealth.xo#L318)
