// Package forma serves the forma UI kit: the tokens and the parts as plain CSS (css/), the fonts
// (Inter, JetBrains Mono), the framework-free scripts (js/: the theme before paint, the words, Markdown)
// and the Preact binding (preact/: Preact with htm, no build step). An app mounts Handler under Prefix
// and its pages load /kit/css/forma.css, /kit/js/theme.js and import /kit/preact/kit.js.
//
// Nothing in it is secret: it's served to anyone, signed in or not.
package forma

import (
	"embed"
	"io/fs"
	"net/http"
	"strings"
)

//go:embed css fonts js preact
var files embed.FS

// Prefix: where every page finds the kit.
const Prefix = "/kit/"

// FS: the kit's files (css/, fonts/, js/, preact/), for an app that serves them with its own.
func FS() fs.FS { return files }

// Handler: the kit's files under Prefix (no directory listings, no tests).
func Handler() http.Handler { return Serve(files) }

// Serve: any such files under Prefix, the way Handler serves the kit's (an app's own over the kit's,
// put together with Overlay).
func Serve(fsys fs.FS) http.Handler {
	srv := http.StripPrefix(strings.TrimSuffix(Prefix, "/"), http.FileServerFS(fsys))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasSuffix(r.URL.Path, "/") || strings.HasSuffix(r.URL.Path, ".test.mjs") {
			http.NotFound(w, r)
			return
		}
		h := w.Header()
		h.Set("Cache-Control", "no-cache")
		h.Set("X-Content-Type-Options", "nosniff")
		srv.ServeHTTP(w, r)
	})
}

// Overlay: the files of each in turn, the first that has a name winning (an app's own files first,
// then FS()).
func Overlay(layers ...fs.FS) fs.FS { return overlay(layers) }

type overlay []fs.FS

func (o overlay) Open(name string) (fs.File, error) {
	var first error
	for _, l := range o {
		f, err := l.Open(name)
		if err == nil {
			return f, nil
		}
		if first == nil {
			first = err
		}
	}
	return nil, first
}
