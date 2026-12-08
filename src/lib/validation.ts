import { z } from "zod";

// Règles partagées par les formulaires, identiques à celles du back-end

export const nameSchema = z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères");

export const emailSchema = z.email("Adresse e-mail invalide");

export const passwordSchema = z
  .string()
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    "8 caractères minimum, avec une majuscule, une minuscule, un chiffre et un caractère spécial (@$!%*?&)",
  );
