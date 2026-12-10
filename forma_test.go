package forma

import (
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"testing/fstest"
)

func TestHandler(t *testing.T) {
	srv := httptest.NewServer(Handler())
	defer srv.Close()
	for path, want := range map[string]string{
		"/kit/css/forma.css": "@import url(tokens.css)", "/kit/css/tokens.css": "--primary-hi",
		"/kit/preact/kit.js": "export function AppBar", "/kit/js/theme.js": "data-theme", "/kit/js/i18n.js": "export function words",
		"/kit/js/md.js": "const MD", "/kit/preact/vendor/preact.js": "", "/kit/fonts/inter-latin-wght-normal.woff2": "",
	} {
		res, err := http.Get(srv.URL + path)
		if err != nil {
			t.Fatal(err)
		}
		b, _ := io.ReadAll(res.Body)
		res.Body.Close()
		if res.StatusCode != 200 || !strings.Contains(string(b), want) || res.Header.Get("X-Content-Type-Options") != "nosniff" {
			t.Errorf("%s: %d %.60q", path, res.StatusCode, b)
		}
	}
	for _, path := range []string{"/kit/", "/kit/js/", "/kit/js/md.test.mjs", "/kit/nothing.js"} {
		res, _ := http.Get(srv.URL + path)
		res.Body.Close()
		if res.StatusCode != 404 {
			t.Errorf("%s: %d", path, res.StatusCode)
		}
	}
}

func TestOverlay(t *testing.T) {
	own := fstest.MapFS{"help.js": {Data: []byte("mine")}, "css/forma.css": {Data: []byte("over")}}
	srv := httptest.NewServer(Serve(Overlay(own, FS())))
	defer srv.Close()
	for path, want := range map[string]string{"/kit/help.js": "mine", "/kit/css/forma.css": "over", "/kit/css/tokens.css": "--page"} {
		res, _ := http.Get(srv.URL + path)
		b, _ := io.ReadAll(res.Body)
		res.Body.Close()
		if res.StatusCode != 200 || !strings.Contains(string(b), want) {
			t.Errorf("%s: %d %.40q", path, res.StatusCode, b)
		}
	}
}
