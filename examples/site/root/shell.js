// The shell page's script: xterm.js over the server's client, which design
// §14 of ernest-httpd states and the page imports from the server, at the
// configuration's shell.client. The terminal's keys go to the session and
// its output to the terminal; a page that joined a live session sends C-l,
// so that the shell draws its line again on the fresh terminal; a warning
// shows the time the session ends and an Extend button; and at the end the
// status line says why. The page's sentence on the session's life is
// written from the server's limits.
"use strict";

const words = {
    expired: "expired",
    takenOver: "taken over by another tab",
    unavailable: "unavailable",
    stopped: "stopped",
    lost: "disconnected",
};

const statusLine = document.getElementById("status");
const warning = document.getElementById("warning");
const left = document.getElementById("left");
const encoder = new TextEncoder();
let terminal = null; // xterm.js's terminal, once the page has opened it
let fit = null; // its fit addon
let session = null; // the session under way, null once it has ended
let restarting = false;
let replaced = null; // what the status line said before it says that a paste was not sent, else null

// A session started at the terminal's size, its output written to the
// terminal; at its end a restart asked for starts the next. Where anew asks
// for a new session, one it joins instead is stopped, as a restart stops it.
function connect(client, anew) {
    statusLine.textContent = "connecting";
    terminal.reset();
    const started = client.start(terminal.rows, terminal.cols, {
        output: (bytes) => terminal.write(bytes),
        attached: (joined) => {
            statusLine.textContent = "connected";
            replaced = null;
            if (joined && anew) {
                restarting = true;
                started.stop();
            } else if (joined) {
                started.keys(Uint8Array.of(0x0c));
            }
        },
        warning: warn,
        ended: (reason) => {
            warning.hidden = true;
            statusLine.textContent = words[reason];
            session = null;
            replaced = null;
            if (restarting) {
                restarting = false;
                connect(client, true);
            }
        },
    });
    session = started;
    terminal.focus();
}

// A key moves the session's end as an extend does, so it takes the warning
// down. The client faults keys past the server's message limit, which only a
// paste reaches, so the status line says so until the next keys, and then
// what it said before.
function sendKeys(bytes, limit) {
    if (session === null) {
        return;
    }
    if (bytes.length > limit) {
        replaced ??= statusLine.textContent;
        statusLine.textContent = "the paste was not sent: it is larger than " + limit + " bytes";
        return;
    }
    if (replaced !== null) {
        statusLine.textContent = replaced;
        replaced = null;
    }
    warning.hidden = true;
    session.keys(bytes);
}

function warn(ms) {
    const end = new Date(Date.now() + ms);
    left.textContent = "The session ends at " + end.toLocaleTimeString() + " unless extended.";
    warning.hidden = false;
}

// A restart stops the session and starts anew at its end. A page whose
// session was taken over or disconnected has none, though the session may
// live on, so it joins that one first. A stop asked before the session is
// attached is the client's to order.
function restart(client) {
    if (session === null) {
        connect(client, true);
    } else {
        restarting = true;
        session.stop();
    }
}

// A duration of the limits in words: seconds where it is no whole number
// of minutes.
function spoken(ms) {
    const seconds = Math.round(ms / 1000);
    if (seconds % 60 !== 0) {
        return seconds === 1 ? "a second" : seconds + " seconds";
    }
    const minutes = seconds / 60;
    return minutes === 1 ? "a minute" : minutes + " minutes";
}

function loaded(client) {
    const { lifetime, warning: before, messageLimit } = client.limits;
    document.getElementById("lifetime").textContent =
        "It ends " + spoken(lifetime) + " after your last key, Extend or reload, and this page " +
        "warns you " + spoken(before) + " before.";
    terminal.onData((data) => sendKeys(encoder.encode(data), messageLimit));
    terminal.onBinary((data) => sendKeys(Uint8Array.from(data, (char) => char.charCodeAt(0)), messageLimit));
    terminal.onResize((size) => session?.resize(size.rows, size.cols));
    window.addEventListener("resize", () => fit.fit());
    document.getElementById("extend").addEventListener("click", () => {
        warning.hidden = true;
        session?.extend();
        terminal.focus();
    });
    document.getElementById("stop").addEventListener("click", () => session?.stop());
    document.getElementById("restart").addEventListener("click", () => restart(client));
    connect(client, false);
}

// The terminal opened and the client imported, where xterm.js and its fit
// addon loaded; make xterm fetches them into the site.
if (typeof Terminal === "undefined" || typeof FitAddon === "undefined") {
    statusLine.textContent = "the terminal is missing: make xterm fetches it";
} else {
    terminal = new Terminal();
    fit = new FitAddon.FitAddon();
    terminal.loadAddon(fit);
    terminal.open(document.getElementById("terminal"));
    fit.fit();
    import("/shell/client.js").then(loaded, () => {
        statusLine.textContent = "the client did not load";
    });
}
