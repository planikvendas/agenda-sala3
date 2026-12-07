# Agenda da Sala 3 - Videochamada

Agenda compartilhada da sala de videochamada (Sala 3) da Planik.

- **Login:** nome e sobrenome + senha. No primeiro acesso, a senha digitada fica salva como a da pessoa.
- **Admin (Felipe Capuano):** vê, bloqueia e libera qualquer horário.
- **Demais usuários:** veem a agenda, bloqueiam horários e só liberam os que eles mesmos bloquearam.
- **Pré-reserva:** o corretor consulta a agenda, bloqueia o horário (cliente, gerente e nome do corretor) e envia o e-mail de aviso ao gerente pelo botão que aparece.
- **Confirmação:** o gerente entra com o login **Dorival** ou **Torres** (exatamente assim), vê as pré-reservas pendentes e clica em Confirmar ou Recusar. Pré-reservas também ocupam o horário.

Os dados ficam salvos no Firebase (projeto `agenda-sala4-planik`, Firestore em São Paulo).
As regras de acesso do banco estão em `firestore.rules`.

**Esqueceu a senha:** no console do Firebase, em Authentication › Usuários, apague a conta da pessoa. Ela entra de novo e cria uma senha nova; as reservas continuam.
