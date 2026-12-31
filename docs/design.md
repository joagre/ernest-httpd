# Design

How the program is arranged, stated as rules: its processes and what each owns, its types, what each module owns, and the glossary of its names. This is the program's normative document; where the code and this differ, this is corrected first, then the log, then the code (CLAUDE.md, *Who decides*). Each section has a test whose comment names it, `// design §n: ...`, and every `design §n` in a module's comment names a section; `make test` holds both.

## 1. What the program does

ernest_httpd serves one static site, the files under a root, and, where its configuration has a `shell`, one WebSocket per visitor that connects a terminal in the browser to a program on the server; ernest-lang.org is one site it serves, its program `ern shell` in a container. It implements what that needs of HTTP/1.1 and WebSocket, and nothing more. It is configured by one file, §4, runs as §2 says, and serves the site, §5 to §9, the shell, §10 to §12, and the shell's client, §14; §13 is its deployment. It leaves out of HTTP/1.1 a request's body, chunked responses, ranges, `ETag`, `Cache-Control` but for the client's, content negotiation, compression, trailers and every version but 1.0 and 1.1, §6; and of WebSocket its extensions and its subprotocols, §10.

**What a release keeps.** From 1.0.0 on, a release keeps these as every earlier release with the same major number has them (report §11.9):

- Each member of the configuration, §4, keeps its name and its meaning. A member added is optional. A value that was taken is refused only where the server under it never did what the member says, or lost or exposed something, and the release's note in `CHANGES.md` names it.
- The command line, §2, §13, and the client's interface, §14, stay, and a release may add to each.
- The `listening on` line, §2, and the line of the access log, §8, stay as they are, and nothing is added to either.
- The statuses 1, 2 and 127 keep their meanings, §2, §13, and the program ends in order at the host's termination signal, §2.
- A pair written over a `tls` listener's files is served with no restart, §2, and the access log is rotated by a rename, §8.
- `make install` puts the launcher in `PREFIX/bin/ernest_httpd`, §13.

Nothing else is promised: not the wording of an error, nor the smoke test and the other files of an installation, nor what the modules export, nor which release of Ernest 1.x the program needs.

## 2. Processes

The program's processes, each with what it owns; a process is spawned by the one that holds its address. A socket is read by one process and written by one, the same process or, a shell's, its reader and the shell, and is closed by the process that holds it once no call on it is under way, or ends with the process that owns it. A close, `Tcp.close`, answers once what the socket holds, and over TLS the record that ends the connection, are with the kernel or dropped, as E.18 bounds it; every socket the program ends but those §7's end kills it so closes, so that the caps count a connection until its close has answered.

**The entry process** runs `ErnestHttpd.main`. It takes one argument, the configuration's path, and refuses another count, an empty word, or a word that begins with `-`, with the line `usage: ernest_httpd [--config-dir dir] config.json` on standard error and the status 2. It reads the configuration within 5000 milliseconds, `Config.read`, §4, and refuses it with the path, `: ` and `Config.errorText` on standard error and the status 1. These two refusals are written by `Io.printlnError`, and every other line the server says on standard error by `Io.log`, its time first where Ernest's own lines carry one (report Appendix E.1, §11.2).

It then makes the site, §5, starts the access log, §8, and the sessions where the configuration has a `shell`, §12, and for each listener of the configuration, in its order, listens, `Tcp.listen` for a `plain` or a `redirect` listener and `Tcp.listenTls` with its certificate and its key for a `tls` one, prints a line of `listening on `, the address, one that holds `:` in brackets, `[::1]`, `:`, the port it got, ` (`, the listener's kind and `)`, `listening on 127.0.0.1:8080 (plain)`, `Tcp.port`, on standard output, and spawns the listener process, §7, monitored, with the server its connections share, §6: the configuration, the site, the access log's address, the sessions where there are any and, for a `redirect` listener, its challenge site, §9.

A listen or a port that fails is said on standard error as `cannot listen on `, the address so written, `:`, the port, `: ` and the error as `Io.errorText` writes it, `cannot listen on 127.0.0.1:8080: address already in use`, `Io.Denied` on a port below 1024 followed by `: a port below 1024 needs CAP_NET_BIND_SERVICE`, and ends the program with the status 1. It then subscribes to the program's end, `Os.subscribeTermination`, and waits.

Each handshake on a `tls` listener reads the certificate and the key again, so that a pair written over the files is served from the next handshake on, with no restart (report Appendix E.18). A pair so read is not checked, as `Tcp.listenTls` checks one at the start. A file that cannot be read or is refused fails the handshake, and the connection says it, §6. A certificate and a key that are not a pair fail it too, and the server writes no line of it.

**The end.** Told of the program's end, the entry process stops the sessions where it started them, `Sessions.Stop`, which closes every attached shell with 1001 and ends every session; then tells each listener process to stop, `Listener.Stop`, which closes every shell left with 1001, and waits for each to end; then has the access log write what it holds, `AccessLog.Flush`; and answers the end's reply. The sessions and the log answer and live on, so the entry process waits for the answer of each, or for its end where it has ended or ends before it answers, whichever comes, with no time of its own. Each wait runs in a process of its own, `Process.run` (report Appendix E.21), so that what comes second of the two reaches no mailbox.

The end waits for no response's last bytes: what the kernel holds for a socket when the program ends reaches its client, and what the host holds beyond it is dropped (report §8.6, Appendix E.18).

A listener, the access log or the sessions that ends before the end was told is a failure of the program: the entry process, which monitors each, says `a listener ended: `, `the access log ended: ` or `the sessions ended: ` and the reason as `Io.show` writes it on standard error; then it stops the others and has the log, where it runs, write what it holds, as at the end, and ends the program with the status 1.

**A listener** is one process for each listener of the configuration, §7, with an acceptor process of its own; the listener owns the count of its connections and closes the listening socket at the end, the entry process opened and owns the socket, and the acceptor alone calls `Tcp.accept` on it. **A connection** is one process for each socket a listener accepted, §6, which owns the socket. **The access log** is one process, §8, which owns the lines waiting to be written.

**The sessions** are one process, §12, where the configuration has a `shell`, which owns the sessions by their cookies, their count, the visitors' starts and the attaches that wait for a session's end. **A session** is one process for each cookie whose program runs, §12, spawned by the sessions, which owns the program under its terminal, `Os.startTerminal`, its deadline and the shell attached to it, and reads the terminal through a reader process of its own, which alone calls `Os.readForever`, and writes the keys to it through a writer process of its own, which alone calls `Os.write`. **A shell** is a connection's process after an upgrade, §11, which owns the socket and writes it, and reads it through a reader process of its own, which alone calls `Tcp.read`.

A session owns its reader and its writer, and a shell its reader: each is started by `Process.spawnOwned`, and so ends with its owner (report Appendix E.21). A reader is ended, `kill`, before what it reads is closed.

```
type ErnestHttpd.MainMsg = Terminated(Reply(Unit)) | ListenerEnded(Down) | LogEnded(Down) | SessionsEnded(Down)
```

## 3. Modules

Each module has one job, which its doc block states. The entry module stands at `src/ernest_httpd.ern`, and every other under `src/ernest_httpd/`, in the namespace `ErnestHttpd`, so that the archive can be a dependency (report §11.9); the design names a module as the program's code writes it, by its last segment.

| Module | File | Owns |
|---|---|---|
| `ErnestHttpd` | `src/ernest_httpd.ern` | the entry point: the program's start and its end, §2 |
| `Config` | `src/ernest_httpd/config.ern` | the configuration: the file read into the record of §4, and every rule of §4 checked; and the host an authority names, `Config.host`, by which §4, §6 and §9 read hosts |
| `Static` | `src/ernest_httpd/static.ern` | a request for a file to its response, §5 |
| `Connection` | `src/ernest_httpd/connection.ern` | a socket's life: each request read, checked, served and answered, and its line told to the log, §6 |
| `Hosts` | `src/ernest_httpd/hosts.ern` | a request's host and what it decides before the site: the canonical host served, a redirect host and the redirect listener answered 301, a host that is neither 421, and the ACME challenge served, §9 |
| `Remote` | `src/ernest_httpd/remote.ern` | the address a remote address is counted under, `Remote.counted`, by which §7 and §12 count |
| `Listener` | `src/ernest_httpd/listener.ern` | the connections of one listening socket: accepted within the caps, each in a process of its own, and closed in order at the end, §7 |
| `AccessLog` | `src/ernest_httpd/access_log.ern` | the access log: each response a line of Common Log Format, appended by the file's path in batches, §8 |
| `WebSocket` | `src/ernest_httpd/web_socket.ern` | RFC 6455's frames and its accept value: messages decoded from bytes and encoded to frames, knowing no socket, §10 |
| `Shell` | `src/ernest_httpd/shell.ern` | a shell's life: the upgrade's handshake, and after the 101 the socket read through its reader, the session attached at the page's first resize, and the terminal's bytes and the messages carried both ways, §11 |
| `Sessions` | `src/ernest_httpd/sessions.ern` | the sessions by cookie: a shell's attach passed to its session or a session started within the caps, and every session ended at the stop, §12 |
| `Session` | `src/ernest_httpd/session.ern` | one session: its program under a terminal, read through its reader while a shell is attached, its deadline, and its end with a close code, §12 |
| `Smoke` | `src/ernest_httpd/smoke.ern` | the smoke test: the checks run against a deployed site, the shell's where its configuration has a `shell`, each said on standard output, and run by the end-to-end test against the example site, and what the checks and the tests speak with, §13 |
| `Client` | `src/ernest_httpd/client.ern` | the client: the module served at `shell.client`, the limits at its head, and its test in a browser, §14 |

