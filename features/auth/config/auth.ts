import { User } from "lucide-react";

export const authConfig = {
  pageTitleKey: "auth.pageTitle",
  systemNameKey: "auth.systemName",
  systemSubtitleKey: "auth.systemSubtitle",
  systemDescriptionKey: "auth.systemDescription",
  systemStatusKey: "auth.systemStatus",
  avatarIcon: User,
  form: {
    welcomeTitleKey: "auth.form.welcomeTitle",
    welcomeDescriptionKey: "auth.form.welcomeDescription",
    nik: {
      labelKey: "auth.form.nik.label",
      placeholderKey: "auth.form.nik.placeholder",
    },
    password: {
      labelKey: "auth.form.password.label",
      placeholderKey: "auth.form.password.placeholder",
      showKey: "auth.form.password.show",
      hideKey: "auth.form.password.hide",
    },
    submit: {
      loginKey: "auth.form.submit.login",
      loggingInKey: "auth.form.submit.loggingIn",
    },
  },
  messages: {
    loginSuccessKey: "auth.messages.loginSuccess",
    loginErrorKey: "auth.messages.loginError",
    logoutSuccessKey: "auth.messages.logoutSuccess",
    logoutErrorKey: "auth.messages.logoutError",
    fetchUserErrorKey: "auth.messages.fetchUserError",
    refreshSessionErrorKey: "auth.messages.refreshSessionError",
    networkErrorKey: "auth.messages.networkError",
    unauthorizedKey: "auth.messages.unauthorized",
  },
};
