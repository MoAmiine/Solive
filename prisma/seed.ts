import {
  EtatNonConformite,
  GraviteIncident,
  PrismaClient,
  Role,
  StatutChantier,
} from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const IDS = {
  ADMIN: '11111111-1111-4111-8111-111111111111',
  CONDUCTEUR: '22222222-2222-4222-8222-222222222222',
  CHEF_1: '33333333-3333-4333-8333-333333333333',
  CHEF_2: '44444444-4444-4444-8444-444444444444',
  CHANTIER_1: 'aaaa1111-1111-4111-8111-111111111111',
  CHANTIER_2: 'aaaa2222-2222-4222-8222-222222222222',
  CHANTIER_3: 'aaaa3333-3333-4333-8333-333333333333',
  LOT_1: 'bbbb1111-1111-4111-8111-111111111111',
  LOT_2: 'bbbb2222-2222-4222-8222-222222222222',
  LOT_3: 'bbbb3333-3333-4333-8333-333333333333',
  LOT_4: 'bbbb4444-4444-4444-8444-444444444444',
  RAPPORT_1: 'cccc1111-1111-4111-8111-111111111111',
  INCIDENT_1: 'dddd1111-1111-4111-8111-111111111111',
  INCIDENT_2: 'dddd2222-2222-4222-8222-222222222222',
} as const;

async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash('Solive2026!', 10);

  const users = [
    {
      id: IDS.ADMIN,
      nom: 'Alami',
      prenom: 'Karim',
      email: 'admin@solive.ma',
      role: Role.ADMIN,
    },
    {
      id: IDS.CONDUCTEUR,
      nom: 'Bennani',
      prenom: 'Salma',
      email: 'conducteur@solive.ma',
      role: Role.CONDUCTEUR,
    },
    {
      id: IDS.CHEF_1,
      nom: 'Tazi',
      prenom: 'Youssef',
      email: 'chef1@solive.ma',
      role: Role.CHEF_CHANTIER,
    },
    {
      id: IDS.CHEF_2,
      nom: 'Idrissi',
      prenom: 'Omar',
      email: 'chef2@solive.ma',
      role: Role.CHEF_CHANTIER,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        ...user,
        passwordHash,
      },
    });
  }

  const chantiers = [
    {
      id: IDS.CHANTIER_1,
      nom: 'Résidence Les Oliviers',
      ville: 'Casablanca',
      adresse: 'Boulevard Zerktouni, Lot 14',
      statut: StatutChantier.EN_COURS,
      dateDebut: new Date('2026-10-01T08:00:00Z'),
      dateFinPrevue: new Date('2027-06-30T18:00:00Z'),
      avancementGlobal: 70, // moyenne de 100% et 40%
      conducteurId: IDS.CONDUCTEUR,
      chefChantierId: IDS.CHEF_1,
    },
    {
      id: IDS.CHANTIER_2,
      nom: 'Parc Technologique Hay Riad',
      ville: 'Rabat',
      adresse: 'Avenue Annakhil, Parcelle B2',
      statut: StatutChantier.PLANIFIE,
      dateDebut: new Date('2027-01-15T08:00:00Z'),
      dateFinPrevue: new Date('2027-12-20T18:00:00Z'),
      avancementGlobal: 0,
      conducteurId: IDS.CONDUCTEUR,
      chefChantierId: IDS.CHEF_2,
    },
    {
      id: IDS.CHANTIER_3,
      nom: 'Extension Portuaire Zone Nord',
      ville: 'Tanger',
      adresse: 'Route du Port, Quai 3',
      statut: StatutChantier.TERMINE,
      dateDebut: new Date('2026-01-10T08:00:00Z'),
      dateFinPrevue: new Date('2026-11-30T18:00:00Z'),
      avancementGlobal: 100,
      conducteurId: IDS.CONDUCTEUR,
      chefChantierId: IDS.CHEF_1,
    },
  ];

  for (const chantier of chantiers) {
    await prisma.chantier.upsert({
      where: { id: chantier.id },
      update: {},
      create: chantier,
    });
  }

  const lots = [
    {
      id: IDS.LOT_1,
      chantierId: IDS.CHANTIER_1,
      nom: 'Terrassement',
      budgetPrevu: 250000,
      avancement: 100,
    },
    {
      id: IDS.LOT_2,
      chantierId: IDS.CHANTIER_1,
      nom: 'Gros œuvre',
      budgetPrevu: 800000,
      avancement: 40,
    },
    {
      id: IDS.LOT_3,
      chantierId: IDS.CHANTIER_2,
      nom: 'Électricité',
      budgetPrevu: 180000,
      avancement: 0,
    },
    {
      id: IDS.LOT_4,
      chantierId: IDS.CHANTIER_3,
      nom: 'Plomberie',
      budgetPrevu: 140000,
      avancement: 100,
    },
  ];

  for (const lot of lots) {
    await prisma.lotTechnique.upsert({
      where: { id: lot.id },
      update: {},
      create: lot,
    });
  }

  await prisma.rapportJournalier.upsert({
    where: { id: IDS.RAPPORT_1 },
    update: {},
    create: {
      id: IDS.RAPPORT_1,
      chantierId: IDS.CHANTIER_1,
      auteurId: IDS.CHEF_1,
      date: new Date('2026-12-22T17:00:00Z'),
      meteo: 'Ensoleillé',
      effectifPresent: 24,
      avancementConstate: 70,
      commentaire: 'Coulage de la dalle du R+2 terminé sans incident.',
    },
  });

  const incidents = [
    {
      id: IDS.INCIDENT_1,
      chantierId: IDS.CHANTIER_1,
      auteurId: IDS.CHEF_1,
      titre: 'Absence de garde-corps niveau R+2',
      description: 'Zone Est non sécurisée après décoffrage.',
      gravite: GraviteIncident.CRITIQUE,
      etat: EtatNonConformite.OUVERTE,
    },
    {
      id: IDS.INCIDENT_2,
      chantierId: IDS.CHANTIER_3,
      auteurId: IDS.CHEF_1,
      titre: 'Défaut étanchéité joint façade',
      description: 'Reprise du joint silicone effectuée.',
      gravite: GraviteIncident.FAIBLE,
      etat: EtatNonConformite.CLOTUREE,
      commentaireCloture: 'Vérifié et validé après test d’arrosage.',
      clotureParId: IDS.CONDUCTEUR,
      clotureLe: new Date('2026-11-28T15:00:00Z'),
    },
  ];

  for (const incident of incidents) {
    await prisma.nonConformite.upsert({
      where: { id: incident.id },
      update: {},
      create: incident,
    });
  }

  console.log('Seed Solive terminé avec succès !');
  console.log('Mot de passe par défaut : Solive2026!');
}

main()
  .catch((error: unknown) => {
    console.error('Erreur pendant le seed :', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
