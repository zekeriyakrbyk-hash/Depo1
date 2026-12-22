# Depo2 → Depo1 migration status

- Depo2 remains untouched.
- This ZIP is a separate Unity/C# starter project.
- Core scripts have been drafted from the JavaScript systems shared in the conversation.

## Still required before this is a playable/release build
1. Create and wire a Unity scene, camera, lighting, city/buildings and road.
2. Add Canvas UI for menu, HUD, settings, radio and cosmetic shop.
3. Wire mobile touch controls to `NeonRunnerController`.
4. Add proper obstacle/pickup colliders and validate jump/slide collision rules.
5. Add verified Google Play Billing/RevenueCat Unity integration. The Capacitor plugin in Depo2 is not a Unity plugin.
6. Add AdMob Unity integration and test ads.
7. Migrate existing WebView localStorage save data; PlayerPrefs is a different storage engine.
8. Set Android package ID/version and configure signing securely.
9. Open and compile in Unity Editor, then test on Android before building an AAB.

The C# files in this ZIP have not been compiled or device-tested here. Do not publish this starter project as a finished game.
