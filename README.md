## General commands
Project Initialization
```
npm init -y
npm install express
```
Prisma CLI (command line tool)
```
npm install prisma@6 --save-dev

```
Prisma Client (for your code to use)
```
npm install @prisma/client@6
```
Dotenv for environment variables
```
npm install dotenv
```
Initialize prisma
```
npx prisma init
```
Migration prisma
```
npx prisma migrate dev --name <give a name>
```
Grant permission createdb(postgresql)
```
alter role <username> with createdb;
```
Grant permission schema public(postgresql)
```
grant all privileges on schema public to <username>
```





