## 4. The configuration

The configuration is one JSON file, RFC 8259, read through `Json` at the program's start into the record `Config`, and read no more while the program runs: a change of the file is a restart. `Config.read(path, ms)` reads the file and answers the record, or the first rule the file breaks; `Config.parse(text)` reads the text alone and checks no rule of the file system's. A relative path the file names, the root's, a listener's or the log's, names a file under the program's working directory, as Appendix E.14 reads one.

```
type Config = Config(listeners : List(Listener), root : Path, canonicalHost : String,
  redirectHosts : List(String), timeouts : Timeouts, limits : Limits,
  contentTypes : Map(String, String), headers : List(Http.Header), accessLog : Path,
  shell : Option(Shell))
type Listener = Listener(kind : Kind, address : String, port : Int)
type Kind = Plain | Tls(certificate : Path, key : Path) | Redirect(acmeChallenge : Path)
type Timeouts = Timeouts(head : Int, idle : Int, write : Int, file : Int) // milliseconds
type Limits = Limits(requestLine : Int, headers : Int, connections : Int,
  connectionsPerAddress : Int) // bytes, bytes, counts
type Shell = Shell(path : String, client : String, origins : List(String), command : List(String),
  mostAtOnce : Int, perAddress : Int, starts : Starts, lifetime : Int, warning : Int, messageLimit : Int, hangup : Int)
type Starts = Starts(count : Int, within : Int) // within in milliseconds
type Error = Unreadable(Io.Error) | NotJson(Json.Error) | Invalid(field : String, rule : String, value : Option(String))
Config.read : (Path, Int) -> Either(Error, Config) // the file read within the milliseconds, each rule checked
Config.parse : (String) -> Either(Error, Config) // the text read, every rule but the file system's checked
Config.errorText : (Error) -> String // the error in words, the field first for an Invalid
Config.host : (String) -> Option(String) // the host Uri.parseAuthority reads, as Uri.Authority holds it; None for a text that is no authority or names userinfo
```

**The file.** The file is one object whose members are the fields of the table, each required but `shell`, and no other; a text whose value is no object breaks `be an object`, its field named `the configuration`. A field that is absent breaks the rule `is required`, and a member of no field breaks the rule `is no field of` and the object's name: `the configuration` at the top, `a plain listener` for a listener with its kind named, and otherwise the object's field, `timeouts`. A field whose value is not what the table says breaks the rule naming it, `be a string`, `be an integer`, `be an array` or `be an object`; an array's elements are so held one by one, indexed from 0, `redirect-hosts[1]`, and the members of an object of strings, each by its name as `Json.encode` writes it, `content-types[".md"]`.

A string of the file, a member's name among them, breaks `hold no control character` where it holds one, U+0000 to U+001F or U+007F. `headers` is read into `List(Http.Header)` in the order of the names' code points, and `content-types` into a `Map` from each extension, in ASCII lower case, to its type.

| Field | Value | Rule |
|---|---|---|
| `listeners` | an array of objects | `not be empty` |
| `listeners[i].kind` | a string | `be one of plain, tls and redirect` |
| `listeners[i].address` | a string, an address or a name, which `Tcp.listen` looks up (E.18); an IPv6 address stands without brackets, `::1` | `not be empty` |
| `listeners[i].port` | an integer | `be 0 to 65535` |
| `listeners[i].certificate`, `listeners[i].key` | strings, paths, with `"tls"` alone | `name a regular file`; the certificate also `be readable`, which `read` reads it whole to check; the key also `be readable by the program's user alone`: its user is the program's and its mode has the bit `0o400` and none of the bits `0o077`; a key that is not the certificate's is refused as its listener starts, §2, `Tcp.listenTls` answering `key.pem: not the certificate's key` (E.18); the key also `not stand under root` and `not stand under what acme-challenge serves` |
| `listeners[i].acme-challenge` | a string, a path, with `"redirect"` alone | `name a directory` |
| `root` | a string, a path | `name a directory` |
| `canonical-host` | a string | `not be empty`, and `be a host, with or without a port`: a text `Config.host` reads, its host not empty and holding no `%`, its port, where it has one, 1 to 65535 |
| `redirect-hosts` | an array of strings | each `not be empty`, `be a host, with or without a port`, as `canonical-host`, and `not be the canonical host`, compared as §9 compares hosts |
| `timeouts.head`, `timeouts.idle`, `timeouts.write`, `timeouts.file` | integers, milliseconds: a request's head, an idle connection, a write, a file's piece among them, and a read or an append of the file system, a file's piece among them | each `be above 0` |
| `limits.request-line`, `limits.headers` | integers, bytes: the request line, and each header's line too, the line's end counted, and the headers together | each `be above 0` |
| `limits.connections`, `limits.connections-per-address` | integers, counts: the connections open on one listener, and those of them from one counted address, §7 | each `be above 0` |
| `content-types` | an object of strings | each name `be a dot and an extension`, `.wasm`, the extension not empty and holding neither a dot nor `/`, and `not name an extension twice, whatever its case`; each value `not be empty` |
| `headers` | an object of strings | each name `be a token`, RFC 9110's: letters, digits and ``!#$%&'*+-.^_`|~``, and `be none of Allow, Cache-Control, Connection, Content-Length, Content-Type, Date, Last-Modified, Location, Sec-WebSocket-Accept, Sec-WebSocket-Version, Set-Cookie, Transfer-Encoding and Upgrade`, compared in ASCII case, which the server writes itself, and `not name a header twice, whatever its case` |
| `access-log` | a string, a path | `not be empty`, `stand in a directory that exists`, `name no directory`, as a path that ends in `/` does, `name neither a named pipe nor a socket`, which `Fs.append` refuses, `not stand under root`, `not stand under what acme-challenge serves`, and `not be a listener's certificate or key` |
| `shell` | an object, or absent where no WebSocket is served | |
| `shell.path` | a string, the WebSocket's path, §11 | `begin with /` and `hold only ASCII letters, digits and - . _ ~ ! $ & ' ( ) * + , ; = : @ /` |
| `shell.client` | a string, the client's path, §14 | `begin with /` and `hold only ASCII letters, digits and - . _ ~ ! $ & ' ( ) * + , ; = : @ /`, as `shell.path`, and `not be shell.path` |
| `shell.origins` | an array of strings, each as a browser writes `Origin`: `http://` or `https://`, then a host with or without a port that `Config.host` reads, in lower case and holding no `%`, its port, where it has one, 1 to 65535 and not its scheme's own, 80 for `http` and 443 for `https`, and nothing after it | `not be empty`; each `be an origin as a browser writes it, http:// or https://, a host in lower case, a port where it is not the scheme's own, and nothing after` |
| `shell.command` | an array of strings: the program a session runs and its arguments, §12 | `not be empty`; the first is the program, and `not be empty` |
| `shell.most-at-once` | an integer, a count: the sessions that live at once, §12 | `be above 0` |
| `shell.per-address` | an integer, a count: the sessions one counted address may have started, §12 | `be above 0` |
| `shell.starts.count`, `shell.starts.within` | integers, a count and milliseconds: the sessions one counted address may start within that time, §12 | each `be above 0` |
| `shell.lifetime`, `shell.warning`, `shell.message-limit` | integers, milliseconds, milliseconds and bytes: how long a session lasts after its last key, extension or attach, how long before its end its page is warned, §12, and the most bytes of a client's message, §11, and of the keys held for a program, §12 | each `be above 0`, and the warning `be a multiple of 1000` and `be at most half the lifetime` |
| `shell.hangup` | an integer, milliseconds: what a program has to exit after its terminal is hung up | `be above 0` |

A field that breaks a rule is answered as `Invalid`, its `field` the field's name from the file's top, `listeners[0].port`, and its `rule` the rule's text as the table writes it. An object's member whose name holds a control character is answered first, `hold no control character` with the object's field, `the configuration` at the top, and the name as its value; then its members of no field, the first by its name's code points, a listener's after its kind; then the fields are checked in the table's order, a row's rules in the order it writes them, an array's elements in theirs and an object of strings' members by their names' code points, each name before its value, of two names that differ in case alone the second refused, each string's control characters before its rule, and the first rule broken is answered.

`read` checks the rules of the file system's after every other, in the table's order. Three of them compare two paths as text, each made absolute from the working directory and its `.` and `..` resolved, and follow no link: `not stand under root`; `not stand under what acme-challenge serves`, which is `.well-known/acme-challenge` below any listener's `acme-challenge`, §9; and `not be a listener's certificate or key`. The kind of what `access-log` names is read with links followed, and a path that names nothing yet, or whose kind the file system does not tell, breaks neither rule on it.

**The errors.** `read` answers `Unreadable(error)` where the file cannot be read, `Io.NotUtf8` among them, and `NotJson(error)` where its text is not one JSON value or names a member twice in one object. A byte-order mark at the text's start is passed over, as `Json.parse` passes over one (Appendix G.6).

`errorText(error)` writes `Unreadable` as `cannot read the file: ` and the error as `Io.errorText` writes it, `cannot read the file: not UTF-8` for `Io.NotUtf8`, and `NotJson` as `is not JSON: ` and the error as `Json.errorText` writes it, `is not JSON: unexpected "o" at line 1, column 2`, but `RepeatedMember` as `Json.errorText` writes it alone, `the member "root" named again at line 1, column 18`.

