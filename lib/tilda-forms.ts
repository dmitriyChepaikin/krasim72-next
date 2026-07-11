export const TILDA_ENDPOINT = "https://forms.tildacdn.com/procces/";

export const TILDA_PROJECT_ID = "2964585";
export const TILDA_FORMSKEY = "57212783663da1769487d7000b9c08c2";
export const TILDA_VERSION_LIB = "1.0";

export const TILDA_SERVICES_ALL = [
  "c8083b3bbe8560f76ea235d254c2aa19",
  "cb721b951040d0ba77386a7d921a7863",
  "b457d7e677f0aa51ef5ece9af37c9368",
] as const;

export const TILDA_SERVICES_SERVICE_PAGE = ["cb721b951040d0ba77386a7d921a7863"] as const;

export const TILDA_SUCCESS_MESSAGES = {
  callback:
    "Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время",
  lead: "Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время",
  cooperation:
    "Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время",
  director: "Спасибо! Ваше сообщение было отправлено руководителю",
} as const;

export const TILDA_FORM_CONFIG = {
  callback: {
    formId: "form250554998",
    pageId: "13813003",
    formName: "Обратный звонок",
    services: TILDA_SERVICES_ALL,
  },
  leadKontakti: {
    formId: "form261385046",
    pageId: "15326285",
    formName: "Оставить заявку: контакты",
    services: TILDA_SERVICES_ALL,
  },
  leadService: {
    formId: "form261855788",
    pageId: "15503026",
    formName: "Оставить заявку: услуга",
    services: TILDA_SERVICES_SERVICE_PAGE,
  },
  cooperation: {
    formId: "form261079800",
    pageId: "14002493",
    formName: "Заказать звонок: сотрудничество",
    services: TILDA_SERVICES_ALL,
  },
  director: {
    formId: "form303886745",
    pageId: "18815649",
    formName: 'Форма "Написать директору"',
    services: TILDA_SERVICES_ALL,
  },
} as const;

export type TildaFilePayload = {
  name: string;
  type: string;
  data: Buffer;
};

export type TildaSubmitConfig = {
  services: readonly string[];
  formId: string;
  pageId: string;
  formName: string;
  referer: string;
  fields: Record<string, string>;
  files?: TildaFilePayload[];
};

export type TildaSubmitResult =
  | { ok: true; message: string }
  | { ok: false; error: string; status: number };

function appendTildaMeta(
  target: URLSearchParams | FormData,
  config: Pick<TildaSubmitConfig, "formId" | "pageId" | "formName" | "referer">,
) {
  target.append("tildaspec-formname", config.formName);
  target.append("tildaspec-referer", config.referer);
  target.append("tildaspec-formid", config.formId);
  target.append("tildaspec-pageid", config.pageId);
  target.append("tildaspec-projectid", TILDA_PROJECT_ID);
  target.append("tildaspec-formskey", TILDA_FORMSKEY);
  target.append("tildaspec-version-lib", TILDA_VERSION_LIB);
  target.append("tildaspec-lang", "ru");
  target.append("tildaspec-fp", "nextjs-proxy");
  target.append("form-spec-comments", "");
}

export async function submitToTilda(config: TildaSubmitConfig): Promise<TildaSubmitResult> {
  const hasFiles = Boolean(config.files?.length);
  let body: BodyInit;
  const headers: Record<string, string> = {
    Accept: "application/json, text/javascript, */*; q=0.01",
  };

  if (hasFiles) {
    const formData = new FormData();
    for (const service of config.services) {
      formData.append("formservices[]", service);
    }
    for (const [key, value] of Object.entries(config.fields)) {
      formData.append(key, value);
    }
    appendTildaMeta(formData, config);
    for (const file of config.files ?? []) {
      formData.append(
        "File",
        new Blob([new Uint8Array(file.data)], { type: file.type || "application/octet-stream" }),
        file.name,
      );
    }
    body = formData;
  } else {
    const params = new URLSearchParams();
    for (const service of config.services) {
      params.append("formservices[]", service);
    }
    for (const [key, value] of Object.entries(config.fields)) {
      params.append(key, value);
    }
    appendTildaMeta(params, config);
    body = params.toString();
    headers["Content-Type"] = "application/x-www-form-urlencoded";
  }

  try {
    const response = await fetch(TILDA_ENDPOINT, {
      method: "POST",
      headers,
      body,
      cache: "no-store",
    });

    const raw = await response.text();
    let payload: { message?: string; error?: string } = {};

    if (raw) {
      try {
        payload = JSON.parse(raw) as { message?: string; error?: string };
      } catch {
        return {
          ok: false,
          error: "Сервер вернул неожиданный ответ. Попробуйте позже.",
          status: 502,
        };
      }
    }

    if (!response.ok || payload.error) {
      return {
        ok: false,
        error: payload.error || "Не удалось отправить форму. Попробуйте позже.",
        status: response.status || 502,
      };
    }

    return { ok: true, message: payload.message || "OK" };
  } catch {
    return {
      ok: false,
      error: "Не удалось связаться с сервером. Проверьте интернет и попробуйте снова.",
      status: 503,
    };
  }
}
