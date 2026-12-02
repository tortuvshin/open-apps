---
name: RustDesk
repoUrl: https://github.com/rustdesk/rustdesk
projectType: real-app
category: developer-tools
stack: flutter
summary: A remote desktop app you can run on your own server instead of TeamViewer or AnyDesk, for
  screen sharing, file transfer and unattended access. A Rust core handles video, transport and
  rendezvous under a Flutter UI; it connects peer-to-peer directly and falls back to a relay when
  networks block that.
description: A self-hostable remote desktop app for screen sharing, file transfer and unattended
  access, like TeamViewer.
sourceDescription: An open-source remote desktop application designed for self-hosting, as an
  alternative to TeamViewer.
platforms:
  - windows
  - macos
  - linux
  - android
  - ios
licenses:
  - agpl-3.0
links:
  github: https://github.com/rustdesk/rustdesk
distribution:
  channels:
    - type: github-releases
      label: Desktop and Android builds
      url: https://github.com/rustdesk/rustdesk/releases/latest
      verified: true
    - type: app-store
      label: App Store
      url: https://apps.apple.com/app/rustdesk-remote-desktop/id1581225015
      platform: ios
      verified: true
    - type: fdroid
      label: F-Droid
      url: https://f-droid.org/en/packages/com.carriez.flutter_hbb/
      platform: android
      verified: true
    - type: flathub
      label: Flathub
      url: https://flathub.org/apps/com.rustdesk.RustDesk
      platform: linux
      verified: true
    - type: self-host
      label: Self-host the relay server
      url: https://rustdesk.com/docs/en/self-host/
      verified: true
tags:
  - remote-desktop
  - remote-control
  - teamviewer
  - anydesk
  - p2p
  - rdp
  - vnc
  - rust
bestFor:
  - Technical users and small teams replacing TeamViewer or AnyDesk with a server they control.
  - Homelabs that want remote access to their machines without a third-party service.
whyListed:
  - Screen sharing, file transfer and unattended access through your own ID and relay server.
  - Connects peer-to-peer when it can and falls back to a relay that only sees encrypted traffic.
  - Clients for Windows, macOS, Linux, Android and iOS.
caveats:
  - User management, address book sync, audit logs, SSO and the web console are in the paid Pro server.
  - Self-hosting means keeping the server updated and firewalled; it has had serious security bugs before.
  - Setup is harder for non-technical users than TeamViewer or AnyDesk.
relations:
  - type: alternative-to
    to: teamviewer
    evidence:
      type: self-described
      url: https://github.com/rustdesk/rustdesk
      quote: An open-source remote desktop application designed for self-hosting, as an alternative to
        TeamViewer.
      checkedAt: 2026-09-22
seo:
  title: "RustDesk: Self-Hosted TeamViewer Alternative"
  description: RustDesk is an open-source remote desktop for Windows, macOS, Linux, Android and iOS
    that runs through your own server. Team features need the paid Pro server.
addedAt: 2026-08-11
updatedAt: 2026-12-03
source:
  type: github-topic
  owner: rustdesk
  repo: rustdesk
  url: https://github.com/rustdesk/rustdesk
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---
RustDesk is an open-source, self-hostable remote-desktop application
written in Rust with a Flutter UI, supporting Windows, macOS, Linux, iOS,
Android, and a web client. It speaks a custom protobuf-over-TCP/UDP
protocol with end-to-end encryption (X25519 + XSalsa20-Poly1305), uses
TCP hole-punching for direct P2P, and falls back to a relay server when
NAT traversal fails. The client and the basic server are AGPL-3.0; the
features that make it enterprise-ready (web console, OIDC SSO, audit
logs, address-book sync) are in a closed-source
commercial Pro tier.

## The right architecture, built in the right language

The standard remote-desktop client in 2026 is a heavy C++/Qt binary with
platform-specific capture paths and a fragile codec layer. RustDesk
rejected that pattern. The system layer — capture, codec selection,
input, networking, crypto — is **Rust**. The UI is **Flutter** (after
the project moved off Sciter, which still lingers as a legacy UI in the
tree). The FFI bridge is `flutter_rust_bridge`. The same Rust code ships as
`cdylib + staticlib + rlib`, which is the cleanest production example
of the "Rust core, three targets" pattern.

The capture stack is platform-specific and lives in the in-repo
`scrap` crate (`libs/scrap`):

- **macOS**: Quartz (CoreGraphics) display capture.
- **Windows**: **DXGI Desktop Duplication**.
- **Linux**: X11 capture, plus Wayland through the XDG desktop portal
  and PipeWire (via D-Bus and GStreamer, behind the `wayland` feature).
- **Android**: MediaProjection, with MediaCodec for encoding.

`scrap` is the unifying abstraction: one capture/codec interface, with
the platform-specific implementations selected per target and by Cargo
feature flags.