An `Invalid`'s `value` is the value refused, a member's name where the rule is the name's, as `Json.encode` writes it, and U+007F, which it writes bare, as `\u007f`; it is `None` where the rule is `is required` or `is no field of`, which no value breaks. `errorText` writes `Invalid` as the field, a space, `must`, a space, the rule, `: ` and the value, `listeners[0].port must be 0 to 65535: 70000`, `root must name a directory: "/srv/site"`, and one with no value as the field, a space and the rule, `root is required`, `roots is no field of the configuration`.

## 5. The static site

`Static.serve(site, request, ms)` answers the response and its body for a request, whatever its method and target; the site is `Static.site(root, contentTypes)`. A body is in hand, `Whole`, or is a file larger than a piece, `Static.piece` bytes, `Pieces`: its first piece in hand, and the file, open, that the connection reads the rest of and closes, §6. The response is of HTTP/1.1 and carries the headers this section names and no other: `Date` and the configuration's `headers` are added by the connection that writes it. `ms` bounds each call of the file system.

```
type Site = Site(root : Path, contentTypes : Map(String, String))
type Body = Whole(Bytes) | Pieces(first : Bytes, file : Address(Fs.FileMsg), path : Path, size : Int) // the bytes in hand; a file's first piece, the file open, its path and its size
type alias Response = #(Http.Response, Body) // a response and its body
Static.piece : Int // 65536, the bytes a file is read and written in
Static.site : (Path, Map(String, String)) -> Site // the root, and the built-in table extended by the map, whose extensions are given in ASCII lower case and which wins for a shared extension
Static.contentTypes : Map(String, String) // the built-in table
Static.serve : (Site, Http.Request, Int) -> Response // the response and its body
Static.error : (Site, Int, Int) -> Response // the response of the status, its body the error's
Static.methodNotAllowed : Response // a method other than GET and HEAD answered: 405 with Allow: GET, HEAD, its body the error's
Static.withoutBody : (Response) -> Response // a HEAD's response of a GET's
Static.withoutBodyForHead : (Response, Http.Request) -> Response // withoutBody's where the request is a HEAD, and the response as it is otherwise
Static.pathAndQuery : (Http.Request) -> Option(String) // the target's path and query as `Http.target` reads them; None for a target of another form
Static.pathLine : (Path, String) -> String // the line a file's failure is said in: the path, its characters that turn or break a line written as *The errors* writes them, `: ` and the text
```

**The method.** `GET` and `HEAD` are served; any other method answers 405 with `Allow: GET, HEAD`, `methodNotAllowed`. A `HEAD` request's response is the `GET`'s with its body dropped and, but for a 304, `Content-Length` the body's size, a file's size for `Pieces`, as `withoutBody` makes it, its body `Whole` and empty. `withoutBody` closes a `Pieces` body's file.

**The path.** The target is read by `Http.target`, `Http`'s design §6, in origin form, a reference with no scheme and no authority whose path begins with `/`, or in absolute form, a reference with a scheme and an authority that names no userinfo; its path, `/` where it is empty, is the path, and its query is ignored, each as `Http.target` reads it, with the characters `Http`'s design §6 names percent-encoded. A target `Http.target` reads as none, and a reference of another form, answers 400. `pathAndQuery` answers the path and, where the target has a query, `?` and the query, as `Http.target` reads them, and `None` for a target of another form.

The path is placed under the root by `Http.filePath`, `Http`'s design §6, which drops its empty segments and percent-decodes each, G.12: a segment that holds `/`, written `%2F` in either case, or U+0000, that is not UTF-8, or that is `.` or `..`, answers 400. Of the segments it places, one that holds a control character, U+0001 to U+001F or U+007F, then answers 400, and otherwise one beginning with `.` answers 404. A path that ends in `/`, or has no segments, asks for a directory.

**The file.** The segments name a path under the root, links followed, one that leads out of the root among them. One that leads nowhere, through a regular file or a loop of links among them, or with a name longer than the host holds, or longer as a whole, `Io.NameTooLong` (report Appendix E.17), answers 404. One that leads to a directory and did not ask for one answers 301 with no body and `Location` the path, its leading `/`s made one, with `/` appended, then `?` and the query where the target has one. A directory asked for is served as its `index.html`, and answers 404 where that is no regular file. A regular file is served where the path did not ask for a directory; anything else answers 404.

**The response.** A file is served with the status 200, `Content-Type` from the site's table by the file's extension with its dot, in ASCII lower case, `application/octet-stream` where the table has none, `Last-Modified` the file's modification time as RFC 9110's date, and the file as the body: where its size is at most a piece, its bytes to that size, `Whole`, and otherwise its first piece, `Pieces` with the open file, its path and that size, and `Content-Length` that size. Where the request carries no `If-None-Match` and an `If-Modified-Since` that `Http.parseDate` reads, and the file was modified at or before that time, it answers 304 with no body and no header of this section's.

**The open file.** The file is opened by `Fs.open`, and one gone or no regular file at its open, as one replaced since its stat may be, answers 404. Its size and modification time are those `Fs.statOpen` reads of the file opened, whatever its path names later. It is read by `Fs.readAt` from 0. `serve` closes each file it opens before it answers, but a `Pieces` body's.

**The errors.** An error's body is plain text, `text/plain; charset=utf-8`: the status, its phrase and a line feed, `404 Not Found`, the phrase `Http.reason`'s, as the status line's is. A 404 answers the root's `404.html` instead, as `text/html; charset=utf-8`, where that is a regular file. A file the file system refuses to describe or to read, or does not answer within `ms`, the root's `404.html` among them, answers 500, said on standard error as a line of the path, `: `, and the error as `Io.errorText` writes it, the path's control characters, format characters and line and paragraph separators, each written as its bytes in UTF-8, `\xHH`, as `ern` writes them in a path (report §2.1, §11).

**The table.** The built-in content types, by extension:

| Extension | Content type |
|---|---|
| `.html` | `text/html; charset=utf-8` |
| `.css` | `text/css; charset=utf-8` |
| `.js` | `text/javascript; charset=utf-8` |
| `.json` | `application/json` |
| `.svg` | `image/svg+xml` |
| `.png` | `image/png` |
| `.jpg` | `image/jpeg` |
| `.jpeg` | `image/jpeg` |
| `.gif` | `image/gif` |
| `.webp` | `image/webp` |
| `.ico` | `image/x-icon` |
| `.woff2` | `font/woff2` |
| `.txt` | `text/plain; charset=utf-8` |
| `.xml` | `application/xml` |
| `.wasm` | `application/wasm` |
| `.pdf` | `application/pdf` |

## 6. The connection

`Connection.serve(socket, server, listener)` is a connection's life, run in the process that owns the socket: it reads one request at a time, in the order they come, answers each before it reads the next, tells the listener at `listener` what §7 needs, and returns when the connection closes. `server` is what every connection of a listener shares. The connection first asks for its remote address, `Tcp.remote`'s host, which the host cannot tell once the connection has closed (E.18). Such a connection is read once and closed, without a response, and without a line but the failed handshake's below.

On a `tls` listener the first read runs the handshake, within the idle deadline, the first read's, as E.18 has it, and a handshake that fails ends the connection as a read that fails does. Where it fails over the listener's own certificate or key, `Io.BadFile(text)`, the connection first says a line on standard error, `a handshake failed: ` and the text, `a handshake failed: /etc/site/key.pem: permission denied`; no other failed handshake is said.

```
type Server = Server(config : Config.Config, site : Static.Site, challenge : Option(Static.Site),
  log : Address(AccessLog.LogMsg), sessions : Option(Sessions.Sessions))
  // the challenge site on a redirect listener, §9, None on another; the sessions where the configuration has a shell, §12
type Told = Upgraded(Address(Shell.ShellMsg)) // what a connection tells its listener, §7
Connection.serve : (Address(Tcp.SocketMsg), Server, Address(Told)) -> Unit receiving Shell.ShellMsg // the shell's mailbox, §11, run in the connection's process
```

**Reading.** Where nothing has come past the last head, or an empty line alone, the connection waits for more bytes within the idle deadline, `timeouts.idle`, and closes the connection without a response, and without a line but the failed handshake's above, where none come, the client closes or the read fails. It then reads the head, `Http.readRequest` with the bytes carried and the limits `limits.request-line`, `limits.headers` and 100 headers, `Http.defaultLimits`' `headerCount`, within the head deadline, `timeouts.head`. A head that does not end in time answers 408; a `Malformed` head 400, `LineTooLong` 414 and `HeadersTooLarge` 431; a client that closes before the head ends, or a read that fails otherwise, closes the connection without a response and without a line. Each response of this paragraph closes the connection.

**The request.** In this order: a version other than 1.0 and 1.1 answers 505; a 1.1 request without `Host`, a request with two `Host` headers, and one whose `Host` `Config.host` reads as none, answers 400; a request with `Transfer-Encoding` answers 413; one with `Content-Length` whose values are not one decimal number, each value digits alone and every value the same number, answers 400, above 0 answers 413, and 0 has no body. Each of these closes the connection, its body dropped for a `HEAD` as `Static.withoutBody` drops it, §5.

Any other request is answered as its host decides, `Hosts.decide`, §9, and where that is `Served`: by the shell, §11, where the server has sessions and the path, `Static.pathAndQuery` up to its first `?`, is `shell.path`; by the client, §14, where the server has sessions and that path is `shell.client`; else by `Static.serve`, each read of the file system within `timeouts.file`.

