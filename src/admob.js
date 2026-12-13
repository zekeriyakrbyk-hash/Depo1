import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  RewardAdPluginEvents,
} from '@capacitor-community/admob';

const TEST_REWARDED_ANDROID = 'ca-app-pub-3940256099942544/5224354917';

async function startAdMob() {
  if (Capacitor.getPlatform() === 'web') return;
  let consent = await AdMob.requestConsentInfo();
  if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
    consent = await AdMob.showConsentForm();
  }
  if (!consent.canRequestAds) return;
  await AdMob.initialize();
}

async function showRewarded(adId) {
  if (Capacitor.getPlatform() === 'web') {
    throw new Error('Native reklam yalnızca Android uygulamasında kullanılabilir.');
  }

  await startAdMob();
  const unitId = window.NEON_AD_CONFIG?.rewardedAndroid || TEST_REWARDED_ANDROID;

  await AdMob.prepareRewardVideoAd({ adId: unitId });
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = async () => {
      if (settled) return;
      settled = true;
      await Promise.allSettled([
        AdMob.removeAllListeners(),
      ]);
      resolve({ adId, rewarded: true });
    };

    AdMob.addListener(RewardAdPluginEvents.Rewarded, finish);
    AdMob.addListener(RewardAdPluginEvents.FailedToLoad, (error) => {
      if (settled) return;
      settled = true;
      reject(new Error(error?.message || 'Reklam yüklenemedi.'));
    });
    AdMob.addListener(RewardAdPluginEvents.FailedToShow, (error) => {
      if (settled) return;
      settled = true;
      reject(new Error(error?.message || 'Reklam gösterilemedi.'));
    });

    AdMob.showRewardVideoAd().catch((error) => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    });
  });
}

window.NeonAds = {
  showRewarded,
};
