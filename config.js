// Configuração do Firebase do projeto agenda-sala4-planik.
// Esses dados não são senha: ficam públicos no próprio site.
export const firebaseConfig = {
  apiKey: "AIzaSyDSj-MHCLdPhQ9DWe9zQ45S97t0Flv32IE",
  authDomain: "agenda-sala4-planik.firebaseapp.com",
  projectId: "agenda-sala4-planik",
  storageBucket: "agenda-sala4-planik.firebasestorage.app",
  messagingSenderId: "165869204469",
  appId: "1:165869204469:web:179985f582af7bfc9aa6bc"
};

// Nome do administrador, exatamente como ele vai digitar no login.
// Se mudar aqui, mude também o e-mail no arquivo firestore.rules.
export const ADMIN_NOME = "Felipe Capuano";

// Domínio interno usado para transformar nome em login. Não precisa existir.
export const DOMINIO = "agenda-planik.app";

// Gerentes: nome usado na agenda, login que o gerente usa para entrar (exatamente assim)
// e e-mail que recebe o aviso de pré-reserva.
// Se mudar o login aqui, ajuste também o firestore.rules.
export const GERENTES = {
  Dorival: { login: "Dorival", email: "dorival.luis@planikvendas.com.br" },
  Torres:  { login: "Torres",  email: "alexandre.torres@planikvendas.com.br" }
};
