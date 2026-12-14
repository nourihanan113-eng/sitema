const assistantTranslations = {
  fr: {
    name: "Assistant du Maroc",
    eyebrow: "Votre assistant de voyage",
    title: "Posez vos questions à l’assistant",
    intro: "Posez des questions sur le Maroc ou tout autre sujet. L’assistant répond dans la langue de votre choix.",
    status: "Propulsé par Google Gemini · vos messages sont transmis à Google pour traitement.",
    sending: "Gemini prépare une réponse…",
    errorStatus: "La réponse n’a pas pu être générée. Réessayez.",
    language: "Langue",
    greeting: "Bonjour ! Posez-moi vos questions sur le Maroc ou sur tout autre sujet.",
    placeholder: "Écrivez votre question…",
    send: "Envoyer",
    note: "Évitez de partager des informations personnelles ou sensibles. Les réponses peuvent contenir des erreurs.",
    questionLabel: "Votre message",
    conversationLabel: "Conversation avec l’assistant",
    suggestionsLabel: "Questions suggérées",
    suggestions: ["Que visiter à Fès en une journée ?", "Quelle est la meilleure période pour visiter le Maroc ?", "Comment dire « merci » en darija ?"],
    you: "Vous",
    assistant: "Assistant",
    thinking: "Je prépare une réponse…",
    errorAuthor: "Erreur",
    error: "Désolé, une erreur est survenue. Vérifiez votre connexion et réessayez.",
    notConfigured: "L’assistant n’est pas configuré. Contactez l’administrateur du site.",
    rateLimited: "Trop de demandes en peu de temps. Réessayez dans quelques instants."
  },
  en: {
    name: "Morocco assistant",
    eyebrow: "Your visitor assistant",
    title: "Ask the assistant",
    intro: "Ask about Morocco or any other topic. The assistant replies in your preferred language.",
    status: "Powered by Google Gemini · your messages are sent to Google for processing.",
    sending: "Gemini is preparing a reply…",
    errorStatus: "The reply could not be generated. Please try again.",
    language: "Language",
    greeting: "Hello! Ask me anything about Morocco or any other topic.",
    placeholder: "Type your question…",
    send: "Send",
    note: "Avoid sharing personal or sensitive information. Answers may contain errors.",
    questionLabel: "Your message",
    conversationLabel: "Conversation with the assistant",
    suggestionsLabel: "Suggested questions",
    suggestions: ["What can I see in Fes in one day?", "When is the best time to visit Morocco?", "How do you say “thank you” in Darija?"],
    you: "You",
    assistant: "Assistant",
    thinking: "Preparing a reply…",
    errorAuthor: "Error",
    error: "Sorry, something went wrong. Check your connection and try again.",
    notConfigured: "The assistant isn't configured. Please contact the site administrator.",
    rateLimited: "Too many requests in a short time. Please try again shortly."
  },
  es: {
    name: "Asistente de Marruecos",
    eyebrow: "Tu asistente para visitantes",
    title: "Pregunta al asistente",
    intro: "Pregunta sobre Marruecos o cualquier otro tema. El asistente responde en el idioma que prefieras.",
    status: "Con tecnología de Google Gemini · tus mensajes se envían a Google para su procesamiento.",
    sending: "Gemini está preparando una respuesta…",
    errorStatus: "No se pudo generar la respuesta. Inténtalo de nuevo.",
    language: "Idioma",
    greeting: "¡Hola! Pregúntame sobre Marruecos o cualquier otro tema.",
    placeholder: "Escribe tu pregunta…",
    send: "Enviar",
    note: "Evita compartir información personal o sensible. Las respuestas pueden contener errores.",
    questionLabel: "Tu mensaje",
    conversationLabel: "Conversación con el asistente",
    suggestionsLabel: "Preguntas sugeridas",
    suggestions: ["¿Qué puedo ver en Fez en un día?", "¿Cuál es la mejor época para visitar Marruecos?", "¿Cómo se dice «gracias» en darija?"],
    you: "Tú",
    assistant: "Asistente",
    thinking: "Preparando una respuesta…",
    errorAuthor: "Error",
    error: "Lo sentimos, se produjo un error. Comprueba tu conexión e inténtalo de nuevo.",
    notConfigured: "El asistente no está configurado. Ponte en contacto con el administrador del sitio.",
    rateLimited: "Hay demasiadas solicitudes en poco tiempo. Inténtalo de nuevo dentro de unos instantes."
  },
  ar: {
    name: "مساعد المغرب",
    eyebrow: "مساعدك للزيارة",
    title: "اسأل المساعد",
    intro: "اسأل عن المغرب أو أي موضوع آخر. يجيبك المساعد باللغة التي تفضلها.",
    status: "مدعوم من Google Gemini · تُرسل رسائلك إلى Google لمعالجتها.",
    sending: "يُعدّ Gemini إجابة…",
    errorStatus: "تعذّر إنشاء الإجابة. يُرجى المحاولة مرة أخرى.",
    language: "اللغة",
    greeting: "مرحباً! اسألني عن المغرب أو أي موضوع آخر.",
    placeholder: "اكتب سؤالك…",
    send: "إرسال",
    note: "تجنب مشاركة المعلومات الشخصية أو الحساسة. قد تتضمن الإجابات أخطاء.",
    questionLabel: "رسالتك",
    conversationLabel: "المحادثة مع المساعد",
    suggestionsLabel: "أسئلة مقترحة",
    suggestions: ["ماذا أزور في فاس خلال يوم واحد؟", "ما أفضل وقت لزيارة المغرب؟", "كيف أقول «شكراً» بالدارجة؟"],
    you: "أنت",
    assistant: "المساعد",
    thinking: "جارٍ إعداد الإجابة…",
    errorAuthor: "خطأ",
    error: "عذراً، حدث خطأ. تحقق من اتصالك وحاول مرة أخرى.",
    notConfigured: "المساعد غير مُعدّ بعد. يُرجى التواصل مع مسؤول الموقع.",
    rateLimited: "عدد الطلبات كبير خلال وقت قصير. يُرجى المحاولة بعد لحظات."
  }
};

