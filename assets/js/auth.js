// HAWASSA TECHSPACE AUTHENTICATION

const supabase = window.supabaseClient;

// GOOGLE SIGN IN
const googleLogin = document.getElementById("googleLogin");

if (googleLogin) {
  googleLogin.addEventListener("click", async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google"
    });

    if (error) alert(error.message);
  });
}

// GITHUB SIGN IN
const githubLogin = document.getElementById("githubLogin");

if (githubLogin) {
  githubLogin.addEventListener("click", async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github"
    });

    if (error) alert(error.message);
  });
}

// EMAIL AND PASSWORD SIGN IN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("authMessage");

    message.textContent = "Signing in...";

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      message.textContent = error.message;
    } else {
      message.textContent = "Login successful!";
      window.location.href = "index.html";
    }
  });
}

// CREATE NEW ACCOUNT
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("authMessage");

    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match.";
      return;
    }

    message.textContent = "Creating your account...";

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        },
        emailRedirectTo: window.location.origin + "/login.html"
      }
    });

    if (error) {
      message.textContent = error.message;
    } else {
      message.textContent =
        "Account created! Please check your email to confirm your account.";
    }
  });
}
