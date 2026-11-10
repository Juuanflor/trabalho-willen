-- AlterTable
ALTER TABLE "Produto" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "dataDevolucao" TEXT,
ADD COLUMN     "leitorNome" TEXT,
ADD COLUMN     "leitorTelefone" TEXT;
