/* index.html 専用スクリプト: 多言語切替 / BGM ON/OFF / 「遊ぶ」ボタンの決定音 */
(() => {
  'use strict';

  const I18N = {
    ja: {
      subtitle: '🕹️ わくわくゲームセンター 🕹️',
      soundEnable: '🎵 音声を有効化',
      soundOn: '🔊 SOUND: ON',
      soundOff: '🔇 SOUND: OFF',
      arkTitle: 'ノアの箱舟ゲーム',
      arkDesc: 'やってきた動物を乗せるか、乗せないか選ぶだけの簡単ゲームだよ',
      edenTitle: 'エデンの園ゲーム',
      edenDesc: 'エデンの園にやってきた人たちを天使で追い返すだけの簡単ゲームだよ',
      playBtn: '遊ぶ (PLAY)'
    },
    kana: {
      subtitle: '🕹️ わくわく げーむせんたー 🕹️',
      soundEnable: '🎵 おとを ゆうこうにする',
      soundOn: '🔊 おと: ON',
      soundOff: '🔇 おと: OFF',
      arkTitle: 'のあの はこぶね げーむ',
      arkDesc: 'やってきた どうぶつを のせるか、のせないか えらぶだけの かんたん げーむだよ',
      edenTitle: 'えでんの その げーむ',
      edenDesc: 'えでんの そのに やってきた ひとたちを てんしで おいかえすだけの かんたん げーむだよ',
      playBtn: 'あそぶ (PLAY)'
    },
    en: {
      subtitle: '🕹️ FUN BIBLE ARCADE 🕹️',
      soundEnable: '🎵 Enable Sound',
      soundOn: '🔊 SOUND: ON',
      soundOff: '🔇 SOUND: OFF',
      arkTitle: "Noah's Ark Game",
      arkDesc: 'A simple game where you choose whether to board each arriving animal or turn it away!',
      edenTitle: 'Garden of Eden: Defense',
      edenDesc: 'A simple defense game where you guide angels to turn away intruders from the Garden of Eden!',
      playBtn: 'PLAY'
    }
  };

  const i18n = I18n.create(I18N);
  const t = (key, ...args) => i18n.t(key, ...args);

  const BGM_NOTES = [
    261.63, 329.63, 392.00, 523.25, // C E G C
    293.66, 349.23, 440.00, 587.33, // D F A D
    329.63, 392.00, 493.88, 659.25, // E G B E
    349.23, 440.00, 523.25, 698.46  // F A C F
  ];
  // ファミコン風の決定音（ピピッと上昇）
  const CLICK_SE = { type: 'square', vol: 0.1, volCurve: 'exp', dur: 0.15, notes: [[0, 523.25], [0.06, 1046.5]] };

  const soundBtn = document.getElementById('soundBtn');
  let noteIndex = 0;
  let soundInitialized = false;

  const bgm = GameAudio.createLoop(150, () => ({
    type: 'triangle', vol: 0.05, volEnd: 0.005, volCurve: 'exp', dur: 0.12,
    notes: [[0, BGM_NOTES[noteIndex++ % BGM_NOTES.length]]]
  }));

  function updateSoundBtn() {
    if (!soundInitialized) {
      soundBtn.textContent = t('soundEnable');
    } else {
      soundBtn.textContent = t(bgm.playing ? 'soundOn' : 'soundOff');
    }
  }

  function setBgm(on) {
    soundInitialized = true;
    if (on) bgm.start(); else bgm.stop();
    updateSoundBtn();
  }

  // 最初のクリックで BGM 開始（ブラウザの自動再生制限対策）
  document.addEventListener('click', () => {
    GameAudio.init();
    if (!bgm.playing) setBgm(true);
  }, { once: true });

  soundBtn.addEventListener('click', e => {
    e.stopPropagation();
    GameAudio.init();
    setBgm(!bgm.playing);
  });

  // 決定音を鳴らしてから遷移
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const url = btn.getAttribute('href');
      GameAudio.play(CLICK_SE);
      setTimeout(() => { window.location.href = url; }, 150);
    });
  });

  i18n.onChange(updateSoundBtn);
  i18n.init(document.getElementById('lang-switch'));
  updateSoundBtn();
})();
