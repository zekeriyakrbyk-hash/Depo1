# Neon Sprint 3D — Unity migration starter

This is a separate Unity project scaffold for the Depo2-to-Unity migration.
Depo2 is not modified.

## Open
1. Extract this ZIP.
2. In Unity Hub choose **Add > Add project from disk**.
3. Select this folder.
4. Open with a compatible Unity 6 editor.

## Included
- C# runner model, lane movement, jump and run animation
- C# game loop, score, levels, lives, obstacles and crystal pickups
- C# cosmetic catalog, wallet, equipment, daily outfit trial and appearance settings
- C# radio-browser lookup with host fallback and audio streaming
- C# sound, volume and vibration preferences

## Important limitations
This is a code migration starter, not a release-ready playable game.
A Unity scene, camera, environment, touch UI, obstacle/pickup prefabs, Android build settings,
verified Google Play billing adapter, AdMob adapter, save-data migration, and device testing
still need to be completed in Unity Editor. The scripts have not been compiled in Unity here.

The old Capacitor purchase and ad plugins cannot be used directly in a Unity player.
Never grant purchased currency until Google Play/RevenueCat confirms the purchase.
Do not add signing keys, passwords, or private credentials to this project.
