import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Correo electrónico",
          type: "email",
        },
        password: {
          label: "Contraseña",
          type: "password",
        },
      },
      async authorize(credentials) {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (
          !credentials ||
          typeof credentials.email !== "string" ||
          typeof credentials.password !== "string" ||
          !adminEmail ||
          !adminPassword
        ) {
          return null;
        }

        if (
          credentials.email.trim().toLowerCase() !==
            adminEmail.trim().toLowerCase() ||
          credentials.password !== adminPassword
        ) {
          return null;
        }

        return {
          id: "admin",
          name: "Administrador",
          email: adminEmail,
        };
      },
    }),
  ],
});
