// 가격은 앱 상점과 같다: 포스터 100, 러그 160, 소파 300, 네온 280, 램프 120, 책상 260, 스피커 240, 창문 320, 블루 벽 150
const STEP = [
  [0, '누구나 스툴과 화분으로 시작해요.', '스툴과 화분만 있는 처음 방'],
  [1, '<b>100P</b>로 스타트 포스터를 걸었어요.', '포스터가 걸린 방'],
  [3, '<b>300P</b>로 포스터에 트랙 러그까지 깔았어요.', '포스터와 트랙 러그가 있는 방'],
  [5, '<b>500P</b>면 트랙 러그 위에 블루 소파도 놓을 수 있어요.', '트랙 러그와 블루 소파가 있는 방'],
  [10, '<b>1,000P</b>로 소파, 러그, 포스터, 네온사인, 램프까지 갖췄어요.', '소파와 네온사인이 켜진 방'],
  [20, '<b>2,000P</b>면 책상, 스피커, 도시 창문에 벽 색까지 바꿔요.', '파란 벽에 가구가 가득한 방'],
]
const r = document.getElementById('km'), box = document.getElementById('rooms'), imgs = [box.firstElementChild]
const load = () => STEP.forEach(([k, , alt], i) => { if (!i || imgs[i]) return; const m = new Image(1000, 940); m.src = `./img/room${k}.webp`; m.alt = alt; box.append(m); imgs[i] = m })
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { load(); o.disconnect() } }, { rootMargin: '600px' }).observe(box)
const show = () => {
  load(); const i = +r.value, [k, text] = STEP[i]
  document.getElementById('kmv').textContent = k; document.getElementById('got').innerHTML = text; r.setAttribute('aria-valuetext', k + 'km'); r.style.setProperty('--v', i * 20 + '%')
  imgs.forEach((m, n) => { m.classList.toggle('on', n === i); m.setAttribute('aria-hidden', n !== i) })
}
r.addEventListener('input', show); show()
