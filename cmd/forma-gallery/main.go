// forma-gallery: every part of the kit on one page, in both themes and any primary colour: the
// reference the apps are checked against. go run ./cmd/forma-gallery, then http://localhost:5196
package main

import (
	"embed"
	"flag"
	"io/fs"
	"log"
	"net/http"

	"github.com/emdzej/forma"
)

//go:embed page
var page embed.FS

func main() {
	addr := flag.String("addr", "localhost:5196", "where to listen")
	flag.Parse()
	sub, _ := fs.Sub(page, "page")
	mux := http.NewServeMux()
	mux.Handle(forma.Prefix, forma.Handler())
	mux.Handle("/", http.FileServerFS(sub))
	log.Printf("forma gallery on http://%s", *addr)
	log.Fatal(http.ListenAndServe(*addr, mux))
}
