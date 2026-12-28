const get = s => document.querySelector(s)
const shot = get('#shot'), zoom = get('#lightbox'), demo = get('#demo'), panel = get('#panel')
const views = {
  Today: ['Today screen with five inboxes and eleven messages waiting for replies','Five inboxes. Two businesses. One list of 11 messages marked for a reply.'],
  Reply: ['A draft reply from the Northstar mailbox','Reply to Kevin from Northstar, then move to the next business without switching inboxes.'],
  Shared: ['Pricing request sent to a shared Microsoft 365 mailbox','Rachel wrote to Northstar Ops. Replying uses the shared address and its signature, even from All Inboxes.']
}
document.querySelectorAll('[data-view]').forEach(button => button.onclick = () => {
  const view = button.dataset.view
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
  shot.src = 'MailRally-' + view + '.jpg'
  shot.alt = views[view][0]
  get('#caption').textContent = views[view][1]
})
get('#zoom').onclick = () => {
  const image = get('#lightbox img')
  image.src = shot.src
  image.alt = shot.alt
  zoom.showModal()
  zoom.scrollLeft = zoom.scrollWidth - zoom.clientWidth
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = e => {
    const box = dialog.getBoundingClientRect()
    if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) dialog.close()
  }
})
const messages = [
  ['Rachel Kim','Pricing for a 12-location dental group?','Could you send pricing and tell us if Atlas integrates with our practice management software?','ops@northstar.example','Hi Rachel,\n\nWhich software do you use, and how many people need access? I’ll check compatibility and pricing.'],
  ['Wei Zhang','Recycled nylon shipment','Do you want to move the first shipment to air freight?','alex@bluepeak.example','Hi Wei,\n\nCould you send the additional cost and earliest delivery date before we decide?'],
  ['Kevin Brooks','Intro: Meridian Retail ops team','Could we find time next week for a demo of Atlas?','alex@northstar.example','Hi Kevin,\n\nThanks for reaching out. Would Tuesday or Wednesday afternoon work for a demo?']
]
let index, sent
function draw(){
  if(index === messages.length){
    panel.innerHTML = '<h3 tabindex="-1">Three addresses. No account switching.</h3><p>MailRally selected the right sender for each reply. Nothing was delivered.</p><p class="result">Simulated replies: '+sent+' &nbsp;·&nbsp; Skipped: '+(3-sent)+'</p><div class="actions"><button class="primary" id="again">Try again</button><button id="done">Done</button></div>'
    if (listing) {
      const link = document.createElement('a')
      link.href = listing
      link.textContent = 'View on the Mac App Store'
      get('#panel').append(link)
    }
    get('#again').onclick = start
    get('#done').onclick = () => demo.close()
  } else {
    const [name,subject,body,address,draft] = messages[index]
    const identity = ['Northstar Ops · Shared mailbox','Bluepeak · Second business','Northstar · Individual mailbox'][index]
    const kind = ['shared','business','work'][index]
    const signature = ['Alex Morgan · Northstar Operations', 'Alex Morgan · Bluepeak', 'Alex Morgan · Northstar Analytics'][index]
    panel.innerHTML = '<div class="meta">'+(index+1)+' of 3 · '+name+'</div><h3 tabindex="-1">'+subject+'</h3><p>'+body+'</p><label class="identity '+kind+'" for="draft">Reply from '+address+'<small>'+identity+'</small></label><textarea id="draft" autocomplete="off" spellcheck="false"></textarea><div class="signature">Signature <strong>'+signature+'</strong></div><div class="actions"><button class="primary" id="send">Simulate send</button><button id="skip">Skip</button></div><small>Sample reply for this demo. Edit it or skip ahead. Nothing is sent.</small>'
    get('#draft').value = draft
    get('#draft').oninput = e => get('#send').disabled = !e.target.value.trim()
    get('#send').onclick = () => {sent++;index++;draw()}
    get('#skip').onclick = () => {index++;draw()}
  }
  panel.querySelector('h3').focus({preventScroll:true})
  demo.scrollTop = 0
}
function start(){index = 0;sent = 0;draw()}
document.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => {demo.showModal();start()})
demo.onclose = () => panel.replaceChildren()

// Paste the verified Apple product page or Apple campaign link into the mailrally-store meta tag at launch.
function appleListing(value) {
  try {
    const url = new URL(value)
    if (url.origin !== 'https://apps.apple.com' || url.username || url.password ||
        !/^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?id[1-9]\d{5,}\/?$/.test(url.pathname)) return null
    return url.href
  } catch { return null }
}
const listing = appleListing(get('meta[name="mailrally-store"]').content)
if (listing) {
  document.querySelectorAll('[data-store]').forEach(a => { a.href = listing; a.hidden = false })
  get('header [data-store]').textContent = 'Mac App Store'
  get('#store-title').textContent = '$19.99, once.'
  get('#store-copy').textContent = 'Buy once on the Mac App Store. Apple handles your purchase, installation and updates.'
  get('#where').textContent = 'MailRally is available exclusively on the Mac App Store for Apple silicon Macs.'
  get('#subscription-answer').textContent = 'No MailRally subscription. The Mac app is a one-time purchase. Your email provider’s usual fees still apply.'
  get('.intro .actions').prepend(get('.intro [data-store]'))
  get('.intro [data-store]').className = 'primary'
  get('.intro [data-store]').textContent = 'View on Mac App Store'
  get('.intro [data-demo]').className = 'demo-secondary'
  get('.intro [data-demo]').textContent = 'Try the demo'
  get('.intro small').textContent = 'One-time purchase for Apple silicon Macs.'
}
if(location.hash==='#shared-demo' && !demo.open){demo.showModal();start()}
