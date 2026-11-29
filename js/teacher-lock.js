/* ===================== TEACHER LOCK =====================
   For screens that only the teacher should open (classroom slides). It uses the
   Teacher Dashboard sign-in: same Firebase account, same browser. No password is
   typed on the lesson page and nothing is saved here.
   Use: TeacherLock.isTeacher().then(yes => ...). It rejects when it cannot check.
   This hides the screen from students. It cannot hide text that is already inside
   the website files. */
(function(){
  'use strict';
  const SDK = 'https://www.gstatic.com/firebasejs/10.13.2/';
  const here = document.currentScript.src;
  const CONFIG = new URL('../teacher/js/teacher-firebase-config.js', here).href;
  let configP = null;
  function loadConfig(){
    if(typeof TEACHER_UID !== 'undefined') return Promise.resolve();
    configP = configP || new Promise((res, rej)=>{
      const s = document.createElement('script'); s.src = CONFIG;
      s.onload = res; s.onerror = ()=>{ configP = null; s.remove(); rej(new Error('config')); };
      document.head.appendChild(s);
    });
    return configP;
  }
  async function isTeacher(){
    await loadConfig();
    const [appMod, authMod] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js')]);
    /* The same app name as the dashboard, so both read the same saved sign-in. */
    const app = appMod.getApps().find(a => a.name === 'teacherDashboard') || appMod.initializeApp(TEACHER_FIREBASE_CONFIG, 'teacherDashboard');
    const auth = authMod.getAuth(app);
    await auth.authStateReady();
    return !!auth.currentUser && auth.currentUser.uid === TEACHER_UID;
  }
  window.TeacherLock = { isTeacher, dashboard: new URL('../teacher/index.html', here).href };
})();