**The upgrade.** A request of the shell's is answered as `Shell.handshake` says: a refusal with `Static.error` of its status and the refusal's headers added, closing the connection; the 101 written as any response, told to the log with the size 0 and to the listener as `Upgraded` with the shell's address, after which the connection runs `Shell.serve` with the bytes after the head and the cookie, and closes when it returns.

**The response.** Every response carries `Date`, the time it is written as RFC 9110's date, then the configuration's `headers`, then its own, and `Connection: close` where the connection closes after it, or `Connection: keep-alive` where a 1.0 request's connection is kept; a 101 carries its own `Connection: Upgrade`, and neither `Connection: close` nor `keep-alive`, and a 426 carries `Connection: Upgrade, close`.

It is written with `Http.writeResponse` within the write deadline, `timeouts.write`, a `Pieces` body's first piece with the head. A write that fails or does not end in time closes the connection, and is not told to the log, though what it wrote may still reach the client whole. The connection closes after a response of *Reading*, after a refusal of *The request*, after a request whose `Connection` headers list `close`, and after a 1.0 request whose `Connection` headers do not list `keep-alive`, the headers' elements, `Http.elements`, compared in ASCII case; otherwise it reads the next request with the bytes after the head carried.

**The pieces.** The rest of a `Pieces` body's file is read and written a piece at a time, each read, `Fs.readAt` of the open file at the bytes written, within `timeouts.file`, and each piece written by `Http.writeBody` within `timeouts.write`, until the file's size is written. The file is closed once its size is written or as the connection closes before then, and otherwise ends with the connection's process, which opened it (Appendix E.17).

**A failed piece.** A piece's read that fails, or that answers fewer bytes than it asks for, a piece or what the size leaves, closes the connection after what it wrote, and is told to the log no more than a write that fails or does not end in time. It is said on standard error as `Static.pathLine` of the path and the error as `Io.errorText` writes it, or of `the file ended before its size` where the read answers fewer bytes.

**The line.** Each response written is told to the access log, §8, as an entry: the remote address, the time of its `Date`, the request line as the client wrote it, its method, target and version, `HTTP/1.1`, parted by spaces, or none where no head was read, the status, and the size of the body written, a file's size once its last piece is written, 0 for a `HEAD` and a 304.

## 7. The listener

`Listener.serve(socket, server)` is a listener's life, run in a process of its own: it accepts connections on the socket through an acceptor process it spawns and monitors, each connection served in a process of its own, within the caps, and once told to stop ends the acceptor, closes the socket, and returns when every connection has ended. The listener waits on its mailbox alone, never in a call that could hold a `Stop`.

```
type ListenerMsg = Accepted(Either(Io.Error, Address(Tcp.SocketMsg))) | AcceptorEnded(Down)
  | Told(Connection.Told) | ConnectionEnded(Down) | Retry(Int) | Stop
type AcceptorMsg = Accept
Listener.serve : (Address(Tcp.ListenerMsg), Connection.Server) -> Unit receiving ListenerMsg
```

**Accepting.** The acceptor accepts one connection each time the listener asks it, `Accept`: it calls `Tcp.acceptForever`, gives the socket to the listener, `Tcp.give`, and tells it `Accepted` with the socket or the error. The listener asks for the first accept at its start and for the next once it has placed the one before, while fewer than `limits.connections` connections are open; at the cap it asks for none until one ends, the rest waiting in the host's backlog. What a connection that has ended told is dropped.

An accepted socket whose counted address has `limits.connections-per-address` connections open is closed at once, without a response; any other is given to a connection process spawned and monitored for it, which runs `Connection.serve` with the listener's address adapted to `Told`. One whose remote address the host cannot tell, its connection closed already, is counted among `limits.connections` and under no address. The caps bound what one counted address holds, and the counted addresses of `limits.connections` over `limits.connections-per-address` fill a listener.

**The counted address.** `Remote.counted(host)` answers the address a remote address is counted under, the host read by `Tcp.ipAddress`: an IPv4 address as written, and an IPv6 address, in any form RFC 4291 writes one, its first 64 bits, the four groups in lower-case hexadecimal without leading zeros and then `::/64`, `2001:db8:0:1::/64`. Any other text faults, an address with a zone among them, since `Tcp.remote` writes none.

An accept that fails is said by the acceptor on standard error, as a line of `cannot accept: ` and the error as `Io.errorText` writes it, and the listener asks again a second later, by an alarm, `Retry`, a connection that comes meanwhile waiting in the host's backlog until a later accept takes it; at the limit of open files an accept fails whether or not a connection waits. An acceptor whose listening socket has ended, `Left(Closed)`, says the line and returns. An acceptor that ends before the stop ends the listener, which closes the socket and returns. The listener alone closes the socket, and only once its acceptor has ended.

**The end.** Told to stop, `Stop`, the listener ends the acceptor, `kill`, waits for its `AcceptorEnded`, and closes the socket, `Tcp.closeListener`; a socket the acceptor accepted and had not yet given ends with the acceptor, and one it gave that the listener had not yet placed is closed at once. It then ends the process of each connection that has not told `Upgraded`, `kill`, so that the end cuts every response under way where it stands, tells each that has to close with 1001, `Told(Session.Ended(1001))`, as a session tells its shell, and returns once every connection has ended.

## 8. The access log

`AccessLog.start(path, ms)` starts the access log's process and answers its address; the process appends each entry it is sent to the file at `path` as a line of Common Log Format, and holds no file open.

```
type Entry = Entry(remote : String, time : Int, request : Option(String), status : Int, size : Int)
type LogMsg = Append(Entry) | Flush(Address(Unit)) // the address told once the entries before it are written, or lost
AccessLog.start : (Path, Int) -> Address(LogMsg) // the process, appending within the milliseconds
AccessLog.line : (Entry) -> String // the entry's line, without its line feed
```

**The line.** `remote - - [time] "request" status size` and a line feed: the time in UTC over `Time.toCivil`, `02/Nov/2026:13:55:36 +0000`, the day and the month's three letters in English; the request as the client wrote it with `"` written `\"`, `\` written `\\`, and each byte outside U+0020 to U+007E as `\x` and two upper-case hexadecimal digits, so that no request forges a line, and `-` where there was none; the size of the body in bytes, and `-` where it is 0.

**Batches.** The process takes every entry in its mailbox and appends their lines in one `Fs.append`, by the path, within `ms`, so that a rotated file is opened anew by its name at the next append; an append that fails is said on standard error with the path, `: ` and the error as `Io.errorText` writes it, and its lines are not written again. A `Flush` is answered once every entry sent before it is written, or lost.

## 9. The hosts

`Hosts.decide(config, site, challenge, request, ms)` is what a request's host decides before the site serves it: `Served` where the site serves the request, or the response that answers it instead. `site` is the server's, whose errors answer a 421 and a 400; `challenge` is the redirect listener's challenge site, `None` on a `plain` or a `tls` listener; `ms` bounds each call of the file system.

```
type Answer = Served | Answered(Static.Response)
Hosts.host : (Http.Request) -> Option(String) // the request's host, as Uri.Authority holds it; None where the request names none
Hosts.decide : (Config.Config, Static.Site, Option(Static.Site), Http.Request, Int) -> Answer
```

**The host.** A request's host is the host of its target's authority, where `Http.target` reads one, whether or not it names userinfo, and otherwise the host `Config.host` reads from its first `Host` header; a request of which neither reads one names none. It is compared with the hosts `Config.host` reads from the configuration's `canonical-host` and `redirect-hosts`, in ASCII case.

**The answer.** In this order: a request whose host is neither the canonical host nor a redirect host answers 421, a request that names none being the canonical host's. On the redirect listener, a request whose target's path and query, `Static.pathAndQuery`, begins with `/.well-known/acme-challenge/` is served by `Static.serve` from the challenge site, the target from after `/.well-known/acme-challenge`, a 301 it answers being 404 instead, since a challenge is a file; every other request answers 301. On another listener, a redirect host's request answers 301, and the canonical host's is `Served`. The challenge site is `Static.site` of the directory `acme-challenge` names and its `.well-known/acme-challenge` below it, with the configuration's content types, so that the directory is what certbot's `--webroot-path` is given.

**The 301.** Its `Location` is `https://`, the canonical host as the configuration writes it, and the target's path and query, `Static.pathAndQuery`; it has no body. A target of another form answers 400 instead, as §5 answers it. The 421 is `Static.error`'s. A `HEAD`'s response is the `GET`'s with its body dropped, as `Static.withoutBody` makes it; the connection is kept or closed after any response of this section as §6 has it for a served request.

## 10. The WebSocket

`WebSocket` is RFC 6455's framing and its handshake's accept value, written as a library of Ernest's is, E.0, over `Crypto.sha1`, `Crypto.bitXor`, `Base64.encode`, `String.fromUtf8` and the bit syntax, its doc examples the RFC's own vectors. It knows no socket: it takes bytes and answers messages, and takes a message and answers a frame.

