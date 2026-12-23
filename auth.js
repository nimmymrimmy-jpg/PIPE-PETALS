/* PIPE PETALS authentication. Configure firebase-config.js before enabling sign-in. */
(() => {
  const $ = (id) => document.getElementById(id);
  const overlay = $("authOverlay");
  if (!overlay || !window.firebase) return;
  const cfg = window.PIPE_PETALS_FIREBASE_CONFIG || {};
  const configured = Boolean(cfg.apiKey && cfg.projectId && cfg.appId);
  let confirmation = null;
  let recaptcha = null;
  let registering = false;

  const status = (message, isError = false) => {
    $("authStatus").textContent = message;
    $("authStatus").style.color = isError ? "#a33f52" : "";
  };
  const show = () => { overlay.classList.add("open"); overlay.setAttribute("aria-hidden","false"); };
  const hide = () => { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden","true"); };
  $("openAuth").addEventListener("click", show);
  $("authClose").addEventListener("click", hide);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) hide(); });

  document.querySelectorAll("[data-auth-tab]").forEach((button) => button.addEventListener("click", () => {
    const admin = button.dataset.authTab === "admin";
    document.querySelectorAll("[data-auth-tab]").forEach((b) => b.classList.toggle("active", b === button));
    $("customerAuth").hidden = admin;
    $("adminAuthForm").hidden = !admin;
    status("");
  }));
  document.querySelectorAll("[data-auth-method]").forEach((button) => button.addEventListener("click", () => {
    const phone = button.dataset.authMethod === "phone";
    document.querySelectorAll("[data-auth-method]").forEach((b) => b.classList.toggle("active", b === button));
    $("emailAuthForm").hidden = phone;
    $("phoneAuthForm").hidden = !phone;
    status("");
  }));

  function requireConfig() {
    if (!configured) {
      status("Authentication setup is pending. Firebase project configuration must be added first.", true);
      return false;
    }
    return true;
  }
  function authError(error) {
    const messages = {
      "auth/invalid-email":"Please enter a valid email address.",
      "auth/weak-password":"Use a password with at least 6 characters.",
      "auth/email-already-in-use":"This email is already registered. Please log in.",
      "auth/user-not-found":"No account found. Please create an account first.",
      "auth/wrong-password":"Incorrect password. Please try again.",
      "auth/invalid-credential":"The login details are incorrect.",
      "auth/too-many-requests":"Too many attempts. Please try again later.",
      "auth/invalid-phone-number":"Enter a valid phone number with country code, e.g. +917330834578.",
      "auth/operation-not-allowed":"Enable this sign-in method in Firebase Authentication."
    };
    status(messages[error.code] || error.message || "Something went wrong. Please try again.", true);
  }
  async function saveCustomer(user) {
    await firebase.firestore().collection("users").doc(user.uid).set({
      email: user.email || null,
      phoneNumber: user.phoneNumber || null,
      displayName: user.displayName || null,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  }
  function showAccount(user, role) {
    $("accountPanel").hidden = false;
    $("accountWelcome").textContent = role === "admin" ? "Signed in as store administrator." : "Welcome to Pipe Petals!";
    $("adminDashboardLink").hidden = role !== "admin";
    $("openAuth").textContent = role === "admin" ? "Admin" : "My account";
    status("You are securely signed in.");
  }

  $("emailRegister").addEventListener("click", () => {
    registering = !registering;
    $("emailAuthSubmit").textContent = registering ? "Create account" : "Login";
    $("emailRegister").textContent = registering ? "Already have an account? Log in" : "New here? Create an account";
  });
  $("emailAuthForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!requireConfig()) return;
    const email = $("authEmail").value.trim();
    const password = $("authPassword").value;
    try {
      const result = registering
        ? await firebase.auth().createUserWithEmailAndPassword(email,password)
        : await firebase.auth().signInWithEmailAndPassword(email,password);
      if (registering) await saveCustomer(result.user);
      registering = false;
      $("emailAuthSubmit").textContent = "Login";
      showAccount(result.user,"customer");
    } catch (error) { authError(error); }
  });
  $("sendOtp").addEventListener("click", async () => {
    if (!requireConfig()) return;
    try {
      if (!recaptcha) recaptcha = new firebase.auth.RecaptchaVerifier("recaptcha-container", { size: "invisible" });
      confirmation = await firebase.auth().signInWithPhoneNumber($("authPhone").value.trim(),recaptcha);
      status("OTP sent. Please check your phone.");
    } catch (error) { authError(error); }
  });
  $("verifyOtp").addEventListener("click", async () => {
    if (!confirmation) return status("First tap Send OTP.",true);
    try {
      const result = await confirmation.confirm($("authOtp").value.trim());
      await saveCustomer(result.user);
      showAccount(result.user,"customer");
    } catch (error) { authError(error); }
  });
  $("adminAuthForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!requireConfig()) return;
    try {
      const result = await firebase.auth().signInWithEmailAndPassword($("adminEmail").value.trim(),$("adminPassword").value);
      const snap = await firebase.firestore().collection("users").doc(result.user.uid).get();
      if (!snap.exists || snap.data().role !== "admin") {
        await firebase.auth().signOut();
        return status("This account is not authorized as an admin.",true);
      }
      showAccount(result.user,"admin");
    } catch (error) { authError(error); }
  });
  $("authSignOut").addEventListener("click", async () => {
    await firebase.auth().signOut();
    $("accountPanel").hidden = true;
    $("openAuth").textContent = "Login";
    status("You have signed out.");
  });
  if (configured) {
    firebase.auth().onAuthStateChanged(async (user) => {
      if (!user) return;
      try {
        const snap = await firebase.firestore().collection("users").doc(user.uid).get();
        showAccount(user, snap.exists && snap.data().role === "admin" ? "admin" : "customer");
      } catch (_) { showAccount(user,"customer"); }
    });
  } else {
    console.info("PIPE PETALS: add Firebase web-app settings to firebase-config.js to activate authentication.");
  }
})();