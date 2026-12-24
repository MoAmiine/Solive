-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'CONDUCTEUR', 'CHEF_CHANTIER');

-- CreateEnum
CREATE TYPE "StatutChantier" AS ENUM ('PLANIFIE', 'EN_COURS', 'SUSPENDU', 'TERMINE');

-- CreateEnum
CREATE TYPE "GraviteIncident" AS ENUM ('FAIBLE', 'MOYENNE', 'CRITIQUE');

-- CreateEnum
CREATE TYPE "EtatNonConformite" AS ENUM ('OUVERTE', 'EN_CORRECTION', 'CLOTUREE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'CHEF_CHANTIER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Chantier" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "ville" TEXT NOT NULL,
    "adresse" TEXT NOT NULL,
    "statut" "StatutChantier" NOT NULL DEFAULT 'PLANIFIE',
    "dateDebut" TIMESTAMP(3) NOT NULL,
    "dateFinPrevue" TIMESTAMP(3),
    "avancementGlobal" INTEGER NOT NULL DEFAULT 0,
    "conducteurId" TEXT NOT NULL,
    "chefChantierId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Chantier_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LotTechnique" (
    "id" TEXT NOT NULL,
    "chantierId" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "budgetPrevu" DOUBLE PRECISION NOT NULL,
    "avancement" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LotTechnique_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RapportJournalier" (
    "id" TEXT NOT NULL,
    "chantierId" TEXT NOT NULL,
    "auteurId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "meteo" TEXT NOT NULL,
    "effectifPresent" INTEGER NOT NULL,
    "avancementConstate" INTEGER NOT NULL,
    "commentaire" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RapportJournalier_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NonConformite" (
    "id" TEXT NOT NULL,
    "chantierId" TEXT NOT NULL,
    "auteurId" TEXT NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "gravite" "GraviteIncident" NOT NULL,
    "etat" "EtatNonConformite" NOT NULL DEFAULT 'OUVERTE',
    "commentaireCloture" TEXT,
    "clotureParId" TEXT,
    "clotureLe" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NonConformite_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Chantier" ADD CONSTRAINT "Chantier_conducteurId_fkey" FOREIGN KEY ("conducteurId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Chantier" ADD CONSTRAINT "Chantier_chefChantierId_fkey" FOREIGN KEY ("chefChantierId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LotTechnique" ADD CONSTRAINT "LotTechnique_chantierId_fkey" FOREIGN KEY ("chantierId") REFERENCES "Chantier"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RapportJournalier" ADD CONSTRAINT "RapportJournalier_chantierId_fkey" FOREIGN KEY ("chantierId") REFERENCES "Chantier"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RapportJournalier" ADD CONSTRAINT "RapportJournalier_auteurId_fkey" FOREIGN KEY ("auteurId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NonConformite" ADD CONSTRAINT "NonConformite_chantierId_fkey" FOREIGN KEY ("chantierId") REFERENCES "Chantier"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NonConformite" ADD CONSTRAINT "NonConformite_auteurId_fkey" FOREIGN KEY ("auteurId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NonConformite" ADD CONSTRAINT "NonConformite_clotureParId_fkey" FOREIGN KEY ("clotureParId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
