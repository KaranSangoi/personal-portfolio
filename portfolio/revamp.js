(() => {
  for (const group of document.querySelectorAll('[data-examples]')) {
    const buttons=Array.from(group.querySelectorAll('button[data-case]'));
    for (const button of buttons) {
      button.addEventListener('click', ()=>{
        const result=group.querySelector('template[data-case-result="'+button.dataset.case+'"]');
        if (!result) return;
        group.querySelector('[data-case-title]').textContent=result.content.querySelector('strong').textContent;
        group.querySelector('[data-case-body]').textContent=result.content.querySelector('p').textContent;
        for(const one of buttons)one.setAttribute('aria-pressed',String(one===button));
      });
    }
  }
  for(const film of document.querySelectorAll('.service-film')){
    const video=film.querySelector('video');
    const start=film.querySelector('[data-film-start]');
    if(start){
      // One clear play button first; the player's own controls appear once it starts.
      start.hidden=false;
      video.controls=false;
      start.addEventListener('click',()=>{video.play().catch(()=>{});video.focus({preventScroll:true});});
      video.addEventListener('play',()=>{
        start.hidden=true;video.controls=true;
        for(const other of document.querySelectorAll('.service-film video'))if(other!==video)other.pause();
      });
    }
    for(const button of film.querySelectorAll('[data-film-chapter]')){
      button.hidden=false;
      button.previousElementSibling.hidden=true;
      button.addEventListener('click',()=>{
        const at=Number(button.dataset.filmChapter);
        if(!Number.isFinite(at))return;
        video.currentTime=at;
        video.play().catch(()=>{});
        video.scrollIntoView({block:'center',behavior:'instant'});
        video.focus({preventScroll:true});
      });
    }
  }
  const publicAddress='hello@imkaransangoi.com';
  const publicTopics={ai:'AI integration',ads:'Google and Meta Ads',launch:'App or software launch',web:'Business website',other:'Something else'};
  for(const draft of document.querySelectorAll('form[data-email-draft]')){
    const submit=draft.querySelector('[data-draft-start]'),copy=draft.querySelector('[data-draft-copy]'),status=draft.parentElement.querySelector('[data-enquiry-status]');
    const selected=new URLSearchParams(location.search).get('project');
    if(!draft.hasAttribute('data-fixed-topic')&&Object.hasOwn(publicTopics,selected))draft.elements.topic.value=selected;
    const makeDraft=()=>{
      if(!draft.reportValidity())return null;
      const subject='Website enquiry: '+(publicTopics[draft.elements.topic.value]??publicTopics.other);
      const body=draft.elements.message.value.trim()+'\n\n'+draft.elements.name.value.trim()+'\n'+draft.elements.email.value.trim();
      return {subject,body};
    };
    const report=text=>{status.textContent=text;status.dataset.state='draft';status.focus();};
    const showManual=(draftText)=>{
      const manual=document.createElement('textarea');manual.readOnly=true;
      manual.setAttribute('aria-label','Email draft text to copy');
      manual.value=draftText;
      status.replaceChildren(document.createTextNode('Copy the email below, then send it yourself.'),manual);
      manual.focus();manual.select();
    };
    submit.disabled=false;submit.hidden=false;copy.hidden=false;
    draft.addEventListener('submit',event=>{
      event.preventDefault();
      const value=makeDraft();if(!value)return;
      report('Draft prepared. Send it in your email app. Nothing has been sent yet.');
      location.href='mailto:'+publicAddress+'?subject='+encodeURIComponent(value.subject)+'&body='+encodeURIComponent(value.body);
    });
    copy.addEventListener('click',async()=>{
      const value=makeDraft();if(!value)return;
      const draftText='To: '+publicAddress+'\nSubject: '+value.subject+'\n\n'+value.body;
      try{await navigator.clipboard.writeText(draftText);report('Email text copied. Paste it into your email app and send it.');}
      catch{showManual(draftText);}
    });
  }
  for(const form of document.querySelectorAll('form[data-enquiry]')) init(form);
  function init(form) {
  const status = form.parentElement.querySelector('[data-enquiry-status]');
  const submit = form.querySelector('[type="submit"]');
  const choices = new Set(['ai', 'ads', 'launch', 'web', 'other']);
  const fields = ['name','email','topic','message','website'];
  const topic=form.hasAttribute('data-fixed-topic')?form.elements.topic.value:new URLSearchParams(location.search).get('project');
  if (choices.has(topic)) form.elements.topic.value = topic;
  const sitesPreview = location.hostname.endsWith('.chatgpt.site');
  const isPreview = sitesPreview || form.hasAttribute('data-synthetic-preview');
  let lastBody='', requestKey='';
  if (isPreview) {
    const note = document.createElement('p');
    note.className = 'v3-preview-note';
    note.textContent = 'Private preview. Use test@example.com. This saves a test enquiry without emailing anyone. ';
    const inbox=document.createElement('a');
    inbox.href='/preview-inbox';
    inbox.textContent='View test inbox';
    if(sitesPreview) note.append(inbox);
    const sub=document.querySelector('.v3-contact-sub');
    if(sub) sub.textContent='Use sample details to test the form. No meeting or account needed.';
    form.before(note);
  }
  function show(state,text,focus=false) {
    status.dataset.state=state;
    status.textContent=text;
    if (focus) status.focus();
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || !form.reportValidity()) return;
    const values = Object.fromEntries(fields.map(field => [field, form.elements[field].value.trim()]));
    if (values.name.length < 2 || values.message.length < 10 || !choices.has(values.topic)) {
      show('error','Please add your name, choose a topic and tell me a little more about what you need.',true);
      return;
    }
    const body=JSON.stringify(values);
    if (body!==lastBody) {
      lastBody=body;
      requestKey=typeof crypto.randomUUID==='function'?crypto.randomUUID():'';
    }
    const headers={'Content-Type':'application/json','Accept':'application/json'};
    if (requestKey) headers['Idempotency-Key']=requestKey;
    submit.disabled=true;
    form.setAttribute('aria-busy','true');
    show('pending','Sending your message…');
    const control = new AbortController();
    const timeout = setTimeout(()=>control.abort(),15000);
    try {
      const response = await fetch(form.dataset.endpoint, {
        method:'POST',
        credentials:'same-origin',
        headers,
        body,
        signal:control.signal
      });
      const result = await response.json().catch(()=>null);
      if (response.ok && result?.ok === true && (result.delivery === 'preview' || result.delivery === 'email')) {
        lastBody='';
        requestKey='';
        form.reset();
        if (choices.has(topic)) form.elements.topic.value=topic;
        show('success',result.delivery==='preview'?'Test enquiry recorded in the private preview. No email was sent.':'Thanks. Your enquiry was sent.',true);
      } else if (result?.code === 'verification_failed' || result?.code === 'verification_unavailable') {
        show('error','Couldn’t verify your browser. Your message is still here. Please try again or use the email link below.',true);
      } else if (response.status === 429) {
        show('error','Too many attempts. Please wait a little and try again. Your message is still here.',true);
      } else if (response.status === 400 || response.status === 422) {
        show('error','Please check your name, email and message, then try again. Your message is still here.',true);
      } else {
        show('error','I couldn’t confirm your message was received. Your draft is still here.',true);
      }
    } catch {
      show('error','I couldn’t confirm your message was received. Your draft is still here.',true);
    } finally {
      clearTimeout(timeout);
      form.removeAttribute('aria-busy');
      submit.disabled=false;
    }
  });
  }
})();