```
type Message = Text(String) | Binary(Bytes) | Ping(Bytes) | Pong(Bytes) | Close(code : Option(Int), reason : String)
type Role = FromClient | FromServer
type Error = ProtocolError | TooBig | NotUtf8
abstract type Decoder // the frames one role sends, with a frame or a message under way
WebSocket.accept : (String) -> String // Sec-WebSocket-Accept for a Sec-WebSocket-Key: the SHA-1 of the key and 258EAFA5-E914-47DA-95CA-C5AB0DC85B11, in base64
WebSocket.decoder : (Role, Int) -> Decoder // the role's frames, a message of at most the bytes
WebSocket.decode : (Decoder, Bytes) -> Either(Error, #(List(Message), Decoder)) // the messages the bytes complete, in order, and the decoder holding the rest
WebSocket.closeCode : (Error) -> Int // 1002 for ProtocolError, 1009 for TooBig, 1007 for NotUtf8
WebSocket.encode : (Message) -> Bytes // one frame, unmasked, as a server sends
WebSocket.encodeMasked : (Message, Bytes) -> Option(Bytes) // one frame masked with the four-byte key, as a client sends; None for a key of another size
```

**Decoding.** A decoder of `FromClient` takes masked frames alone, and one of `FromServer` unmasked frames alone; a payload's length is read in each of the RFC's three forms. A `Text` or a `Binary` is its fragments joined, answered at its final frame; a `Ping`, a `Pong` and a `Close` are answered in their place, between two fragments among them. A `Close`'s code is its payload's first two bytes and its reason the rest, `None` and `""` where the payload is empty.

`decode` answers `ProtocolError` for a frame the RFC forbids: masked or unmasked for the wrong role, a reserved bit set, a reserved opcode, a control frame fragmented or with a payload past 125 bytes, a length not in its shortest form or with its top bit set, a continuation with no message under way, a `Text` or a `Binary` frame inside one, or a `Close` whose payload is one byte or whose code is not 1000 to 1003, 1007 to 1014 or 3000 to 4999; `TooBig` for a message whose fragments together pass the limit, at the fragment that passes it; and `NotUtf8` for a `Text`, or a `Close`'s reason, that is not UTF-8.

An error is answered at the bytes that show it, a header's before its payload comes, and the messages the same bytes completed before it are dropped; a frame after a `Close` is decoded as any. A decoder that answered an error is not used again.

**Encoding.** `encode` writes one frame, its payload's length in the shortest of the three forms; a `Close` with no code carries no payload, and with a code the code and the reason. A message is written as given, a control message past 125 bytes among them, which a decoder refuses; a close code outside 0 to 65535 faults. `encodeMasked` writes the same frame masked with the key.

## 11. The shell

`Shell.handshake(shell, request)` answers whether a request on the shell's path is an upgrade the server takes: the 101 response with the connection's cookie, or the refusal. `Shell.serve(socket, carried, sessions, cookie, remote, timeouts)` is the shell's life after the 101, run in the process that owns the socket: the socket read through a reader process, the session attached at the page's first resize, and the terminal's bytes and the messages carried both ways until the connection closes; then it returns, the socket closed. `carried` is the bytes after the head, `remote` the remote address.

```
type Refusal = Refusal(status : Int, headers : List(Http.Header))
type Accepted = Accepted(response : Http.Response, cookie : String)
type ShellMsg = Received(List(WebSocket.Message)) | Failed(WebSocket.Error) | Idle | Closed | ReaderEnded(Down)
  | Told(Session.Told) | SessionEnded(Down)
type ReaderMsg = Read
Shell.handshake : (Config.Shell, Http.Request) -> Either(Refusal, Accepted)
Shell.serve : (Address(Tcp.SocketMsg), Bytes, Sessions.Sessions, String, String, Config.Timeouts) -> Unit receiving ShellMsg
```

**The handshake.** In this order: a method other than `GET` is refused 405 with `Allow: GET`; a version other than 1.1, a request whose `Upgrade` values do not list `websocket` or whose `Connection` values do not list `Upgrade`, the elements, `Http.elements`, compared in ASCII case, or whose `Sec-WebSocket-Version` is not one header `13`, is refused 426 with `Upgrade: websocket` and `Sec-WebSocket-Version: 13`; a request whose `Origin` is not one header among `shell.origins` as written is refused 403; one without one `Sec-WebSocket-Key` whose value is 16 bytes in base64 is refused 400. The rest is accepted: the 101 carries `Upgrade: websocket`, `Connection: Upgrade`, `Sec-WebSocket-Accept`, `WebSocket.accept` of the key, and, where the cookie is drawn, as below, `Set-Cookie` of `__Host-shell=`, the cookie, and `; Path=/; Secure; HttpOnly; SameSite=Strict`.

The shell's page sends its own `Origin` where a page of another site frames it, too. A site with a `shell` forbids that framing by `frame-ancestors 'none'` in the `Content-Security-Policy` of its `headers`, §4, and the server does not check that it does.

**The cookie.** The request's cookie is the first value of 32 lower-case hexadecimal digits among the cookies `__Host-shell` of its `Cookie` headers, `Http.cookies`, a `__Host-shell` cookie of another form before it passed over. For a request with no such value, one whose every `__Host-shell` cookie is of another form among them, the cookie is drawn: 16 bytes of `Crypto.randomBytes` in lower-case hexadecimal.

**The reader.** The shell starts the reader, `Process.spawnOwned`, and monitors it. The reader answers each `Read` the shell sends with one message: the first from `carried` alone, empty or not, with no read, and each after it from one read of the socket, `Tcp.read` within the idle deadline, `timeouts.idle`. It decodes the bytes with `WebSocket.decoder(FromClient, shell.message-limit)` and tells the shell `Received` with the messages they completed, in order, the empty list where they completed none; `Idle` for a read that took its whole time; `Failed` for an error; and `Closed` for the connection's close or a read that fails otherwise.

The reader waits for the next `Read` after `Received` and `Idle`, and returns after `Failed` and `Closed`.

The shell sends `Read` at its start, and again once it has handled the answer to the last, every message of a `Received` or an `Idle` it drops. Where a `Received` leaves an attach under way, the shell sends `Read` once `Attached` comes instead, and waits meanwhile on what §12 answers an attach with, `Attached`, `Unavailable` or `Ended`, no `Read` outstanding, for the idle deadline at most from the end of that `Received`, and closes with 1011 where none comes within it. So the shell's mailbox holds one answer of the reader's at most, and what a client sends faster than the shell handles waits unread.

The shell waits on its mailbox alone and writes the socket itself, each frame `WebSocket.encode`, within the write deadline, `timeouts.write`; a write that fails or does not end in time closes the connection.

**The messages.** The messages of a `Received` are handled in order, and where one closes the connection, those after it are dropped. A `Text` is one JSON object, read through `Json`, a byte-order mark at its start passed over: `{"resize": [rows, columns]}`, integers from 1 to 65535, attaches the shell where no session is, `Sessions.Attach` with the cookie, the remote address, the size and the shell's address, §12, and otherwise is a resize of the session's, *A resize*; `{"extend": true}` tells the session `Extend`, and `{"stop": true}` tells it `Stop`; a `Text` that is none of these closes with 1008, and so does one of more than 1024 bytes, which is not read through `Json`. A `Binary` is keys, told to the session as `Keys`. Each `Keys`, `Resize`, `Extend` and `Stop` carries the shell's address.

What follows the first resize in its `Received` and is meant for the session, keys, extend or stop, is held in order and sent once `Attached` comes; before the first resize, keys, extend and stop are dropped. A `Ping` is answered with a `Pong` of its payload, a `Pong` is dropped, and a `Close` is answered with a `Close` of its code and closes the connection. `Failed` answers a `Close` of `WebSocket.closeCode` and closes; `Closed` closes, and so does a reader that ends otherwise than by returning, `ReaderEnded`; `Idle` closes without a frame before the first resize, and is dropped once a session is attached.

**A resize.** The shell keeps one resize outstanding and holds the latest size: the attach until `Attached` comes, and a `Resize` it tells the session until the session's `Resized`. A resize while one is outstanding holds its size in place of the one held; at `Attached`, after what was held for the session, and at `Resized`, the size held is told the session as `Resize`, and where none is held, none is outstanding.

**The session's messages.** A message of `Session.Told`: `Attached` with the session's address and its attachment attaches the shell, which monitors the session and writes the `Text` `Json.format` writes of `{"attached": "new"}` for `New` or `{"attached": "joined"}` for `Joined`, before any `Output`; `Unavailable` closes with 4003; `Output` is written as a `Binary`, and the session told `Written` with the shell's address once it is on the socket; `Resized` as *A resize* says; `Warning` as the `Text` `Json.format` writes of `{"warning": seconds}`; `Ended` with a code closes with the code, where the session's end, `SessionEnded`, comes before it too; a session that ends without it closes with 1011.

**The close.** The shell closes with a code by writing a `Close` of the code and no reason, and closing; it closes by ending the reader, `kill`, waiting for `ReaderEnded`, closing the socket, `Tcp.close`, §2, and telling its session `Detach` with its address where one is attached; then it returns.

## 12. The sessions

`Sessions.start(shell, timeouts)` starts the sessions' process and answers it with the shell's configuration as `Sessions`; the process holds the sessions by their cookies, their count, the starts by counted address and the attaches that wait for a session's end. `Session.serve(shell, timeouts, size, sessions)` is one session's life, run in a process the sessions spawn, `sessions` the address its end's beginning is told to: its program started under a terminal of the size, read through a reader process while a shell is attached, its deadline kept, and its end with a close code, after which it returns.

