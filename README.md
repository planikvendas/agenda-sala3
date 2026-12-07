# Agenda da Sala 3 - Videochamada

Agenda compartilhada da sala de videochamada (Sala 3) da Planik.

- **Login:** nome e sobrenome + senha. No primeiro acesso, a senha digitada fica salva como a da pessoa.
- **Admin (Felipe Capuano):** vê, bloqueia e libera qualquer horário.
- **Demais usuários:** veem a agenda, bloqueiam horários e só liberam os que eles mesmos bloquearam.
- **Ao bloquear:** cliente, gerente (Dorival ou Torres) e nome do corretor.

Os dados ficam salvos no Firebase (projeto `agenda-sala4-planik`, Firestore em São Paulo).
As regras de acesso do banco estão em `firestore.rules`.

**Esqueceu a senha:** no console do Firebase, em Authentication › Usuários, apague a conta da pessoa. Ela entra de novo e cria uma senha nova; as reservas continuam.
