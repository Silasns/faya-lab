// Tarefas do pre-commit. Para o mesmo arquivo, as tarefas rodam em sequência:
// ESLint corrige o que for possível e bloqueia o commit no que não der; depois o Prettier formata.
// Os globs não se sobrepõem, para evitar condição de corrida (ver README do lint-staged).
export default {
  '*.{ts,html}': ['eslint --fix --max-warnings=0', 'prettier --write'],
  '*.{css,json,md,js,mjs}': 'prettier --write',
};
