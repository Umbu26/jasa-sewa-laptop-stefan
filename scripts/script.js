const container = document.querySelector(".container");

firebase.auth().onAuthStateChanged((user) => {
  if (user) {
    Dashboard(user);
  } else {
    Landing();
  }
});

const Dashboard = (user) => {
  const laptops = [
    {
      name: "MacBook Pro M3",
      price: "550k",
      spec: "16GB RAM / 512GB SSD",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    },
    {
      name: "ROG Strix G16",
      price: "450k",
      spec: "i9 / RTX 4070 / 32GB",
      img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500",
    },
    {
      name: "Dell XPS 15",
      price: "380k",
      spec: "OLED Touch / i7 / 16GB",
      img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
    },
  ];

  const element = document.createElement("div");
  element.classList.add("Dashboard");
  element.innerHTML = `
    <header class="header-rental">
        <div class="user-pill">
            <div class="foto-user" style="background-image: url(${
              user.photoURL
            })"></div>
            <span>Halo, ${user.displayName.split(" ")[0]}</span>
        </div>
        <button data-button="logout" style="background:none; border:none; color:#ef4444; cursor:pointer; font-weight:600;">Logout</button>
    </header>

    <h2 style="margin-bottom: 20px;">Unit Laptop Tersedia</h2>
    <div class="laptop-grid">
        ${laptops
          .map(
            (lp) => `
            <div class="laptop-card">
                <div class="lp-img" style="background-image: url('${lp.img}')"></div>
                <div class="lp-info">
                    <h3 style="font-size: 1.1rem;">${lp.name}</h3>
                    <p style="color: #94a3b8; font-size: 0.8rem; margin-top: 5px;">${lp.spec}</p>
                    <div style="margin-top: 15px; display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: 700; color: #3b82f6;">Rp ${lp.price}<small style="color:#94a3b8; font-weight:400;">/hari</small></span>
                    </div>
                    <button class="btn-sewa">Sewa Sekarang</button>
                </div>
            </div>
        `
          )
          .join("")}
    </div>
  `;

  const logoutBtn = element.querySelector(`[data-button="logout"]`);
  logoutBtn.onclick = () => firebase.auth().signOut();

  container.innerHTML = "";
  container.appendChild(element);
};

const Landing = () => {
  const element = document.createElement("div");
  element.classList.add("Landing");
  element.innerHTML = `
    <div style="font-size: 40px; margin-bottom: 10px;">💻</div>
    <h2>LaptopRent</h2>
    <p style="color: #94a3b8; font-size: 0.9rem; margin-top: 10px;">Masuk dengan Google untuk menyewa laptop premium secara instan.</p>
    <button data-button="login">
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width="18">
        Lanjutkan dengan Google
    </button>
  `;

  container.innerHTML = "";
  container.appendChild(element);

  const loginBtn = element.querySelector(`[data-button="login"]`);
  loginBtn.onclick = () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    firebase
      .auth()
      .signInWithPopup(provider)
      .catch((err) => alert(err.message));
  };
};
