# react-native-openai on Fire OS (Fire TV)

A minimal, working React Native app that calls the [OpenAI API](https://github.com/candlefinance/react-native-openai)
from a Fire OS / Fire TV device using the native `react-native-openai` client.

![react-native-openai returning a chat completion on a Fire TV device](docs/screenshot.png)

*Verified on a physical Fire TV device: `chat.create()` performs a real native
HTTPS round-trip to `api.openai.com` and the model's reply renders on screen.*

## What this verifies

`react-native-openai` is a **native HTTP client** — its real work is a network
round-trip (`JS → native → HTTPS → OpenAI → back`), not a pure-JS wrapper. This
demo does a real `chat.create()` call and displays the completion, which proves
the native module links and the full request path works on Fire OS.

| Package | Role |
|---|---|
| `react-native-openai` | native OpenAI HTTP client (`new OpenAI()`, `chat.create()`) |

## Fire OS notes

Fire OS is **standard React Native on Android**, so there's nothing special to
wire up: the library's native module compiles via Gradle in the normal build and
autolinking connects it. No module-resolver presets or platform-ported packages
(that's a Vega-specific concern, not Fire OS).

**Caveat — non-2xx responses:** the underlying Kotlin SDK (`com.aallam.openai`)
can throw an uncaught exception on a non-2xx HTTP response (e.g. a bad key or an
account with no credit) rather than resolving with an error object. The success
path (a real completion) works cleanly; wrap calls in `try/catch` and expect the
error to arrive as a thrown exception, as this demo does.

## Add your API key

The API key is **not** checked in. Open `App.tsx` and set:

```ts
const OPENAI_API_KEY = 'sk-...your key...';
```

Get a key at <https://platform.openai.com/api-keys>. The completions endpoint
needs a small amount of account credit to return `200` — a brand-new unfunded
key will error.

## Build & run

Requires the Android SDK + a Fire OS device reachable over adb
(`adb devices` should list it).

```bash
npm install

# Standalone (embedded JS, no Metro needed):
cd android && ./gradlew assembleRelease && cd ..
adb -s <SERIAL> install -r android/app/build/outputs/apk/release/app-release.apk
adb -s <SERIAL> shell am start -n com.example.openaifireos/.MainActivity

# OR, dev mode (needs Metro running):
npx react-native start &
cd android && ./gradlew assembleDebug && cd ..
adb -s <SERIAL> install -r android/app/build/outputs/apk/debug/app-debug.apk
```

## References

- [react-native-openai](https://github.com/candlefinance/react-native-openai)
- [OpenAI API keys](https://platform.openai.com/api-keys)