```
type Sessions.Sessions = Sessions(shell : Config.Shell, address : Address(SessionsMsg))
type Sessions.SessionsMsg = Attach(cookie : String, remote : String, size : Terminal.Size, shell : Address(Session.Told))
  | SessionEnding(Session.Ending) | SessionEnded(Down) | Stop(Address(Unit)) // the address told once every session has ended
Sessions.start : (Config.Shell, Config.Timeouts) -> Sessions
type Session.Told = Attached(session : Address(SessionMsg), attachment : Attachment) | Unavailable | Output(Bytes) | Resized | Warning(Int) | Ended(Int) // what a shell is told, the seconds left in a Warning and a close code in an Ended
type Session.Attachment = New | Joined // whether the shell attached is the session's first
type Session.SessionMsg = Attach(shell : Address(Told), size : Terminal.Size) | Detach(Address(Told)) | ShellEnded(Down) | Keys(shell : Address(Told), bytes : Bytes)
  | Written(Address(Told)) | Resize(shell : Address(Told), size : Terminal.Size) | Extend(Address(Told)) | Stop(Address(Told))
  | End(Int) | Answered(Os.Output) | ReaderEnded(Down)
  | Wrote | WriterEnded(Down) | Alarm(Int)
type Session.ReaderMsg = Read
type Session.WriterMsg = Write(Bytes)
type Session.Ending = Ending(Reply(Unit)) // the call a session makes of the sessions as its end begins, the session's process the reply's, Process.fromReply
Session.serve : (Config.Shell, Config.Timeouts, Terminal.Size, Address(Ending)) -> Unit receiving SessionMsg
```

**An attach.** `Attach` whose cookie names a live session is passed to it, `Session.Attach` with the shell's address and the size. Otherwise a session is started for the cookie where fewer than `shell.most-at-once` live, fewer than `shell.per-address` of the sessions counted against it were started from the shell's counted address, and that address has fewer than `shell.starts.count` starts within the last `shell.starts.within` milliseconds, the start then counted; else the shell is told `Unavailable`.

A session is spawned, monitored, with `Session.serve` of the size, and told `Attach` of the same; one whose end has begun, `SessionEnding`, is dropped by its cookie, its call then answered, and counted among the live until it ends, `SessionEnded`. An `Attach` under the cookie of a session whose end has begun waits, held in order with any other under that cookie, until the session has ended, and is then taken as above, so that a restart, a `Stop` and an attach under one cookie, starts its session in the place the one ending held under `shell.most-at-once`. A restart counts a start, and `shell.starts` may turn it away. Each start counted drops every counted address's starts older than the window. After `Stop` the sessions live on, telling each attach `Unavailable` and answering a second `Stop` at once.

**The line.** Each attach the caps decide writes one line on standard error, said by the sessions' process, which holds no address and no cookie, `N` in it a count in digits. A start writes `a shell started, N running`, `N` the sessions then counted among the live. A shell told `Unavailable` writes the first cap met, in the order above: `a shell was turned away by shell.most-at-once, N running`, `N` the sessions counted among the live; `a shell was turned away by shell.per-address, N running from its address`, `N` those counted that were started from its counted address; or `a shell was turned away by shell.starts, N started from its address`, `N` that address's starts within the window. An attach passed to a live session, or told `Unavailable` during or after `Stop`, writes none.

**The stop.** `Stop` tells each attach waiting `Unavailable` and each session `End` with 1001, waits for each to end, and tells the address it carries.

**The program.** The session starts `shell.command` under a terminal of the size, `Os.startTerminal`, the first word the program and the rest its arguments, its environment the server's `PATH` and `HOME` and no other variable, `Os.Only`, either left out where the server has none, and starts the reader and the writer, `Process.spawnOwned`, and monitors each. A start that fails is said on standard error as a line of `cannot start `, the program, `: ` and the error as `Io.errorText` writes it, and the session ends with 4003 at its attach.

The reader reads the terminal once for each `Read` the session sends, `Os.readForever`, and tells the session what it answered, `Answered`. A read that answers `Left(Closed)`, the program's process ended, ends the reader instead. The session sends `Read` when a shell attaches, and again once the attached shell has written every piece it was sent, a `Written` for each, so that neither a detached session nor one whose page takes its output slowly reads further, its program waiting on its output as on a full terminal; the output of a read answered while none was attached is held, one piece, and written to the next shell attached.

**The deadline.** The session keeps the time of the last key, `Extend` or `Attach`, its start at first, and one alarm at a time: set for the warning's time, `shell.lifetime - shell.warning` after that time, and once warned, for the end's time, `shell.lifetime` after it. An alarm that fires at the warning's time tells the attached shell `Warning` with the seconds left, `shell.warning / 1000`; one that fires at the end's time ends the session with 4001; one that fires before its time, the time having moved, is set again for the warning's time.

**The messages.** `Attach` moves the time, tells a shell attached before `Ended` with 4002, attaches the new one, monitored, resizes the terminal to its size, `Os.resize`, tells it `Attached` with `New` where no shell was attached to the session before and `Joined` otherwise, and writes it the output held; `Detach` from the attached shell, or its end, `ShellEnded`, detaches it. A `Keys`, `Written`, `Resize`, `Extend` or `Stop` from a shell not attached is dropped.

`Keys` move the time, as `Extend` does, and are given to the writer, `Write`, which writes them to the program, `Os.write` within the write deadline, and tells the session `Wrote`; keys that come while a write is under way are held, joined, up to `shell.message-limit` bytes, and given at its `Wrote`, and a `Keys` that would pass that is dropped whole, as a terminal whose program reads nothing takes no more, so that the session's mailbox never waits on the program; a write that fails is dropped, its `Exited` being read. A write that does not end within the deadline is not undone (Appendix E.23), so the writer waits for it, writing nothing, an empty write within the deadline again until one answers, and only then tells `Wrote`, so that the program's input holds one write at most.

`Resize` resizes the terminal, `Os.resize`, and tells the shell `Resized`. `Answered` of `Stdout` is written to the attached shell as `Output`; of `Exited`, which comes as the program itself exits, once what it wrote before is read, whatever a job it left behind still holds (Appendix E.23), and `Stop`, end the session with 4004. `End` with a code ends it with the code; a reader or a writer that ends before the end, `ReaderEnded` or `WriterEnded`, ends it with 1011, without the hangup, the other helper ended and waited for; an `Attach` that reaches a session in its end is told `Ended` with the end's code.

**The end.** The session ends with a code: it calls the sessions `Ending`, within `shell.hangup`, which answer once they have dropped its cookie, so that every `Attach` they passed it stands in its mailbox, and tells the attached shell `Ended` with the code; it ends the writer, `kill`, and waits for `WriterEnded`; where the program has not exited it hangs the terminal up, `Os.closeInput`, and reads on through the reader until `Exited` comes or `shell.hangup` milliseconds pass; it then ends the reader, `kill`, and waits for `ReaderEnded`; it tells each `Attach` that has reached it `Ended` with the code; then it returns, and a program that has not exited ends with it (Appendix E.23).

What the program started in a process group of its own, a job of a shell's or what `setsid` runs, does not end with the session, and no cap counts it (Appendix E.23).

**The helper's failure.** Where the runtime's helper `ern_exec` fails, the next call of `Os` on the program faults (Appendix E.23). A read of the reader's or a write of the writer's ends that process, and the session with 1011 as above. The session's own call, its start's `Os.startTerminal`, an `Attach`'s or a `Resize`'s `Os.resize` or the end's `Os.closeInput`, ends the session's process at the call, what follows the call not done, so that an `Attach` that has reached it is told nothing and its shell closes with 1011 at the idle deadline, §11. A session whose reader waits for its `Read`, as a detached one holding output does, is counted among the live until it next calls `Os`: at an attach, a `Written`, a key, a resize or its end.

## 13. The deployment

The launcher follows its own path through symbolic links, so that a link to it runs the installation it stands in, and runs `../lib/ernest_httpd/build/ernest_httpd.erc` where that stands beside it, installed, and `../build/ernest_httpd.erc` otherwise, from a checkout or an unpacked archive, with that root as the run's root package, `--package-dir`, so that the packages its `package.conf` names are on the load path (report §11.9), and finds `ern` on `PATH` or as `ERN` names it.

A leading `--config-dir` goes to `ern run` with the directory after it, and one with nothing after it or with an empty argument is refused as `ernest_httpd: --config-dir takes a directory: ernest_httpd --config-dir dir [argument]...` with the status 2; an `ern` it cannot find, or that is not an executable file, is said before the run as `ernest_httpd: cannot run `, the `ern` it looked for and `: put ern on PATH, or name it with ERN=`, with the status 127. A program not built is said next, before the run, as `ernest_httpd: not built: make -C ` and the directory above the launcher's own, with the status 1.

`make` given an `ERN` that is a path stands that path's directory first on `PATH` for every target, so that what names `ern` by its name, `Smoke`'s test and the example's `shell.command`, runs the same one; a file not called `ern` is not reached so. A `~` at the start of `ERN` is read as a shell reads one.

**The archive.** `make release` runs in a checkout alone: in a directory without `tools/`, an unpacked archive among them, it refuses before anything else, `make release runs in a checkout of the repository; this directory has no tools/`, and in one with `tools/` and no `.git`, as a tree of `git archive` or GitHub's source download is, `make release runs in a checkout of the repository; this directory has no .git`, and there `make test` refuses before its build, `make test runs in a checkout of the repository; this directory has no .git`.

