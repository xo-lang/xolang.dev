module example.com/report
edition preview

// the report generator makes no HTTP calls
deny example.com/report -> std/http
