(function () {
  const I18N = {
    vi: {
      heroTitle: "Tạo khóa RSA 2048-bit",
      heroDesc: "Tạo cặp khóa trực tiếp trên trình duyệt bằng Web Crypto API. Công cụ này chạy 100% client-side và phù hợp để deploy dạng web tĩnh trên GitHub Pages.",
      badge: "Local-first · Không gửi dữ liệu ra server",
      languageLabel: "Ngôn ngữ",
      themeToggle: "Đổi giao diện",
      securityLabel: "Lưu ý bảo mật:",
      securityNotice: "khóa riêng tải về ở dạng PEM chưa mã hóa. Chỉ dùng để test/dev hoặc hãy bảo vệ file khóa bằng biện pháp lưu trữ an toàn.",
      generate: "Tạo cặp khóa mới",
      verifyPair: "Kiểm tra cặp khóa",
      copyBoth: "Sao chép cả 2 khóa",
      downloadBundle: "Tải bundle .txt",
      clearKeys: "Xóa khóa",
      metaAlgorithm: "Thuật toán",
      metaKeySize: "Độ dài khóa",
      metaSource: "Nguồn khóa",
      metaCreatedAt: "Thời điểm",
      metaFingerprint: "Fingerprint SHA-256 (public)",
      privateTitle: "Khóa riêng",
      privateDesc: "PKCS#8 PEM — giữ bí mật",
      publicTitle: "Khóa công khai",
      publicDesc: "SPKI PEM — có thể chia sẻ",
      copy: "Sao chép",
      downloadPrivate: "Tải khóa riêng",
      downloadPublic: "Tải khóa công khai",
      togglePrivateHide: "Ẩn khóa riêng",
      togglePrivateShow: "Hiện khóa riêng",
      proTitle: "Tiện ích Pro",
      proDesc: "Export JWK JSON để tích hợp hệ thống khác và import PEM từ nguồn ngoài để kiểm tra cặp khóa.",
      exportTitle: "Export JWK",
      exportDesc: "Xuất khóa hiện tại sang chuẩn JSON Web Key (.jwk.json).",
      downloadPrivateJwk: "Tải private JWK",
      downloadPublicJwk: "Tải public JWK",
      importTitle: "Import PEM & Verify",
      importDesc: "Dán private/public PEM từ ngoài vào, hệ thống sẽ kiểm tra tính hợp lệ và đồng bộ vào giao diện.",
      importPrivatePlaceholder: "Dán private key PEM...",
      importPublicPlaceholder: "Dán public key PEM...",
      importVerify: "Import & Kiểm tra",
      sourceGenerated: "Tạo mới",
      sourceImported: "Import",
      verifyHint: "Dùng \"Kiểm tra cặp khóa\" để xác minh private/public key khớp nhau.",
      generating: "Đang tạo cặp khóa RSA 2048-bit…",
      generatedOk: "Đã tạo cặp khóa thành công.",
      keyPairValid: "Cặp khóa hợp lệ.",
      keyPairInvalid: "Xác minh cặp khóa thất bại.",
      verifying: "Đang kiểm tra cặp khóa…",
      verifySuccess: "Xác minh thành công: private/public key khớp nhau.",
      verifyFail: "Xác minh thất bại: private/public key không khớp.",
      verifyError: "Không thể xác minh",
      cleared: "Đã xóa khóa khỏi trang.",
      copiedPrivate: "Đã sao chép khóa riêng.",
      copiedPublic: "Đã sao chép khóa công khai.",
      copiedBoth: "Đã sao chép cả khóa riêng và khóa công khai.",
      downloaded: "Đã tải",
      noContentCopy: "Chưa có nội dung để sao chép.",
      noContentDownload: "Chưa có nội dung để tải.",
      needKeysForExport: "Cần có key pair hợp lệ để export JWK.",
      importNeedBoth: "Vui lòng nhập cả private PEM và public PEM.",
      importing: "Đang import và kiểm tra key pair…",
      importOk: "Import thành công và key pair hợp lệ.",
      errorPrefix: "Lỗi"
    },
    en: {
      heroTitle: "RSA 2048-bit Key Generator",
      heroDesc: "Generate key pairs directly in your browser with Web Crypto API. This tool is 100% client-side and ready for static hosting on GitHub Pages.",
      badge: "Local-first · No server data transfer",
      languageLabel: "Language",
      themeToggle: "Toggle theme",
      securityLabel: "Security note:",
      securityNotice: "downloaded private keys are unencrypted PEM files. Use for testing/dev or protect them with secure storage.",
      generate: "Generate new key pair",
      verifyPair: "Verify key pair",
      copyBoth: "Copy both keys",
      downloadBundle: "Download bundle .txt",
      clearKeys: "Clear keys",
      metaAlgorithm: "Algorithm",
      metaKeySize: "Key size",
      metaSource: "Source",
      metaCreatedAt: "Timestamp",
      metaFingerprint: "SHA-256 fingerprint (public)",
      privateTitle: "Private key",
      privateDesc: "PKCS#8 PEM — keep secret",
      publicTitle: "Public key",
      publicDesc: "SPKI PEM — safe to share",
      copy: "Copy",
      downloadPrivate: "Download private key",
      downloadPublic: "Download public key",
      togglePrivateHide: "Hide private key",
      togglePrivateShow: "Show private key",
      proTitle: "Pro utilities",
      proDesc: "Export JWK JSON for integrations and import PEM from external sources for key-pair checks.",
      exportTitle: "Export JWK",
      exportDesc: "Export current keys as JSON Web Key (.jwk.json).",
      downloadPrivateJwk: "Download private JWK",
      downloadPublicJwk: "Download public JWK",
      importTitle: "Import PEM & Verify",
      importDesc: "Paste private/public PEM from external sources, validate the pair, and sync it to the UI.",
      importPrivatePlaceholder: "Paste private key PEM...",
      importPublicPlaceholder: "Paste public key PEM...",
      importVerify: "Import & verify",
      sourceGenerated: "Generated",
      sourceImported: "Imported",
      verifyHint: "Use \"Verify key pair\" to validate that private/public keys match.",
      generating: "Generating RSA 2048-bit key pair…",
      generatedOk: "Key pair generated successfully.",
      keyPairValid: "Key pair is valid.",
      keyPairInvalid: "Key-pair verification failed.",
      verifying: "Verifying key pair…",
      verifySuccess: "Verification succeeded: private/public keys match.",
      verifyFail: "Verification failed: private/public keys do not match.",
      verifyError: "Unable to verify",
      cleared: "Keys removed from page.",
      copiedPrivate: "Private key copied.",
      copiedPublic: "Public key copied.",
      copiedBoth: "Both keys copied.",
      downloaded: "Downloaded",
      noContentCopy: "No content to copy yet.",
      noContentDownload: "No content to download yet.",
      needKeysForExport: "A valid key pair is required to export JWK.",
      importNeedBoth: "Please provide both private PEM and public PEM.",
      importing: "Importing and validating key pair…",
      importOk: "Import successful and key pair is valid.",
      errorPrefix: "Error"
    }
  };

  const dom = {
    generateButton: document.querySelector("#generate"),
    verifyButton: document.querySelector("#verify"),
    copyBothButton: document.querySelector("#copy-both"),
    downloadBundleButton: document.querySelector("#download-bundle"),
    clearButton: document.querySelector("#clear"),
    togglePrivateButton: document.querySelector("#toggle-private"),
    themeToggleButton: document.querySelector("#theme-toggle"),
    localeSelect: document.querySelector("#locale-select"),
    downloadPrivateJwkButton: document.querySelector("#download-private-jwk"),
    downloadPublicJwkButton: document.querySelector("#download-public-jwk"),
    importVerifyButton: document.querySelector("#import-verify"),
    keysSection: document.querySelector("#keys"),
    metaSection: document.querySelector("#meta"),
    status: document.querySelector("#status"),
    verifyResult: document.querySelector("#verify-result"),
    privateOutput: document.querySelector("#private-key"),
    publicOutput: document.querySelector("#public-key"),
    importPrivate: document.querySelector("#import-private"),
    importPublic: document.querySelector("#import-public"),
    metaTime: document.querySelector("#meta-time"),
    metaFingerprint: document.querySelector("#meta-fingerprint"),
    metaSource: document.querySelector("#meta-source")
  };

  const defaultTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const savedTheme = localStorage.getItem("rsa-keygen-theme");
  const savedLocale = localStorage.getItem("rsa-keygen-locale");

  const state = {
    locale: I18N[savedLocale] ? savedLocale : "vi",
    theme: savedTheme === "dark" || savedTheme === "light" ? savedTheme : defaultTheme,
    privateVisible: true,
    currentKeyPair: null
  };

  function t(key) {
    return I18N[state.locale][key] || key;
  }

  function setStatus(message, kind) {
    dom.status.textContent = message;
    dom.status.dataset.kind = kind || "";
  }

  function setVerifyMessage(message, kind) {
    dom.verifyResult.textContent = message;
    dom.verifyResult.style.color = kind === "error" ? "var(--danger)" : kind === "success" ? "var(--success)" : "var(--text-soft)";
  }

  function toPem(label, bytes) {
    const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
    const base64Chunks = btoa(binary).match(/.{1,64}/g) || [];
    return `-----BEGIN ${label}-----\n${base64Chunks.join("\n")}\n-----END ${label}-----`;
  }

  function pemToBytes(pem) {
    const content = pem
      .replace(/-----BEGIN [^-]+-----/g, "")
      .replace(/-----END [^-]+-----/g, "")
      .replace(/\s/g, "");
    if (!content) {
      throw new Error("PEM is empty or invalid.");
    }
    const binary = atob(content);
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  }

  function toHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  async function computePublicFingerprint(spkiBytes) {
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", spkiBytes));
    return toHex(digest);
  }

  async function importPemPair(privatePem, publicPem, extractable) {
    const privateKey = await crypto.subtle.importKey(
      "pkcs8",
      pemToBytes(privatePem),
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      extractable,
      ["sign"]
    );
    const publicKey = await crypto.subtle.importKey(
      "spki",
      pemToBytes(publicPem),
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      extractable,
      ["verify"]
    );
    return { privateKey, publicKey };
  }

  async function verifyCryptoPair(privateKey, publicKey) {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", privateKey, challenge);
    return crypto.subtle.verify("RSASSA-PKCS1-v1_5", publicKey, signature, challenge);
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function setActionVisibility(isVisible) {
    dom.verifyButton.hidden = !isVisible;
    dom.copyBothButton.hidden = !isVisible;
    dom.downloadBundleButton.hidden = !isVisible;
    dom.clearButton.hidden = !isVisible;
    dom.metaSection.hidden = !isVisible;
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("rsa-keygen-theme", theme);
  }

  function updateTogglePrivateLabel() {
    dom.togglePrivateButton.textContent = state.privateVisible ? t("togglePrivateHide") : t("togglePrivateShow");
  }

  function applyI18n() {
    document.documentElement.lang = state.locale;
    dom.localeSelect.value = state.locale;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });

    if (dom.metaSource.textContent === I18N.vi.sourceGenerated || dom.metaSource.textContent === I18N.en.sourceGenerated) {
      dom.metaSource.textContent = t("sourceGenerated");
    } else if (dom.metaSource.textContent === I18N.vi.sourceImported || dom.metaSource.textContent === I18N.en.sourceImported) {
      dom.metaSource.textContent = t("sourceImported");
    }
    if (!dom.keysSection.hidden && dom.verifyResult.textContent === I18N.vi.verifyHint) {
      setVerifyMessage(t("verifyHint"));
    }
    updateTogglePrivateLabel();
  }

  async function hydrateMeta(sourceKind, publicKeyBytes) {
    dom.metaSource.textContent = sourceKind === "imported" ? t("sourceImported") : t("sourceGenerated");
    dom.metaTime.textContent = new Date().toLocaleString(state.locale === "vi" ? "vi-VN" : "en-US");
    dom.metaFingerprint.textContent = await computePublicFingerprint(publicKeyBytes);
  }

  async function generateKeys() {
    dom.generateButton.disabled = true;
    setStatus(t("generating"));
    setVerifyMessage(t("verifyHint"));

    try {
      const keyPair = await crypto.subtle.generateKey(
        {
          name: "RSASSA-PKCS1-v1_5",
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: "SHA-256"
        },
        true,
        ["sign", "verify"]
      );
      state.currentKeyPair = keyPair;

      const privateKeyBytes = new Uint8Array(await crypto.subtle.exportKey("pkcs8", keyPair.privateKey));
      const publicKeyBytes = new Uint8Array(await crypto.subtle.exportKey("spki", keyPair.publicKey));
      dom.privateOutput.value = toPem("PRIVATE KEY", privateKeyBytes);
      dom.publicOutput.value = toPem("PUBLIC KEY", publicKeyBytes);

      state.privateVisible = true;
      dom.privateOutput.style.webkitTextSecurity = "";
      updateTogglePrivateLabel();
      await hydrateMeta("generated", publicKeyBytes);

      dom.keysSection.hidden = false;
      setActionVisibility(true);
      setStatus(t("generatedOk"), "success");
    } catch (error) {
      setStatus(`${t("errorPrefix")}: ${error.message || error}`, "error");
    } finally {
      dom.generateButton.disabled = false;
    }
  }

  async function verifyCurrentKeys() {
    dom.verifyButton.disabled = true;
    setStatus(t("verifying"));
    try {
      const keyPair = await importPemPair(dom.privateOutput.value, dom.publicOutput.value, false);
      const ok = await verifyCryptoPair(keyPair.privateKey, keyPair.publicKey);
      if (!ok) {
        setVerifyMessage(t("verifyFail"), "error");
        setStatus(t("keyPairInvalid"), "error");
        return;
      }
      setVerifyMessage(t("verifySuccess"), "success");
      setStatus(t("keyPairValid"), "success");
    } catch (error) {
      setVerifyMessage(`${t("verifyError")}: ${error.message || error}`, "error");
      setStatus(`${t("verifyError")}: ${error.message || error}`, "error");
    } finally {
      dom.verifyButton.disabled = false;
    }
  }

  function clearKeys() {
    state.currentKeyPair = null;
    dom.privateOutput.value = "";
    dom.publicOutput.value = "";
    dom.metaSource.textContent = "-";
    dom.metaTime.textContent = "-";
    dom.metaFingerprint.textContent = "-";
    dom.keysSection.hidden = true;
    setActionVisibility(false);
    setVerifyMessage(t("verifyHint"));
    setStatus(t("cleared"));
  }

  async function importAndVerify() {
    const privatePem = dom.importPrivate.value.trim();
    const publicPem = dom.importPublic.value.trim();
    if (!privatePem || !publicPem) {
      setStatus(t("importNeedBoth"), "error");
      return;
    }

    dom.importVerifyButton.disabled = true;
    setStatus(t("importing"));
    try {
      const importedPair = await importPemPair(privatePem, publicPem, true);
      const ok = await verifyCryptoPair(importedPair.privateKey, importedPair.publicKey);
      if (!ok) {
        setVerifyMessage(t("verifyFail"), "error");
        setStatus(t("keyPairInvalid"), "error");
        return;
      }

      state.currentKeyPair = importedPair;
      dom.privateOutput.value = privatePem;
      dom.publicOutput.value = publicPem;
      state.privateVisible = true;
      dom.privateOutput.style.webkitTextSecurity = "";
      updateTogglePrivateLabel();

      await hydrateMeta("imported", pemToBytes(publicPem));
      dom.keysSection.hidden = false;
      setActionVisibility(true);
      setVerifyMessage(t("verifySuccess"), "success");
      setStatus(t("importOk"), "success");
    } catch (error) {
      setVerifyMessage(`${t("verifyError")}: ${error.message || error}`, "error");
      setStatus(`${t("errorPrefix")}: ${error.message || error}`, "error");
    } finally {
      dom.importVerifyButton.disabled = false;
    }
  }

  function registerEventHandlers() {
    dom.generateButton.addEventListener("click", generateKeys);
    dom.verifyButton.addEventListener("click", verifyCurrentKeys);
    dom.clearButton.addEventListener("click", clearKeys);

    dom.togglePrivateButton.addEventListener("click", () => {
      state.privateVisible = !state.privateVisible;
      dom.privateOutput.style.webkitTextSecurity = state.privateVisible ? "" : "disc";
      updateTogglePrivateLabel();
    });

    dom.themeToggleButton.addEventListener("click", () => {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    dom.localeSelect.addEventListener("change", (event) => {
      const locale = event.target.value;
      state.locale = I18N[locale] ? locale : "vi";
      localStorage.setItem("rsa-keygen-locale", state.locale);
      applyI18n();
    });

    dom.copyBothButton.addEventListener("click", async () => {
      const content = `${dom.privateOutput.value}\n\n${dom.publicOutput.value}\n`;
      try {
        await navigator.clipboard.writeText(content);
        setStatus(t("copiedBoth"), "success");
      } catch (error) {
        setStatus(`${t("errorPrefix")}: ${error.message || error}`, "error");
      }
    });

    dom.downloadBundleButton.addEventListener("click", () => {
      const content = [
        "# RSA KEY BUNDLE",
        `# Created: ${new Date().toISOString()}`,
        `# Public key fingerprint (SHA-256): ${dom.metaFingerprint.textContent}`,
        "",
        dom.privateOutput.value,
        "",
        dom.publicOutput.value,
        ""
      ].join("\n");
      downloadTextFile("rsa-key-bundle.txt", content);
      setStatus(`${t("downloaded")} rsa-key-bundle.txt.`, "success");
    });

    document.querySelectorAll("[data-copy]").forEach((button) => {
      button.addEventListener("click", async () => {
        const output = document.getElementById(button.dataset.copy);
        if (!output.value) {
          setStatus(t("noContentCopy"), "error");
          return;
        }
        try {
          await navigator.clipboard.writeText(output.value);
          setStatus(button.dataset.copy === "private-key" ? t("copiedPrivate") : t("copiedPublic"), "success");
        } catch (error) {
          setStatus(`${t("errorPrefix")}: ${error.message || error}`, "error");
        }
      });
    });

    document.querySelectorAll("[data-download]").forEach((button) => {
      button.addEventListener("click", () => {
        const output = document.getElementById(button.dataset.download);
        if (!output.value) {
          setStatus(t("noContentDownload"), "error");
          return;
        }
        downloadTextFile(button.dataset.filename, `${output.value}\n`);
        setStatus(`${t("downloaded")} ${button.dataset.filename}.`, "success");
      });
    });

    dom.downloadPrivateJwkButton.addEventListener("click", async () => {
      if (!state.currentKeyPair) {
        setStatus(t("needKeysForExport"), "error");
        return;
      }
      try {
        const jwk = await crypto.subtle.exportKey("jwk", state.currentKeyPair.privateKey);
        downloadTextFile("rsa-private.jwk.json", `${JSON.stringify(jwk, null, 2)}\n`);
        setStatus(`${t("downloaded")} rsa-private.jwk.json.`, "success");
      } catch (error) {
        setStatus(`${t("errorPrefix")}: ${error.message || error}`, "error");
      }
    });

    dom.downloadPublicJwkButton.addEventListener("click", async () => {
      if (!state.currentKeyPair) {
        setStatus(t("needKeysForExport"), "error");
        return;
      }
      try {
        const jwk = await crypto.subtle.exportKey("jwk", state.currentKeyPair.publicKey);
        downloadTextFile("rsa-public.jwk.json", `${JSON.stringify(jwk, null, 2)}\n`);
        setStatus(`${t("downloaded")} rsa-public.jwk.json.`, "success");
      } catch (error) {
        setStatus(`${t("errorPrefix")}: ${error.message || error}`, "error");
      }
    });

    dom.importVerifyButton.addEventListener("click", importAndVerify);
  }

  function initialize() {
    setTheme(state.theme);
    applyI18n();
    setVerifyMessage(t("verifyHint"));
    registerEventHandlers();
  }

  initialize();
})();