Video is software VP8/VP9 (libvpx) and AV1 (libaom), with optional
hardware encoding through the `hwcodec` feature (an FFmpeg-based
wrapper over vendor encoders such as NVENC, Quick Sync and
VideoToolbox).

## They built their own protocol, and that's the right call

RustDesk is **not VNC, not RDP, not Guacamole at the wire level**. It
is a custom protobuf-over-TCP protocol with **KCP** (a fast ARQ reliable
UDP) underneath for transport, plus hole-punching rendezvous. The team
owns the key exchange, the codec negotiation, the relay semantics, and
the mobile-friendly compression. The cost is real: every part of that
protocol is theirs to secure, with no shared RDP or VNC review behind it.

The two-server split is the classic VoIP/P2P architecture:

- **`hbbs`** — the ID/rendezvous server on port 21116 (TCP + UDP). Tiny
  packet-per-online-client traffic; a small VPS is enough.
- **`hbbr`** — the relay server on port 21117. Forwards opaque TCP
  traffic when direct P2P fails.

The relay sees ciphertext only, because session encryption happens at the
application layer with the host's public key. The split is deliberate:
hbbs is essentially a directory (different trust posture, different
scaling profile), hbbr is a packet forwarder (different scale, different
cost). This is the same architecture Janus/Mediasoup and WebRTC SFU
designs converge on.

## End-to-end encryption is the headline

The crypto stack is the part of RustDesk that is genuinely strong:

- **Key exchange**: Curve25519 public-key boxes (NaCl `crypto_box`).
- **Symmetric cipher**: XSalsa20 stream cipher with Poly1305 MAC
  (NaCl `secretbox`).
- **Library**: `sodiumoxide` — Rust bindings to libsodium.
- **Key distribution**: the self-hosted `hbbs` generates an Ed25519
  key pair (`id_ed25519` / `id_ed25519.pub`); you paste the public key
  into the client under Settings → Network → ID/Relay Server.

The relay hop is encrypted, which means a compromised `hbbr` cannot
read session contents. The metadata is exposed (which IDs are online,
traffic volume per session).

There are two documented footguns:

1. **Direct-IP / LAN mode is unencrypted by design** (the FAQ is
   explicit). Direct IP access is disabled by default for this reason.
2. **Key mismatch errors are common.** The hbbs key is per-server;
   clients must be told which key to trust, and the first connection must
   deliver the key.

## The security history is real

RustDesk has a public CVE record. CVE-2024-25140 flagged that the
Windows installer added a test code-signing certificate to the trusted
root store (the vendor disputes its severity). In March 2026 a batch of
client CVEs was published covering config import, the heartbeat and
API sync loop and client signalling (for example CVE-2026-30783,
CVE-2026-30791, CVE-2026-30795 and CVE-2026-30798); a matching server
CVE from the same batch was later withdrawn. Anyone self-hosting should
run the latest client and server releases and should firewall `hbbs`
and `hbbr` so only the clients that need them can reach them.

## The Pro split is real

The OSS edition is fully self-hostable and includes end-to-end
encryption, file transfer, audio, clipboard, multi-monitor, Wake-on-LAN,
privacy mode, 2FA TOTP, and the whiteboard. The Pro edition gates:

- **Web console, address book and audit log** (all Pro plans).
- **Login users and managed devices**, with limits set by the plan.
- **OIDC SSO and the custom client generator** (higher Pro plans).
- **The integrated web client**, which needs a large enough Pro plan.

Pro is an annual licence for a server you host yourself; the pricing
page is explicit that it is not a SaaS subscription. You are paying for
software on infrastructure you operate, which is itself notable.

The OSS-only path is genuinely usable for a 1-to-1 remote-support
workflow. It is not a polished enterprise product on par with
TeamViewer or AnyDesk for non-technical end users.

## Where RustDesk is the best choice

- A technical user who wants to self-host an end-to-end-encrypted
  remote-desktop with mobile clients.
- An SMB that can accept a paid Pro licence for the audit logs,
  address book, and web console.
- A privacy-conscious user replacing TeamViewer or AnyDesk.

## Where RustDesk is not the right choice

- A non-technical user who wants to "just connect to my mom's PC."
  TeamViewer or AnyDesk will be easier.
- An enterprise with hundreds of endpoints and MDM requirements.
  TeamViewer is still the incumbent.
- A user who needs sub-16ms latency for creative work. Parsec is the
  right tool.
- A user who needs a clientless browser-based gateway. Apache
  Guacamole is the open-source answer there.
- Anyone self-hosting without firewalling `hbbs` aggressively.

## Deployment notes

Self-hosting is the explicit default path. The `rustdesk-server` repo
ships Docker Compose, Kubernetes manifests, and bare-metal instructions.
The required ports are:

