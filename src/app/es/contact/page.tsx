import React from "react";
import { pageAlternates } from "@/lib/site-seo";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: pageAlternates("contact", "es"),
  title: "Contacto | SeriesTrend",
  description:
    "Contacta con el equipo de SeriesTrend para soporte, preguntas o sugerencias",
};

export default function Contact() {
  return (
    <main lang="es" className="pt-28 pb-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/es"
            className="text-accent hover:underline mb-8 inline-block"
          >
            ← Volver a la página principal
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Ponte en <span className="text-accent">contacto</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white text-gray-900 shadow-sm p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6">Escríbenos</h2>
              <p className="text-gray-600 mb-8">
                Completa el formulario para abrir un borrador en tu aplicación
                de correo. Revisa el mensaje y envíalo desde allí.
              </p>

              <ContactForm>
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Tu correo para la respuesta"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Asunto
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    required
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="support">Soporte técnico</option>
                    <option value="suggestion">Sugerencia</option>
                    <option value="feedback">Comentarios</option>
                    <option value="partnership">Colaboración</option>
                    <option value="other">Otro</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Escribe tu mensaje aquí..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Abrir borrador
                </button>
              </ContactForm>
            </div>

            <div className="bg-app-dark text-white shadow-sm p-8 rounded-lg">
              <h2 className="text-2xl font-semibold mb-6">
                Información de contacto
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">
                    Correo electrónico
                  </h3>
                  <a
                    href="mailto:seriestrend.app@gmail.com"
                    className="text-accent hover:underline"
                  >
                    seriestrend.app@gmail.com
                  </a>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Redes sociales</h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-light transition-colors"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-light transition-colors"
                    >
                      Twitter
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-light transition-colors"
                    >
                      Facebook
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">
                    Horario de atención
                  </h3>
                  <p className="text-gray-300">
                    De lunes a viernes, de 9:00 a 18:00 <br />
                    Sábados, de 9:00 a 13:00 <br />
                    Domingos cerrado
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">
                    Tiempo de respuesta
                  </h3>
                  <p className="text-gray-300">
                    Nuestro equipo responderá a tu solicitud en un plazo máximo
                    de 24 horas hábiles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