const assistantLanguage = document.querySelector("#assistant-language");
const assistantPanel = document.querySelector(".assistant-panel");
const assistantLog = document.querySelector("#assistant-log");
const assistantForm = document.querySelector("#assistant-form");
const assistantQuestion = document.querySelector("#assistant-question");
const assistantSuggestions = document.querySelector("#assistant-suggestions");
const assistantSend = document.querySelector("#assistant-send");
const conversation = [];
let isSending = false;
let hasError = false;

function addAssistantMessage(text, role, language) {
  const translation = assistantTranslations[language];
  const message = document.createElement("div");
  message.className = `chat-message ${role}-message`;
  message.lang = language;
  message.dir = language === "ar" ? "rtl" : "ltr";

  const author = document.createElement("span");
  author.className = "chat-author";
  author.textContent = role === "user" ? translation.you : translation.assistant;

  const body = document.createElement("p");
  body.textContent = text;
  message.append(author, body);
  assistantLog.append(message);
  assistantLog.scrollTop = assistantLog.scrollHeight;
  return message;
}

function updateAssistantLanguage() {
  const language = assistantLanguage.value;
  const translation = assistantTranslations[language];
  const rightToLeft = language === "ar";

  assistantPanel.dir = rightToLeft ? "rtl" : "ltr";
  document.querySelector("#assistant-eyebrow").textContent = translation.eyebrow;
  document.querySelector("#assistant-title").textContent = translation.title;
  document.querySelector("#assistant-intro").textContent = translation.intro;
  document.querySelector("#assistant-status").textContent = isSending
    ? translation.sending
    : hasError ? translation.errorStatus : translation.status;
  document.querySelector("#assistant-language-label").textContent = translation.language;
  document.querySelector("#assistant-name").textContent = translation.name;
  document.querySelector("#assistant-greeting-author").textContent = translation.assistant;
  document.querySelector("#assistant-greeting").textContent = translation.greeting;
  document.querySelector("#assistant-question-label").textContent = translation.questionLabel;
  assistantSend.textContent = translation.send;
  document.querySelector("#assistant-note").textContent = translation.note;
  assistantQuestion.placeholder = translation.placeholder;
  assistantQuestion.lang = language;
  assistantQuestion.dir = "auto";
  assistantLog.dir = rightToLeft ? "rtl" : "ltr";
  assistantLog.setAttribute("aria-label", translation.conversationLabel);
  assistantSuggestions.setAttribute("aria-label", translation.suggestionsLabel);
  assistantLog.firstElementChild.lang = language;
  assistantLog.firstElementChild.dir = rightToLeft ? "rtl" : "ltr";

  assistantSuggestions.replaceChildren(...translation.suggestions.map((question) => {
    const button = document.createElement("button");
    button.className = "assistant-suggestion";
    button.type = "button";
    button.textContent = question;
    button.disabled = isSending;
    button.addEventListener("click", () => submitAssistantQuestion(question));
    return button;
  }));
}

async function submitAssistantQuestion(question) {
  if (isSending) return;
  const language = assistantLanguage.value;
  const translation = assistantTranslations[language];
  const messages = [...conversation, { role: "user", content: question }];
  let errorMessage = translation.error;
  addAssistantMessage(question, "user", language);
  const pendingMessage = addAssistantMessage(translation.thinking, "assistant", language);
  pendingMessage.classList.add("assistant-loading");
  pendingMessage.setAttribute("role", "status");

  isSending = true;
  hasError = false;
  assistantQuestion.disabled = true;
  assistantSend.disabled = true;
  updateAssistantLanguage();

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, language })
    });
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 503) errorMessage = translation.notConfigured;
      if (response.status === 429) errorMessage = translation.rateLimited;
      throw new Error(`Assistant request failed with status ${response.status}`);
    }
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error(`Assistant request failed with status ${response.status}`);
    }

    pendingMessage.querySelector("p").textContent = data.reply;
    pendingMessage.classList.remove("assistant-loading");
    pendingMessage.removeAttribute("role");
    conversation.push({ role: "user", content: question }, { role: "assistant", content: data.reply });
    if (conversation.length > 8) conversation.splice(0, conversation.length - 8);
    assistantQuestion.value = "";
  } catch (error) {
    console.error("Assistant request failed:", error);
    hasError = true;
    pendingMessage.classList.add("assistant-error");
    pendingMessage.querySelector(".chat-author").textContent = translation.errorAuthor;
    pendingMessage.querySelector("p").textContent = errorMessage;
    pendingMessage.setAttribute("role", "alert");
    assistantQuestion.value = question;
  } finally {
    isSending = false;
    assistantQuestion.disabled = false;
    assistantSend.disabled = false;
    updateAssistantLanguage();
    assistantQuestion.focus();
  }
}

assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = assistantQuestion.value.trim();
  if (question) submitAssistantQuestion(question);
});

assistantLanguage.addEventListener("change", updateAssistantLanguage);
updateAssistantLanguage();
