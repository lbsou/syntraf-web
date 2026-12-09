// SYNTRAF : choix du rôle et de la plateforme, puis la procédure d'installation correspondante (FR / EN).
(function () {
  "use strict";

  var T = {
    fr: {
      skip: "Aller à l'installation",
      navLabel: "Sections", navWhy: "pourquoi", navHow: "comment ça marche", navInstall: "installer",
      heroEyebrow: "// mesure active · auto-hébergée · hors ligne",
      tagline: "La perte, la gigue et la latence entre tous vos sites, mesurées en continu.",
      ctaInstall: "installer", ctaSource: "code source",
      fig1: "maillage de mesure", meshLoss: "0,2 %",
      fig1Foot: "5 sondes · chacune mesure toutes les autres · dans les deux sens",
      meshTitle: "Cinq sondes qui se mesurent deux à deux",
      whyEyebrow: "// ce que les écrans verts ne montrent pas", whyTitle: "pourquoi.",
      whyLead: "Savoir comment votre réseau se comporte pour vos utilisateurs, avant qu'ils appellent le soutien.",
      why1Title: "Les appels coupent, mais tout est vert.",
      why1Text: "Les graphes de débit disent si un lien est plein, pas s'il porte bien une conversation. SYNTRAF mesure ce que vivent les utilisateurs : perte, gigue, délai et note de qualité vocale (MOS), par lien et par sens.",
      why2Title: "« Est-ce le réseau ? »",
      why2Text: "Chaque site est mesuré vers tous les autres, en permanence : la réponse est déjà là, avec l'historique qui montre quand ça a commencé et quels liens sont touchés.",
      why3Title: "Tenir les fournisseurs à leurs engagements.",
      why3Text: "Des semaines de mesures par lien et par sens : des faits à poser sur la table quand on discute d'un contrat ou d'un niveau de service.",
      why4Title: "Voir le problème avant la panne.",
      why4Text: "Chaque lien est comparé à son propre comportement habituel : un lien soudain pire que d'habitude est signalé, même s'il est encore « up ».",
      howEyebrow: "// des sondes, un serveur, chez vous", howTitle: "comment ça marche.",
      howLead: "De petites sondes placées dans vos bureaux, centres de données et sites distants s'échangent un trafic de test léger, jour et nuit. Un serveur central recueille les résultats, les affiche et alerte dès qu'un lien se comporte moins bien que d'habitude.",
      fig2: "architecture", dgSites: "// vos sites", dgProbe: "sonde", dgHq: "siège", dgBranch: "succursale",
      dgDc: "centre de données", dgResults: "résultats et journaux, chiffrés", dgServer: "serveur SYNTRAF",
      dgPremises: "sur vos serveurs", dgDashboards: "tableaux de bord", dgMap: "carte en direct", dgAlerts: "alertes",
      flow1Title: "installer le serveur.",
      flow1Text: "Sur une machine Linux, Windows ou macOS. Il arrive complet : interface web, base de données et tableaux de bord, déjà reliés.",
      flow2Title: "installer une sonde par site.",
      flow2Text: "Un petit service sur n'importe quel ordinateur ou machine virtuelle Linux, Windows ou Mac.",
      flow3Title: "approuver les sondes.",
      flow3Text: "Dans l'interface web, choisissez quels sites mesurent lesquels. Les mesures démarrent aussitôt.",
      termTitle: "trafic de test", termProfile: "// profil « appel vocal », par lien",
      termRate: "débit       ≈ 87 kb/s dans chaque sens",
      termMeasures: "mesures     perte · gigue · délai · MOS",
      termWays: "sens        aller et retour, séparément",
      termConfig: "configuration depuis l'interface web, aucun fichier à éditer sur les sites",
      fig3: "carte en direct", fig3Alt: "Carte en direct de SYNTRAF : les sites et la qualité de chaque lien",
      fig4: "tableaux de bord grafana", fig4Alt: "Tableaux de bord Grafana de SYNTRAF",
      tagsLabel: "Pour les équipes TI", tag1: "chez vous, sans nuage", tag2: "installation hors ligne",
      tag3: "connexions chiffrées et authentifiées", tag4: "mises à jour signées, par vagues", tag5: "derrière NAT",
      tag6: "rôles admin et lecture seule", tag7: "journal d'audit", tag8: "API REST", tag9: "français et anglais",
      installEyebrow: "// une archive, aucune connexion requise", installTitle: "installer.",
      installLead: "Choisissez le rôle de la machine et sa plateforme : la procédure s'affiche, commandes prêtes à copier.",
      procLabel: "procédure", procEmpty: "// choisissez un rôle et une plateforme",
      closing: "// mesurer le réseau, plutôt que le deviner.",
      roleLegend: "Cette machine sera",
      roleServer: "le serveur", roleServerHint: "interface web, VictoriaMetrics et Grafana",
      roleProbe: "une sonde", roleProbeHint: "mesure vers les autres sondes",
      platformLegend: "Sur", macosHint: "Apple silicon",
      footCurrent: "Version courante", footSource: "Code source et documentation", footReleases: "versions publiées",
      footProject: "// projet", footTools: "// outils", footPublished: ", publiée le {d}",
      download: "Télécharger", downloadTitle: "Télécharger le package",
      offline: "La machine n'a pas accès à Internet ? Copiez l'archive dessus (scp, clé USB) : l'installation se fait sans réseau.",
      orCurl: "Ou directement sur la machine :",
      verify: "Vérifier l'empreinte SHA-256",
      install: "Installer", installAdmin: "Installer, dans un terminal (PowerShell ou invite de commandes) lancé en administrateur",
      installUser: "Installer, dans un terminal ordinaire (PowerShell ou invite de commandes)",
      modeLegend: "Installation",
      modeAdmin: "Administrateur (service, mesure en permanence)",
      modeUser: "Sans droits admin (poste de travail, mesure pendant la session)",
      userNotes: "La sonde s'installe dans votre profil et démarre à l'ouverture de votre session : elle ne mesure que pendant que la session est ouverte. Elle n'ouvre aucun port : elle mesure elle-même les deux sens.",
      userServer: "Il faut un serveur SYNTRAF 0.45.298 ou plus récent ; avec un serveur plus ancien, cochez « Behind NAT » dans la fiche de la sonde.",
      userPolicy: "Si la politique du poste interdit d'exécuter des programmes depuis votre profil (AppLocker, antivirus), l'installation le dit : voyez avec votre service informatique.",
      probeFields: "Indiquez le serveur et le jeton d'enrôlement : ils s'insèrent dans la commande.",
      fServer: "Adresse du serveur", fToken: "Jeton d'enrôlement",
      tokenWhere: "Le jeton s'affiche à la fin de l'installation du serveur ; on le retrouve dans l'interface, Server › Tokens.",
      serverInstalls: "Le script installe SYNTRAF, VictoriaMetrics et Grafana, les relie et crée les services. Il affiche ensuite les adresses, le jeton des sondes et l'emplacement des mots de passe.",
      probeInstalls: "Le script installe la sonde et son service ; elle se présente aussitôt au serveur.",
      open: "Ouvrir l'interface",
      openText: "Interface web : {web}, compte admin, mot de passe dans {pw}.",
      grafanaText: "Grafana : {gf}, compte admin, mot de passe dans {gpw}. Les tableaux de bord SYNTRAF y sont déjà.",
      ports: "Ports à ouvrir sur le serveur : 6531/tcp pour les sondes, 5000/tcp pour l'interface, 3000/tcp pour Grafana.",
      nextServer: "Ensuite : créez un groupe de mesure dans l'interface, puis installez les sondes.",
      accept: "Accepter la sonde",
      acceptText: "Dans l'interface du serveur, page Clients, section « En attente d'approbation » : acceptez-la. Le serveur lui envoie ses flux et les mesures commencent.",
      macIperf: "macOS : il n'existe pas encore de iperf3v pour Mac. Installez d'abord iperf3 (3.17 ou plus récent), par exemple avec Homebrew : {brew}",
      macQuarantine: "Archive téléchargée avec un navigateur ? Retirez la quarantaine de macOS avant d'installer : {xattr}",
      macUntested: "Le package macOS n'a pas encore été essayé sur un Mac.",
      update: "Mettre à jour ou désinstaller",
      updateText: "Mettre à jour : installez le package d'une version plus récente de la même façon ; la configuration, les mesures et l'identité de l'hôte (ses clés) sont gardées. Désinstaller : {un} dans le dossier du package ; l'identité est gardée pour une réinstallation ({purge} efface aussi identité, configuration et données).",
      copy: "Copier", copied: "Copié", srv: "<serveur>", tok: "<jeton>",
      missing: "Ce package n'est pas publié pour la version {v}. Les autres sont dans les releases GitHub.",
      choose: "",
      mib: "Mio"
    },
    en: {
      skip: "Skip to installation",
      navLabel: "Sections", navWhy: "why", navHow: "how it works", navInstall: "install",
      heroEyebrow: "// active measurement · self-hosted · offline",
      tagline: "Loss, jitter and latency between all your sites, measured continuously.",
      ctaInstall: "install", ctaSource: "source code",
      fig1: "measurement mesh", meshLoss: "0.2%",
      fig1Foot: "5 probes · each one measures all the others · in both directions",
      meshTitle: "Five probes measuring each other in pairs",
      whyEyebrow: "// what the green screens don't show", whyTitle: "why.",
      whyLead: "Know how your network feels to your users, before they call the help desk.",
      why1Title: "Calls break up, but everything is green.",
      why1Text: "Bandwidth graphs show how full a link is, not how well it carries a conversation. SYNTRAF measures what users experience: loss, jitter, delay and a voice quality score (MOS), per link and per direction.",
      why2Title: "“Is it the network?”",
      why2Text: "Every site is measured against every other one, all the time: the answer is already there, with the history to show when it started and which links are affected.",
      why3Title: "Hold your carriers to their commitments.",
      why3Text: "Weeks of measurements per link and per direction: facts to put on the table when you discuss a contract or a service level.",
      why4Title: "See a problem before it becomes an outage.",
      why4Text: "Each link is compared with its own normal behavior: a link that is suddenly worse than usual is flagged, even if it is still “up”.",
      howEyebrow: "// probes, a server, on your premises", howTitle: "how it works.",
      howLead: "Small probes placed in your offices, data centers and remote sites exchange light test traffic around the clock. A central server collects the results, shows them and raises an alert as soon as a link behaves worse than usual.",
      fig2: "architecture", dgSites: "// your sites", dgProbe: "probe", dgHq: "head office", dgBranch: "branch",
      dgDc: "data center", dgResults: "results and logs, encrypted", dgServer: "SYNTRAF server",
      dgPremises: "on your premises", dgDashboards: "dashboards", dgMap: "live map", dgAlerts: "alerts",
      flow1Title: "install the server.",
      flow1Text: "On one Linux, Windows or macOS machine. It comes complete: web interface, database and dashboards, already connected together.",
      flow2Title: "install a probe at each site.",
      flow2Text: "A small service on any Linux, Windows or Mac computer or virtual machine.",
      flow3Title: "approve the probes.",
      flow3Text: "In the web interface, choose which sites measure which. Measurements start at once.",
      termTitle: "test traffic", termProfile: "// “voice call” profile, per link",
      termRate: "rate        ≈ 87 kb/s in each direction",
      termMeasures: "measures    loss · jitter · delay · MOS",
      termWays: "direction   there and back, separately",
      termConfig: "configured from the web interface, no file to edit on the sites",
      fig3: "live map", fig3Alt: "SYNTRAF live map: the sites and the quality of every link",
      fig4: "grafana dashboards", fig4Alt: "SYNTRAF Grafana dashboards",
      tagsLabel: "For IT teams", tag1: "on your premises, no cloud", tag2: "offline installation",
      tag3: "encrypted, authenticated connections", tag4: "signed updates, in waves", tag5: "behind NAT",
      tag6: "admin and read-only roles", tag7: "audit log", tag8: "REST API", tag9: "English and French",
      installEyebrow: "// one archive, no connection needed", installTitle: "install.",
      installLead: "Choose the machine's role and platform: the procedure appears, with commands ready to copy.",
      procLabel: "procedure", procEmpty: "// choose a role and a platform",
      closing: "// measure the network instead of guessing.",
      roleLegend: "This machine will be",
      roleServer: "the server", roleServerHint: "web interface, VictoriaMetrics and Grafana",
      roleProbe: "a probe", roleProbeHint: "measures towards the other probes",
      platformLegend: "Running", macosHint: "Apple silicon",
      footCurrent: "Current version", footSource: "Source code and documentation", footReleases: "releases",
      footProject: "// project", footTools: "// tools", footPublished: ", published on {d}",
      download: "Download", downloadTitle: "Download the package",
      offline: "No Internet access on that machine? Copy the archive to it (scp, USB key): the installation needs no network.",
      orCurl: "Or straight on the machine:",
      verify: "Check the SHA-256 digest",
      install: "Install", installAdmin: "Install, in a terminal (PowerShell or Command Prompt) run as administrator",
      installUser: "Install, in an ordinary terminal (PowerShell or Command Prompt)",
      modeLegend: "Installation",
      modeAdmin: "Administrator (service, always measuring)",
      modeUser: "Without admin rights (workstation, measures while you are logged on)",
      userNotes: "The probe installs in your profile and starts when you log on: it only measures while your session is open. It opens no port: it measures both directions itself.",
      userServer: "It needs a SYNTRAF server 0.45.298 or later; with an older server, tick “Behind NAT” on the probe's page.",
      userPolicy: "If the workstation's policy forbids running programs from your profile (AppLocker, antivirus), the installation says so: ask your IT department.",
      probeFields: "Enter the server and the enrollment token: they go into the command.",
      fServer: "Server address", fToken: "Enrollment token",
      tokenWhere: "The token is shown at the end of the server installation, and in the interface under Server › Tokens.",
      serverInstalls: "The script installs SYNTRAF, VictoriaMetrics and Grafana, binds them together and creates the services. It then prints the addresses, the probe token and where the passwords are.",
      probeInstalls: "The script installs the probe and its service; the probe then introduces itself to the server.",
      open: "Open the interface",
      openText: "Web interface: {web}, account admin, password in {pw}.",
      grafanaText: "Grafana: {gf}, account admin, password in {gpw}. The SYNTRAF dashboards are already there.",
      ports: "Ports to open on the server: 6531/tcp for the probes, 5000/tcp for the interface, 3000/tcp for Grafana.",
      nextServer: "Next: create a measurement group in the interface, then install the probes.",
      accept: "Accept the probe",
      acceptText: "In the server interface, Clients page, “Waiting for approval”: accept it. The server sends it its flows and the measurements start.",
      macIperf: "macOS: there is no iperf3v for Mac yet. Install iperf3 first (3.17 or later), for instance with Homebrew: {brew}",
      macQuarantine: "Downloaded with a browser? Remove the macOS quarantine before installing: {xattr}",
      macUntested: "The macOS package has not been tried on a Mac yet.",
      update: "Update or uninstall",
      updateText: "Update: install the package of a newer version the same way; configuration, measurements and the host's identity (its keys) are kept. Uninstall: {un} in the package folder; the identity is kept for a reinstallation ({purge} also erases identity, configuration and data).",
      copy: "Copy", copied: "Copied", srv: "<server>", tok: "<token>",
      missing: "This package is not published for version {v}. The others are in the GitHub releases.",
      mib: "MiB"
    }
  };

  var TARGET = { debian: "linux-x86_64", rhel: "linux-x86_64", alpine: "linux-musl-x86_64",
                 windows: "windows-x86_64", macos: "macos-arm64" };
  var CONF = { linux: "/etc/syntraf-{r}", macos: "/usr/local/etc/syntraf-{r}", windows: "C:\\ProgramData\\SYNTRAF\\{r}" };
  var R = window.SYNTRAF_RELEASE || { version: "?", files: {}, base: "" };
  var state = { lang: "fr", role: null, platform: null, server: "", token: "", mode: "admin" };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function t(key, vars) {
    var s = (T[state.lang][key] !== undefined ? T[state.lang][key] : T.fr[key]) || "";
    s = esc(s);
    Object.keys(vars || {}).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function code(s) { return "<code>" + esc(s) + "</code>"; }
  function cmd(text) {
    return '<div class="cmd"><pre>' + esc(text) + '</pre><button type="button" data-copy>' + t("copy") + "</button></div>";
  }
  // Valeur saisie : mise entre apostrophes si elle contient autre chose que des caractères sûrs pour le shell
  function shellArg(v, placeholder) {
    v = v.trim();
    if (!v) return placeholder;
    return /^[A-Za-z0-9._:@\/-]+$/.test(v) ? v : "'" + v.replace(/'/g, "'\\''") + "'";
  }
  // install.cmd passe ses paramètres à PowerShell (-File) : guillemets doubles, retirés par cmd.exe comme par PowerShell
  function cmdArg(v, placeholder) {
    v = v.trim();
    if (!v) return placeholder;
    return /^[A-Za-z0-9._:@\/-]+$/.test(v) ? v : '"' + v.replace(/"/g, "") + '"';
  }

  function render() {
    var box = document.getElementById("procedure");
    if (!state.role || !state.platform) { box.innerHTML = ""; return; }
    var role = state.role, plat = state.platform, target = TARGET[plat];
    var f = R.files[role + "/" + target];
    if (!f) {
      box.innerHTML = '<p class="missing">' + t("missing", { v: esc(R.version) }) +
        ' <a href="https://github.com/lbsou/syntraf/releases">GitHub releases</a></p>';
      return;
    }
    var win = plat === "windows", mac = plat === "macos";
    // Sonde Windows sans droits admin (install.ps1 -User) : proposée si l'installateur publié la connaît
    var offerUser = role === "probe" && win && R.userInstall === true;
    var user = offerUser && state.mode === "user";
    var url = R.base + f.name;
    var dir = f.name.replace(/\.(tar\.gz|zip)$/, "");
    var conf = CONF[win ? "windows" : mac ? "macos" : "linux"].replace("{r}", role);
    var sep = win ? "\\" : "/";
    var size = Math.round(f.size / 1048576) + " " + t("mib");
    var html = '<ol class="steps">';

    // 1. Télécharger
    html += "<li><h3>" + t("downloadTitle") + "</h3>" +
      '<a class="download" href="' + esc(url) + '">' + t("download") + " <span>" + esc(f.name) + "</span><small>" + size + "</small></a>" +
      "<p class=\"note\">" + t("offline") + "</p>" +
      "<details><summary>" + t("orCurl") + "</summary>" +
      cmd(win ? "curl.exe -LO " + url : "curl -LO " + url) + "</details>" +
      "<details><summary>" + t("verify") + "</summary><p class=\"sha\">" + esc(f.sha256) + "</p>" +
      cmd(win ? "(Get-FileHash " + f.name + ").Hash -eq '" + f.sha256.toUpperCase() + "'"
              : "echo '" + f.sha256 + "  " + f.name + "' | " + (mac ? "shasum -a 256 -c" : "sha256sum -c")) +
      "</details></li>";

    // 2. Installer
    html += "<li><h3>" + t(user ? "installUser" : win ? "installAdmin" : "install") + "</h3>";
    if (offerUser) {
      html += '<fieldset class="choice mode"><legend>' + t("modeLegend") + '</legend><div class="options">' +
        ["admin", "user"].map(function (m) {
          return '<label><input type="radio" name="mode" value="' + m + '"' + (state.mode === m ? " checked" : "") +
            "><span><b>" + t(m === "admin" ? "modeAdmin" : "modeUser") + "</b></span></label>";
        }).join("") + "</div></fieldset>";
    }
    if (mac) {
      html += '<p class="note">' + t("macIperf", { brew: code("brew install iperf3") }) + "</p>" +
              '<p class="note">' + t("macQuarantine", { xattr: code("xattr -dr com.apple.quarantine " + f.name) }) + "</p>";
    }
    if (role === "probe") {
      html += "<p>" + t("probeFields") + '</p><div class="fields">' +
        '<label>' + t("fServer") + '<input id="f-server" autocomplete="off" spellcheck="false" placeholder="10.0.0.5" value="' + esc(state.server) + '"></label>' +
        '<label>' + t("fToken") + '<input id="f-token" autocomplete="off" spellcheck="false" value="' + esc(state.token) + '"></label></div>';
    }
    var args = "";
    if (role === "probe") {
      var ps = T[state.lang].srv, pt = T[state.lang].tok;
      args = win ? " -Server " + cmdArg(state.server, ps) + " -Token " + cmdArg(state.token, pt)
                 : " --server " + shellArg(state.server, ps) + " --token " + shellArg(state.token, pt);
    }
    html += cmd(win
      ? "tar -xf " + f.name + "\ncd " + dir + "\n.\\install.cmd" + (user ? " -User" : "") + args
      : "tar xzf " + f.name + "\ncd " + dir + "\nsudo ./install.sh" + args);
    if (user) {
      html += '<p class="note">' + t("userNotes") + '</p><p class="note">' + t("userServer") + "</p>" +
              '<p class="note">' + t("userPolicy") + "</p>";
    } else {
      html += '<p class="note">' + t(role === "server" ? "serverInstalls" : "probeInstalls") + "</p>";
    }
    if (role === "probe") html += '<p class="note">' + t("tokenWhere") + "</p>";
    if (mac) html += '<p class="note">' + t("macUntested") + "</p>";
    html += "</li>";

    // 3. Ouvrir l'interface / accepter la sonde
    if (role === "server") {
      html += "<li><h3>" + t("open") + "</h3>" +
        "<p>" + t("openText", { web: code("https://" + T[state.lang].srv + ":5000"), pw: code(conf + sep + "config.toml.initial_admin_password") }) + "</p>" +
        "<p>" + t("grafanaText", { gf: code("http://" + T[state.lang].srv + ":3000"), gpw: code(conf + sep + "grafana-admin-password") }) + "</p>" +
        '<p class="note">' + t("ports") + "</p>" +
        "<p>" + t("nextServer") + "</p></li>";
    } else {
      html += "<li><h3>" + t("accept") + "</h3><p>" + t("acceptText") + "</p></li>";
    }
    html += "</ol>";

    html += '<div class="after"><details><summary>' + t("update") + "</summary><p>" +
      t("updateText", { un: code(user ? ".\\uninstall.cmd -User" : win ? ".\\uninstall.cmd" : "sudo ./uninstall.sh"), purge: code(win ? "-Purge" : "--purge") }) +
      "</p></details></div>";

    box.innerHTML = html;
    bindFields();
  }

  function bindFields() {
    ["server", "token"].forEach(function (k) {
      var el = document.getElementById("f-" + k);
      if (!el) return;
      el.addEventListener("input", function () {
        state[k] = el.value;  // brut : les espaces ne se retirent qu'à la construction de la commande
        var pos = el.selectionStart;
        render();
        var again = document.getElementById("f-" + k);
        again.focus();
        try { again.setSelectionRange(pos, pos); } catch (e) { /* champ sans sélection */ }
      });
    });
  }

  // Date de publication de la release (release.js, AAAA-MM-JJ), écrite dans la langue de la page ; rien sans date
  function showPublished() {
    var el = document.getElementById("published");
    if (!el) return;
    var d = /^\d{4}-\d{2}-\d{2}$/.test(R.published || "") ? new Date(R.published + "T00:00:00Z") : null;
    if (!d || isNaN(d)) { el.textContent = ""; return; }
    var text = d.toLocaleDateString(state.lang === "fr" ? "fr-CA" : "en-CA",
                                    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
    el.textContent = (T[state.lang].footPublished || T.fr.footPublished).split("{d}").join(text);
  }

  function applyLang(lang) {
    state.lang = T[lang] ? lang : "fr";
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (T[state.lang][k] !== undefined) el.textContent = T[state.lang][k];
    });
    [["data-i18n-alt", "alt"], ["data-i18n-aria", "aria-label"]].forEach(function (a) {
      document.querySelectorAll("[" + a[0] + "]").forEach(function (el) {
        var v = T[state.lang][el.getAttribute(a[0])];
        if (v !== undefined) el.setAttribute(a[1], v);
      });
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang));
    });
    document.title = "SYNTRAF";
    showPublished();
    try { localStorage.setItem("syntraf-lang", state.lang); } catch (e) { /* stockage refusé */ }
    render();
  }

  // #server/debian : lien direct vers une procédure
  function fromHash() {
    var m = /^#(server|probe)\/(debian|rhel|alpine|windows|macos)$/.exec(location.hash);
    if (!m) return;
    state.role = m[1]; state.platform = m[2];
    document.querySelector('input[name="role"][value="' + m[1] + '"]').checked = true;
    document.querySelector('input[name="platform"][value="' + m[2] + '"]').checked = true;
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (b) {
      var text = b.previousElementSibling.textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () {
        b.textContent = t("copied"); b.classList.add("done");
        setTimeout(function () { b.textContent = t("copy"); b.classList.remove("done"); }, 1600);
      }, function () {
        var r = document.createRange(); r.selectNodeContents(b.previousElementSibling);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      });
      return;
    }
    var l = e.target.closest("[data-lang]");
    if (l) applyLang(l.getAttribute("data-lang"));
  });

  document.addEventListener("change", function (e) {
    if (e.target.name === "mode") { state.mode = e.target.value; render(); return; }
    if (e.target.name === "role" || e.target.name === "platform") {
      state[e.target.name] = e.target.value;
      if (state.role && state.platform) history.replaceState(null, "", "#" + state.role + "/" + state.platform);
      render();
    }
  });

  document.getElementById("version").textContent = R.version;
  fromHash();
  window.addEventListener("hashchange", function () { fromHash(); render(); });  // lien partagé, page déjà ouverte
  var saved = null;
  try { saved = localStorage.getItem("syntraf-lang"); } catch (e) { /* stockage refusé */ }
  var param = new URLSearchParams(location.search).get("lang");
  applyLang(param || saved || ((navigator.language || "fr").slice(0, 2) === "fr" ? "fr" : "en"));
})();