It then refuses, before its tests, a `VERSION` between releases, `a release is not made of a version between releases, and VERSION holds 1.0.0-dev`, a build of `ern` that is no release, whose version text ends in `-dev` or holds a `+` (report §11.7), a `PATH` that finds no `sha256sum`, `make release writes the archive's checksum with sha256sum, which is not on PATH`, and a tracked file changed since its commit or an untracked one the archive would hold, `a release is made from committed files alone, and these are not:` and each name.

It writes `build/ernest_httpd-VERSION.tar.gz`, which unpacks to `ernest_httpd-VERSION/`: the launcher, `src/`, the compiled modules under `build/`, `package.conf` and the packages it names under `lib/`, each with its license, the `Makefile`, `VERSION`, and the user's documents, `README.md`, `LICENSE`, `CHANGES.md`, `docs/design.md` and the files git tracks under `examples/`, with the repository's icon under `assets/` and not its social preview, which GitHub takes from the repository's settings, each file root's, by number, readable by every user and writable by its owner alone, so that `make run` runs in it, fetching what git ignores by `make xterm`. Last, `ern unpack` takes the archive in a temporary directory, and where it refuses the archive, `make release` removes it and its checksum, leaves the stage, and fails, `the archive is removed, since a program could not take it; its tree stands in stage/ernest_httpd-VERSION/`.

`make xterm` keeps the digest of the archive each script came from beside it, in a file whose name begins with `.`, which the site does not serve, and passes over an archive whose digest is so kept and whose script is there. It fetches any other by `curl`, checks it by `sha256sum` against the digest the Makefile pins beside its URL, and only then unpacks it. It fails where `PATH` finds no `sha256sum`, `make xterm checks each archive with sha256sum, which is not on PATH`, where a fetch fails, `make xterm: cannot fetch ` and the URL, where the digest is another, `make xterm: not the archive the Makefile names: ` and the URL, and where the archive holds no script, `make xterm: no script in ` and the URL.

**The installation.** `make install PREFIX=`, from the archive or a checkout, builds first, which compiles nothing again under the `ern` that compiled the archive, and then puts the launcher in `PREFIX/bin/ernest_httpd`, the compiled modules, `package.conf`, `VERSION` and the packages under `lib/` under `PREFIX/lib/ernest_httpd/`, and the documents under `PREFIX/share/doc/ernest_httpd/`, each at its path in the archive, so that their links resolve there. What it writes is readable by every user and writable by its owner alone, whatever the mask.

An installation already there is replaced whole, an installation of 0.1.0, which holds `build/ernest_httpd.erc` and no `package.conf`, among them, and a `PREFIX/lib/ernest_httpd/` that is none of the three, empty, holding `package.conf` or holding `build/ernest_httpd.erc`, is refused, `PREFIX/lib/ernest_httpd is there already and holds no installation of ernest_httpd`, before anything is changed. Where there is no `PREFIX/lib/ernest_httpd`, a launcher or a `PREFIX/share/doc/ernest_httpd` there is refused so too, `PREFIX/bin/ernest_httpd is there already and is not this program's`.

`make uninstall PREFIX=` removes what `make install` put there, then `PREFIX/share/doc`, `PREFIX/share`, `PREFIX/lib` and `PREFIX/bin`, each where it is empty, whoever made it, and nothing else; `PREFIX` itself stays. Where `DESTDIR` is given, both work under `PREFIX` inside that directory.

From a checkout, `make install` refuses where git does not list the files it tracks, which name the documents it installs, before it installs anything: `make install in a checkout asks git which files it tracks, and git did not answer`. `make release` refuses there too before its tests, and `make test` before its build, each in its own name: `make test in a checkout asks git which files it tracks, and git did not answer`. Each refuses so too, and `make format` with them, a symbolic link git tracks, a submodule, and a file under `src/`, `examples/` or `assets/` whose name holds anything but ASCII letters, digits and `. _ - + @ = ,`, each named.

**The smoke test**, `Smoke`, `make smoke HOST=` and the canonical host with `CONFIG=` and the path of the deployed site's configuration, each required, `ern run` on the module's own `.erc`, `build/ernest_httpd/smoke.erc`, with the host and the configuration's path as its arguments, since `--main` names a function of the file's own module alone: against the deployed site over TLS, verified against the host's bundle, `/etc/ssl/certs/ca-certificates.crt`, each check a line on standard output as it ends, the check's name and `ok`, or `failed: ` and what came, an `Io.Error` as `Io.errorText` writes it and a response that is not HTTP as `the response is ` and the error as `Http.errorText` writes it; the program exits 0 where every check passed and 1 otherwise. An installation runs it with no archive and from any directory, `ern run --package-dir PREFIX/lib/ernest_httpd PREFIX/lib/ernest_httpd/build/ernest_httpd/smoke.erc` and the same arguments, a relative path of the configuration read from that directory.

**The line.** Where the configuration has a `shell`, the operator gives the line the shell's check types and the answer the program's output then holds, two arguments after the configuration's path. `make smoke` takes them as `LINE` and `ANSWER`. It passes these two, `HOST` and `CONFIG` on as they are written, a `$` and a quote in one too, but for the white space before a value on its own command line, which `make` drops. An empty one is not given. `make smoke` refuses before the build a value that holds a line feed, `HOST, CONFIG, LINE and ANSWER must each hold no line feed`. `make smoke` refuses one without the other before the build, `LINE and ANSWER are given together: make smoke HOST=ernest-lang.org CONFIG=path/to/config.json LINE='1 + 2' ANSWER='3 : Int'`.

`Smoke` exports what the checks speak with, a `GET`, an upgrade, a message masked as a browser masks it and the shell's output read, and the server's start by its launcher on a configuration, under a limit of open files where one is given, which `sh` sets by `ulimit -n` before it runs the launcher in its place, and its end by the termination signal, which the end-to-end tests run with. It also exports a text without the time `Io.log` writes at the start of each of its lines, through which the end-to-end tests compare what the server they launch says on standard error, which they read on a pipe.

`Smoke.main` takes the host, which it dials without a port it names, each check dialing its listener's, the configuration's path, and a line with its answer or neither, and refuses another count of arguments with `usage: smoke host config.json [line answer]` on standard error and the status 2. Before it reads the file it refuses the same way an empty line, `smoke: the line must not be empty`, an empty answer, `smoke: the answer must not be empty`, a line that holds a control character, `smoke: the line must hold no control character: ` and the line, and one that holds the answer, which the terminal's echo of the line would pass, `smoke: the line must not hold the answer: ` and the answer, each as `Io.show` writes it.

It reads the file's text within 5000 milliseconds and checks it with `Config.parse`, every rule but the file system's, whose files are the machine's; a file it cannot read, as `Unreadable`, or a text `Config.parse` refuses is said on standard error as `smoke: `, the path, `: ` and `Config.errorText`, with the status 2, and so is one whose `redirect-hosts` is empty, as `redirect-hosts must not be empty: []`, since the checks need the first, and one without a `tls` listener or without a `redirect` listener, as `listeners must hold a tls listener and a redirect listener`, since the checks run on the port of the first of each.

It refuses the same way, after the path, a configuration with a `shell` where no line is given, `the configuration has a shell, so give the line to type and its answer: LINE= and ANSWER= for make smoke, and otherwise the two arguments after the path`, and one without a `shell` where a line is given, `the configuration has no shell to type the line into`.

**The checks.** `/` over the first `tls` listener's port answers 200; `/` over the first `redirect` listener's port answers 301 to `https://`, the canonical host as the configuration writes it and `/`; `/` with the first redirect host answers 301 the same; `Host: elsewhere` answers 421.

Where the configuration has a `shell`, its `client` answers 200 with `Content-Type` `text/javascript; charset=utf-8`, §14, and its `path` upgrades with the origin a page of the site sends, `https://`, the canonical host's host as `Config.host` reads it, in ASCII lower case and an IPv6 address in its brackets, and, where the `tls` port is not 443, `:` and the port, a resize of 24 by 80 attaches a new session, `{"attached": "new"}`, the line and a line feed typed as keys answer output that holds the answer, and a stop closes with 4004.

The answer has 15000 milliseconds from the keys, the session's start among them. The output is searched without its styling, each `ESC [`, the digits, `;` and `:` after it, and `m`, so that the answer is given as the screen shows it. The stop is sent whatever came before it, so that a check that fails leaves no session on the site.

`Smoke.checks` gives the checks of any site, in their order, each run by its `run`:

```
type Scheme = Https | PlainHttp
type Paths = Paths(path : String, client : String, origin : String, line : String, answer : String)
  // the shell's path, its client's, the origin the upgrade is made from, the line its check types and what the output then holds
type Deployed = Deployed(scheme : Scheme, host : String, port : Int, redirectPort : Int, canonicalHost : String, redirectHost : String, shell : Option(Paths))
  // canonicalHost as the configuration writes it, which the 301s name; redirectHost the first of redirect-hosts; the shell's checks where shell is Some
type Check = Check(name : String, run : () -> Either(String, Unit)) // Left what came where it failed
Smoke.checks : (Deployed) -> List(Check)
```

`ErnestHttpd`'s end-to-end test runs them against the example site over plain HTTP at its shell's path and its client's, so that `make test` holds them. The operator's `:processes` at an attached shell is a step of the deployment, not of the program.

## 14. The client

`Client.serve(shell, request)` answers the response and its body for a request at the client's path, `shell.client`: the client, a JavaScript module a page imports to run a session over the shell, §11, on the module's own origin. The module is the client's text, `Client.text`, under a head the server writes from the configuration.

