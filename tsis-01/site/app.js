const supportedLocales = ["kk", "ru", "en"];
const languageErrors = {
  kk: "Тілді жүктеу мүмкін болмады. Бетті жаңартып көріңіз.",
  ru: "Не удалось загрузить язык. Попробуйте обновить страницу.",
  en: "The language file could not be loaded. Please reload the page.",
};

const languageLinks = [...document.querySelectorAll("[data-locale]")];
const status = document.querySelector("#language-status");
const pageUrl = new URL(window.location.href);

function requestedLocale() {
  const value = new URL(window.location.href).searchParams.get("lang");
  return supportedLocales.includes(value) ? value : "en";
}

function applyLocale(locale, messages) {
  document.documentElement.lang = locale;
  document.title = messages.metaTitle;
  document.querySelector('meta[name="description"]').content = messages.metaDescription;

  for (const element of document.querySelectorAll("[data-i18n]")) {
    const key = element.dataset.i18n;
    if (Object.hasOwn(messages, key)) {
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

async function loadLocale(locale) {
  status.textContent = "";
  const response = await fetch(`locales/${locale}.json`);
  if (!response.ok) {
    throw new Error(`Locale request failed with HTTP ${response.status}`);
  }
  const messages = await response.json();
  applyLocale(locale, messages);
}

async function selectLocale(locale, updateHistory) {
  if (!supportedLocales.includes(locale)) {
    locale = "en";
  }
  if (updateHistory) {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lang", locale);
    history.pushState({ locale }, "", nextUrl);
  }

  try {
    await loadLocale(locale);
  } catch (error) {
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
  void selectLocale(requestedLocale(), false);
});

void selectLocale(requestedLocale(), false);
