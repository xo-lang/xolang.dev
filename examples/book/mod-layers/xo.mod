module example.com/notes
edition preview

// domain is the core: it imports std alone, nothing of this module.
deny example.com/notes/domain -> example.com/notes/...
// no package of this module makes HTTP calls
deny example.com/notes/... -> std/http