```
Client.serve : (Config.Shell, Http.Request) -> Static.Response // the response and its body
Client.text : String // the client's text as written: an ES module that defines nothing on window
```

**The response.** `GET` answers 200 with `Content-Type: text/javascript; charset=utf-8` and `Cache-Control: no-store`, and the module as the body; `HEAD` the same with its body dropped and `Content-Length` the body's size, as `Static.withoutBody` makes it; any other method answers `Static.methodNotAllowed`, §5. It carries no `Last-Modified` and answers no 304.

**The module.** The body is two lines and then `Client.text`: `const path = `, `shell.path` as `Json.encode` writes it, and `;`; then `export const limits = `, the object `Json.encode` writes of `lifetime`, `messageLimit`, `mostAtOnce`, `starts`, an object of `count` and `within`, and `warning`, in that order, the configuration's values in milliseconds, bytes and counts, and `;`. The text names `path` and, of `limits`, `messageLimit` alone.

**The interface.** The module's named exports, as a page sees them:

```
export const limits // { lifetime, warning, messageLimit, mostAtOnce, starts: { count, within } }, the configuration's shell, §4
export function start(rows, columns, told) // a session at the size, new or joined, told as below; answers the handle at once
handle.keys(bytes) // a Uint8Array to the program, of at most limits.messageLimit bytes
handle.resize(rows, columns)
handle.extend()
handle.stop()
told.output(bytes) // a Uint8Array the program wrote
told.attached(joined) // the session is attached; true where this browser joined a live session
told.warning(left) // the milliseconds before the end, unless a key, an extension or a join moves it
told.ended(reason) // "expired", "takenOver", "unavailable", "stopped" or "lost", once, last
```

**The handle.** `start` opens a WebSocket to `path` on the module's own origin, `import.meta.url` with its scheme `wss:` for `https:` and `ws:` otherwise, binary messages as `ArrayBuffer`, sends `{"resize": [rows, columns]}` at the open, and answers the handle at once. What the handle is asked before the socket is open is sent at the open after the size, in its order: `keys` as a binary message, `resize` as `{"resize": [rows, columns]}`, `extend` as `{"extend": true}` and `stop` as `{"stop": true}`, §11.

A row or column count that is not an integer from 1 to 65535 faults the call with a `RangeError`; a `told` whose four members are not each a function faults `start` with a `TypeError`, and `keys` of anything but a `Uint8Array` faults `keys` with one, and of more bytes than `limits.messageLimit` with a `RangeError`, sending nothing. Once the socket is closing or closed, or could not be made, the handle sends nothing and what it is asked is dropped, a call that faults still faulting.

**What is told.** `attached` once, from the shell's `{"attached": ...}`, `joined` true for `"joined"`, before any `output`; `output` for each binary message, in order; `warning` for each `{"warning": seconds}`, `left` the seconds times 1000; `ended` once, last, at the socket's close, with `"expired"` for 4001, `"takenOver"` for 4002, `"unavailable"` for 4003, `"stopped"` for 4004, and `"lost"` for any other code, a socket that does not open or that fails among them. A text message of another form is dropped. The client keeps no state of the page's.

**The test.** `Client`'s test runs the client in Chromium, `chromium` on `PATH`; a machine without it fails the test with a line naming the package. The test writes a page under `build/client/`; launches the server as the end-to-end tests do, on a configuration whose root is the page's directory, whose canonical host is `client.localhost`, whose `shell` has the origin `http://client.localhost`, the command `sh`, a lifetime of 4000 and a warning of 2000 milliseconds, `most-at-once` 4 and `starts.count` 2 within a minute, and whose `headers` has no `Content-Security-Policy`; listens on a port of its own; and starts Chromium on the page, its query `report` naming the test's port, with `--headless=new`, `--user-data-dir` under `build/client/`, and `--host-resolver-rules` carrying `client.localhost` to the server's port.

The page imports the client, walks the scenario, and reports each thing the client told it, and each `error` and `unhandledrejection` event of the window and a walk that fails, as one line, an awaited `fetch` of the line to the test's port, so that the lines come in order. The test reads each request line with `Http.readRequest`, answers 204, and compares each line with the scenario's, stopping at the first that differs; it ends the server at the line of the unavailable start, before it answers it. It waits on its own socket or the browser's end, within 30 seconds for the whole, and a failure names the lines received; then it ends the browser and the server.

The scenario: no key the import adds to the global object's own; the limits as configured; a size out of range and a `told` without each of its members, each a fault; a start of the module as one that came over `https:`, its `WebSocket` one that throws, which asks for a `wss:` address and is told lost once `start` has answered; a start whose `WebSocket` gives it texts the shell does not send, each dropped.

The sessions follow: a start attached new; a second start of another size, the first taken over and the second attached joined, whose size `stty size`, asked before its socket opens, answers; a resize out of range, keys of a string and keys past the message limit, each a fault, and keys at the limit none; keys and their output; a resize, which `stty size` answers; the warning, an extension moving it to a second warning, and the expiry; a start whose stop is asked before the attach, attached new and stopped; the start of a third session, unavailable; and a start after the server's end, lost.

## Glossary

The names that recur across modules, one for each concept, in every module. A name the report states takes the report's; the names of the glossary of Ernest's `guide/style.md` hold here too.

- **configuration**: the record `Config.Config`, read once from the file, §4. Not `settings`, `options`.
- **field**: a member of the configuration's file, named from the file's top, `limits.headers`, `listeners[0].port`, §4. Not `key`, `entry`.
- **rule**: what a field's value must be, written as the table of §4 writes it, which an `Invalid` carries. Not `check`, `constraint`.
- **site**: the root and the content types a request for a file is served from, `Static.Site`, §5.
- **root**: the directory the site's files stand under, §5. Not `docroot`, `base`.
- **target**: a request's target as the client wrote it, `Http.Request`'s, read by `Http.target`; its **path** is the target's path, split into **segments**, each decoded, §5.
- **response**: an `Http.Response` with its body beside it, `Static.Response`, the alias of `#(Http.Response, Static.Body)`, as `Static.serve` answers it and the connection writes it, §5, §6. Not `reply`, which is the prelude's.
- **piece**: `Static.piece` bytes of a file, the most of it a connection holds, read and written one at a time, §5, §6. Not `chunk`, which is the chunked coding's.
- **table**: the content types by extension, the built-in table extended by the configuration's, §5. Not `mimeTypes`.
- **server**: the program as it runs, and what every connection of a listener shares of it, `Connection.Server`: the configuration, the site, the redirect listener's challenge site, the access log's address and the sessions, §6.
- **connection**: a socket a listener accepted and the process that serves it, §6, §7. Not `client`, `handler`.
- **listener**: a listening socket of the configuration and the process that owns its connections, §7; its **acceptor** is the process that alone calls `Tcp.accept` on it.
- **deadline**: a time of the configuration's a wait is bounded by, the idle, head, write and file deadlines, `timeouts`, §4, §6. Not `timeout`, which is the library's `Io.Timeout`.
- **remote address**: the host of a connection's far end, `Tcp.remote`'s, by which connections are logged, §8. Not `peer`, which is the report's.
- **counted address**: what the caps count a remote address under, `Remote.counted`: an IPv4 address as written, and an IPv6 address its first 64 bits, §7, §12.
- **entry**: what a connection tells the access log of one response, `AccessLog.Entry`, written as a line, §8.
- **host**: a request's host, the host of its target's authority or, `Config.host`, of its `Host` header, §9; the **canonical host** is the configuration's `canonical-host`, served, and a **redirect host** one of its `redirect-hosts`, answered 301. Not `domain`, `vhost`.
- **challenge**: the ACME challenge's files, served from the redirect listener's challenge site, `Static.Site` of its directory's `.well-known/acme-challenge`, §9. Not `webroot`.
- **message**: what one side of a WebSocket sends whole, `WebSocket.Message`, a text or a binary message, a ping, a pong or a close, decoded from its frames, §10. Not `frame`, which is the wire's.
- **shell**: a connection after its upgrade on the shell's path, `shell.path`, and its process, §11; `shell` is the configuration's object for it, §4. Not `terminal`, `socket`.
- **session**: the process that owns one visitor's program under a terminal, by the visitor's cookie, §12; **the sessions** is the process that holds them. Not `container`, which is the command's.
- **client**: the shell's client, the module the server serves at `shell.client`, which a page imports to run a session, §14; a request's client, §1, §6, §8 and §10, is the report's word for its sender. Not `script`.
- **cookie**: the value of the `__Host-shell` cookie that names a visitor's session, 32 hexadecimal digits, §11. Not `token`, `id`.
- **program**: the command a session runs under its terminal, `shell.command`, §12. Not `child`, `container`.
- **reader**: a process that alone calls the read of a socket or a terminal, only as its owner asks, `Read`, and tells its owner what it read, §11, §12.
- **attached**: the shell a session writes its program's output to, one at a time, §12.
- **close code**: the code a shell closes with, RFC 6455's or the program's own, 4001 expired, 4002 taken over, 4003 unavailable and 4004 stopped, §11, §12.
- **node**: the server run with a configuration directory, so that the operator's shell attaches to it, §13. Not `instance`.
- **operator**: whoever runs the server on its machine and attaches the shell, §13. Not `admin`.
- **smoke test**: the checks `Smoke` runs against a deployed site, §13. Not `health check`.
- **check**: one of the smoke test's checks, `Smoke.Check`, its name and the function that runs it, §13; a rule of §4 is no check.
