📋 Drizzle Commando's Uitleg
pnpm db:generate
Genereert SQL migratie bestanden op basis van je schema wijzigingen. Vergelijkt huidige schema met vorige en maakt een .sql bestand in /drizzle/migrations/.
pnpm db:migrate
Voert migraties uit op je database. Runt alle pending migratie bestanden uit /drizzle/migrations/ folder in volgorde. Voor productie.
pnpm db:push
Pusht schema direct naar database zonder migratie files. Overschrijft database schema met je TypeScript schema. Voor development/prototyping.
pnpm db:studio
Opent Drizzle Studio browser interface op https://local.drizzle.studio. Visual database browser om data te bekijken/bewerken zoals phpMyAdmin.
pnpm db:drop
Verwijdert migraties. Laat je een specifieke migratie selecteren om te verwijderen uit de migrations folder. Handig bij fouten.