| Port | Purpose |
|---|---|
| 21114 | TCP — Pro web console, without an SSL proxy |
| 21115 | TCP — NAT type test |
| 21116 | TCP + UDP — ID registration and rendezvous (hbbs) |
| 21117 | TCP — Relay (hbbr) |
| 21118-21119 | TCP — WebSocket, for the web client |

TLS is optional and supported via Let's Encrypt behind nginx/Caddy. The
relay traffic is end-to-end-encrypted at the application layer regardless
of TLS, so TLS is for control-channel authentication, not for media
confidentiality. Generate a Curve25519 keypair on the server, paste the
public half into the client. Keep the server on its latest release.

## Developer lessons worth borrowing

- **The "Rust + Flutter" split is right for cross-platform system apps.**
  Rust owns the system layer (capture, codec, networking, crypto);
  Flutter owns the UI. The FFI bridge is `flutter_rust_bridge` with type
  generation.
- **The two-server split (`hbbs` + `hbbr`) is the classic VoIP/P2P
  pattern.** Different scaling profiles, different trust posture,
  different cost. Worth studying for any project that needs rendezvous
  + relay.
- **Rolling your own protocol means owning its security review.** The
  2026 client CVEs around config import and sync are the cost. The
  lesson: if you must roll your own, audit the parsing and sync paths
  before shipping, not after.
- **Hardware-accelerated capture is platform-specific.** The `scrap`
  crate is the right abstraction: one interface, platform-specific
  impls selected per target and by Cargo feature flags.
- **The web client gives up direct TCP hole punching.** Browsers don't
  expose raw TCP, so the web client goes over WebSocket through the
  server.

## How RustDesk compares

The "remote access" market is dominated by closed-source SaaS.
RustDesk is the strongest open-source answer for direct TCP/UDP
remote control across Windows, macOS, Linux, iOS, Android, and the
browser.

| Project | License | Self-host | Cross-platform | "Direct" connection | Browser client | License | Best for |
|---|---|---|---|---|---|---|---|
| **RustDesk** | AGPL-3.0 (server + client) | Yes (one Docker image, hbbs + hbbr) | Windows, macOS, Linux, iOS, Android, Web (Flutter) | Yes (default, with relay fallback) | Yes (Flutter web; Pro adds more features) | Free for personal use; Pro adds audit logs, 2FA, custom branding, advanced web features | A small team or homelab that wants TeamViewer-class control without a SaaS dependency |
| **TeamViewer** | Closed-source | No (hosted service) | Windows, macOS, Linux, iOS, Android, Web | No (always routed through TeamViewer servers) | Yes | Paid | A large enterprise with vendor support contracts and global compliance needs |
| **AnyDesk** | Closed-source | No (hosted service) | Windows, macOS, Linux, iOS, Android, Web | No | Yes | Paid | A team that wants a lighter, faster alternative to TeamViewer |
| **Parsec** | Closed-source | No (hosted service) | Windows, macOS, Linux, Android | Direct P2P with NAT traversal | No | Free for personal use; paid for teams | Low-latency cloud gaming, design work, collaboration on graphically intensive apps |
| **NoMachine** | Free for personal use / commercial license | No (hosted service) | Windows, macOS, Linux, iOS, Android | Direct | Yes (HTML5) | Free for personal use | A user who wants a polished NX protocol with hardware acceleration |
| **Apache Guacamole** | Apache-2.0 (server) | Yes (HTML5 + Java) | Browser only (clientless) | Direct through gateway | Yes (browser-only) | Free | A sysadmin who wants a browser-based bastion to RDP/VNC/SSH without per-user clients |
| **MeshCentral** | Apache-2.0 | Yes (Node.js) | Browser + native agents | Through MeshCentral server | Yes | Free | An admin who wants a self-hosted management console with remote desktop, terminal, and file transfer |

**Pick RustDesk** if you want a TeamViewer-class experience on your
own hardware with an AGPL-3.0 license and a real self-host
story.

**Pick TeamViewer / AnyDesk** if your organisation has a vendor
contract and you need SLA-backed support.

**Pick Parsec** if the workload is graphical (design, video,
games) and you want the lowest possible latency.

**Pick NoMachine** if you want a polished NX protocol with hardware
acceleration and do not need self-hosting.

**Pick Apache Guacamole** if the deployment is a browser-only bastion
that needs to broker RDP, VNC, and SSH sessions centrally.

**Pick MeshCentral** if you want a self-hosted management console
with remote desktop, terminal, and file transfer in one tool.

## Verified sources

- RustDesk repository: <https://github.com/rustdesk/rustdesk>
- RustDesk server docs — `hbbs` (relay) and `hbbr` (relay) Docker
  images at <https://rustdesk.com/docs/en/self-host/>.
- License — `LICENSE` in the repository (AGPL-3.0).
- Pro tier features — <https://rustdesk.com/pricing>.
- Comparison facts about other products — drawn from each vendor's
  own published feature pages; not affiliated reviews.
