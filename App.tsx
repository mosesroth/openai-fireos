import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, ScrollView } from 'react-native';
import OpenAI from 'react-native-openai';

/**
 * Minimal react-native-openai demo for Fire OS (Fire TV).
 *
 * react-native-openai is a NATIVE HTTP client for the OpenAI API — its real
 * work is a network round-trip (JS -> native -> HTTPS -> OpenAI -> back), so
 * this demo does a real chat.create() call and shows the model's reply.
 *
 * Fire OS is standard React Native on Android, so the library's native module
 * compiles via Gradle in the normal build and autolinking wires it up — no
 * module-resolver presets or platform ports (that's a Vega concern, not Fire OS).
 *
 * ── BRING YOUR OWN KEY ──────────────────────────────────────────────────────
 * Put your OpenAI API key below (or wire it in from a secret store). The key is
 * NOT checked in. Get one at https://platform.openai.com/api-keys. A key needs
 * a small amount of account credit for the completions endpoint to return 200.
 */
const OPENAI_API_KEY = 'sk-REPLACE_WITH_YOUR_OPENAI_API_KEY';

export default function App() {
  const [status, setStatus] = useState('Calling OpenAI…');
  const [reply, setReply] = useState('');

  useEffect(() => {
    (async () => {
      if (OPENAI_API_KEY.indexOf('REPLACE_WITH_YOUR') !== -1) {
        setStatus('Add your OpenAI API key in App.tsx (OPENAI_API_KEY).');
        return;
      }
      try {
        // Key only, no organization — matches the OpenAI quickstart (`new OpenAI()`).
        const openai = new OpenAI({ apiKey: OPENAI_API_KEY });
        const res = await openai.chat.create({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: 'Say hello from Fire OS in one short sentence.' }],
        });
        const text =
          res?.choices?.[0]?.message?.content ??
          JSON.stringify(res).slice(0, 300);
        setStatus('OpenAI responded (native HTTP round-trip verified):');
        setReply(String(text));
      } catch (e: any) {
        // Note: the underlying Kotlin SDK can throw on a non-2xx response — a
        // real error (bad key / no credit) surfaces here as an exception.
        setStatus('OpenAI call failed:');
        setReply(String(e?.message ?? e));
      }
    })();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>react-native-openai</Text>
      <Text style={styles.status}>{status}</Text>
      {reply ? <Text style={styles.reply}>{reply}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: '#ffffff', fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  status: { color: '#7ee787', fontSize: 15, textAlign: 'center' },
  reply: { color: '#c9d1d9', fontSize: 13, marginTop: 14, textAlign: 'center' },
});
