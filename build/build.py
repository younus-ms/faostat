#!/usr/bin/env python3
"""Assemble the single-file FAOSTAT app from the snapshot, the shell and the scripts.

    python3 build/build.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, "build")

def read(*p):
    return open(os.path.join(B, *p), encoding="utf-8").read()

def main():
    snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
    shell = read("shell.html")
    appjs = "\n".join(read("app-%d.js" % i) for i in (1, 2, 3, 4))
    ind = read("ind.js")
    anadir = os.path.join(B, "ana")
    files = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    anajs = "\n".join(open(os.path.join(anadir, f), encoding="utf-8").read() for f in files)
    assert "/*__ANALYSES__*/" in appjs
    appjs = appjs.replace("/*__ANALYSES__*/", anajs + "\n" + ind)
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", appjs)
    out = os.path.join(ROOT, "app", "FAOSTAT.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("analyses files:", len(files))
    print("app/FAOSTAT.html:", os.path.getsize(out), "bytes")

if __name__ == "__main__":
    main()
