const supportedLocales = ["kk", "ru", "en"];
const languageErrors = {
  kk: "Тілді жүктеу мүмкін болмады. Бетті жаңартып көріңіз.",
  ru: "Не удалось загрузить язык. Попробуйте обновить страницу.",
  en: "The language file could not be loaded. Please reload the page.",
};

const languageLinks = [...document.querySelectorAll("[data-locale]")];
const status = document.querySelector("#language-status");
let localeRequestId = 0;

function requestedLocale() {
  const value = new URL(window.location.href).searchParams.get("lang");
  return {
    locale: supportedLocales.includes(value) ? value : "en",
    unsupported: value !== null && !supportedLocales.includes(value),
  };
}

function applyLocale(locale, messages) {
  document.documentElement.lang = locale;
  document.title = messages.metaTitle;
  document.querySelector('meta[name="description"]').content = messages.metaDescription;

  for (const element of document.querySelectorAll("[data-i18n]")) {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(messages, key)) {
      element.textContent = messages[key];
    }
  }

  for (const link of languageLinks) {
    const selected = link.dataset.locale === locale;
    if (selected) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
    link.href = `?lang=${link.dataset.locale}${window.location.hash || "#home"}`;
  }
}

async function loadLocale(locale, requestId) {
  const response = await fetch(`locales/${locale}.json`);
  if (!response.ok) {
    throw new Error(`Locale request failed with HTTP ${response.status}`);
  }
  const messages = await response.json();
  if (requestId !== localeRequestId) {
    return null;
  }
  applyLocale(locale, messages);
  return messages;
}

async function selectLocale(locale, updateHistory, unsupported = false) {
  const requestId = ++localeRequestId;
  if (!supportedLocales.includes(locale)) {
    locale = "en";
  }
  status.textContent = "";
  if (updateHistory) {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lang", locale);
    history.pushState({ locale }, "", nextUrl);
  }

  try {
    const messages = await loadLocale(locale, requestId);
    if (requestId !== localeRequestId) {
      return;
    }
    if (unsupported && messages) {
      status.textContent = messages.languageUnavailable;
    }
  } catch (error) {
    if (requestId !== localeRequestId) {
      return;
    }
    console.error("Unable to load locale", error);
    status.textContent = languageErrors[locale];
  }
}

for (const link of languageLinks) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    void selectLocale(link.dataset.locale, true);
  });
}

window.addEventListener("popstate", () => {
  const requested = requestedLocale();
  void selectLocale(requested.locale, false, requested.unsupported);
});

const requested = requestedLocale();
void selectLocale(requested.locale, false, requested.unsupported);
