import React from "react";
import { pageAlternates } from "@/lib/site-seo";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: pageAlternates("terms", "es"),
  title: "Términos de Uso | SeriesTrend",
  description:
    "Términos de uso de la app SeriesTrend - Reglas y condiciones para el uso del servicio",
};

const LAST_UPDATED = "08/04/2026";

export default function TermsOfService() {
  return (
    <main lang="es" className="pt-28 pb-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white shadow-sm p-8 rounded-lg text-gray-800">
          <Link
            href="/es"
            className="text-accent hover:underline mb-8 inline-block"
          >
            ← Volver a la página principal
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Términos de Uso de <span className="text-accent">SeriesTrend</span>
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-500 mb-8 text-center">
              Última actualización: {LAST_UPDATED}
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              1. Aceptación de los Términos
            </h2>
            <p>
              Al descargar, instalar o utilizar la aplicación SeriesTrend
              (la «Aplicación»), aceptas quedar vinculado por estos Términos de
              Uso. Si no estás de acuerdo con alguna de sus disposiciones, no
              podrás acceder a la Aplicación ni utilizarla.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              2. Modificaciones de los Términos
            </h2>
            <p>
              Nos reservamos el derecho de modificar estos Términos en cualquier
              momento. Los cambios entrarán en vigor inmediatamente después de la
              publicación de los Términos actualizados. Si sigues utilizando la
              Aplicación después de que se publiquen los cambios, se entenderá
              que aceptas los Términos revisados.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              3. Uso de la Aplicación
            </h2>
            <p>
              SeriesTrend es una aplicación diseñada para ayudar a los usuarios
              a seguir las tendencias y consultar información sobre series de
              televisión. Al utilizar la Aplicación, asumes los siguientes
              compromisos.
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>
                Utilizar la Aplicación únicamente con fines lícitos y de
                conformidad con estos Términos.
              </li>
              <li>
                No utilizar la Aplicación de ninguna forma que pueda dañar,
                inutilizar o sobrecargar nuestros servidores o redes.
              </li>
              <li>
                No intentar acceder a ninguna parte de la Aplicación por medios
                no autorizados.
              </li>
              <li>
                No utilizar la Aplicación para distribuir virus, programas
                maliciosos u otros tipos de código malicioso.
              </li>
              <li>No recopilar ni extraer datos de usuarios sin su consentimiento.</li>
              <li>Cumplir todas las leyes aplicables al utilizar la Aplicación.</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              4. Creación de una cuenta
            </h2>
            <p>
              Algunas funciones de la Aplicación pueden requerir que crees una
              cuenta. Al crearla, asumes los siguientes compromisos.
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>Proporcionar información exacta, actual y completa.</li>
              <li>Mantener tus datos al día y actualizarlos cuando sea necesario.</li>
              <li>
                Responsabilizarte de mantener la confidencialidad de tu
                contraseña y de restringir el acceso a tu cuenta.
              </li>
              <li>
                Asumir la responsabilidad de todas las actividades que se
                realicen desde tu cuenta.
              </li>
              <li>Notificarnos de inmediato cualquier uso no autorizado de tu cuenta.</li>
            </ul>
            <p>
              Si decides autenticar tu cuenta de Trakt.tv o conectarla a la
              Aplicación, algunas funciones sociales y comunitarias de
              SeriesTrend podrán depender de que se identifique esa cuenta como
              vinculada a la comunidad oficial de la Aplicación en Trakt.tv.
            </p>
            <p>
              Para habilitar estas funciones, una vez que completes la
              autenticación o conexión de tu cuenta de Trakt.tv, SeriesTrend
              podrá seguir automáticamente en tu nombre a la cuenta oficial{" "}
              <strong>@SeriesTrend</strong> en Trakt.tv.
            </p>
            <p>
              Puedes dejar de seguir a la cuenta oficial{" "}
              <strong>@SeriesTrend</strong> en cualquier momento directamente en
              Trakt.tv. Sin embargo, eliminar ese vínculo puede limitar,
              desactivar o afectar a las funciones sociales, comunitarias o de
              red de la Aplicación que dependan de esa identificación.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              5. Propiedad intelectual
            </h2>
            <p>
              La Aplicación y todos sus contenidos, recursos y funciones,
              incluidos, entre otros, los textos, gráficos, logotipos, el diseño,
              el software y el código, son propiedad de SeriesTrend y están
              protegidos por las leyes nacionales e internacionales de propiedad
              intelectual.
            </p>
            <p>No tienes autorización para realizar las siguientes acciones.</p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>
                Modificar, desensamblar o descompilar la Aplicación o someterla
                a ingeniería inversa.
              </li>
              <li>
                Eliminar avisos de derechos de autor, marcas registradas u otros
                avisos de propiedad.
              </li>
              <li>
                Utilizar el contenido de la Aplicación con fines comerciales sin
                autorización previa por escrito.
              </li>
              <li>
                Ceder, sublicenciar o transferir los derechos que te
                corresponden en virtud de estos Términos.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              6. Contenido del Usuario
            </h2>
            <p>
              La Aplicación puede permitirte publicar, enlazar, almacenar,
              compartir o poner a disposición cierta información, textos,
              gráficos, vídeos u otros materiales (el «Contenido del Usuario»).
              Eres responsable de todo el Contenido del Usuario que proporciones.
            </p>
            <p>
              Al proporcionar Contenido del Usuario, concedes a SeriesTrend un
              derecho y una licencia no exclusivos, transferibles,
              sublicenciables, libres de regalías y de alcance mundial para
              utilizar, reproducir, modificar, ejecutar, exhibir y distribuir
              dicho contenido, así como para crear obras derivadas de él, en
              relación con la Aplicación.
            </p>
            <p>Declaras y garantizas que se cumplen las dos condiciones siguientes.</p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>
                Eres titular del Contenido del Usuario o cuentas con las
                licencias, los derechos, los consentimientos y los permisos
                necesarios para utilizarlo y autorizar a SeriesTrend a utilizarlo.
              </li>
              <li>
                El Contenido del Usuario no vulnera los derechos de privacidad,
                de publicidad, de autor o contractuales de ninguna persona, ni
                ningún otro derecho que le corresponda.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              7. Contenido de terceros
            </h2>
            <p>
              La Aplicación puede contener enlaces a sitios web, servicios,
              anuncios u otros contenidos de terceros que no pertenecen a
              SeriesTrend ni están bajo su control. No respaldamos ni asumimos
              responsabilidad alguna por el contenido, las políticas de
              privacidad o las prácticas de sitios web o servicios de terceros.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              8. Exclusión de garantías
            </h2>
            <p>
              La Aplicación se proporciona «tal cual» y «según disponibilidad»,
              sin garantías de ningún tipo, expresas o implícitas. No
              garantizamos que la Aplicación funcione sin interrupciones o
              errores, que se corrijan los defectos ni que la Aplicación o el
              servidor que la pone a disposición estén libres de virus u otros
              componentes dañinos.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              9. Limitación de responsabilidad
            </h2>
            <p>
              En ningún caso SeriesTrend, sus directivos, empleados, socios,
              agentes, proveedores o afiliados serán responsables de daños
              indirectos, incidentales, especiales, consecuentes o punitivos,
              incluidos, entre otros, la pérdida de beneficios, datos, uso o
              fondo de comercio y otros perjuicios intangibles, que se deriven
              de cualquiera de las siguientes circunstancias.
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>
                Tu acceso a la Aplicación, el uso que hagas de ella o la
                imposibilidad de acceder a ella o utilizarla.
              </li>
              <li>Cualquier conducta o contenido de terceros en la Aplicación.</li>
              <li>El contenido obtenido de la Aplicación.</li>
              <li>
                El acceso no autorizado a tus transmisiones o contenidos, así
                como su uso o modificación sin autorización.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">10. Indemnización</h2>
            <p>
              Aceptas defender, indemnizar y mantener indemnes a SeriesTrend y a
              sus licenciantes, licenciatarios, empleados, contratistas, agentes,
              proveedores y sucesores frente a cualquier reclamación, daño,
              obligación, pérdida, responsabilidad, coste, deuda o gasto,
              incluidos, entre otros, los honorarios de abogados, que se deriven
              de cualquiera de los siguientes supuestos.
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>Tu uso de la Aplicación y tu acceso a ella.</li>
              <li>Tu incumplimiento de estos Términos.</li>
              <li>
                La vulneración por tu parte de cualquier derecho de terceros,
                incluidos, entre otros, los derechos de autor, de propiedad o de
                privacidad.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">11. Resolución</h2>
            <p>
              Podemos cancelar o suspender tu cuenta y tu acceso a la Aplicación
              de inmediato, sin previo aviso y sin incurrir en responsabilidad,
              por cualquier motivo, incluido, entre otros, el incumplimiento de
              estos Términos.
            </p>
            <p>
              Tras la resolución, tu derecho a utilizar la Aplicación cesará de
              inmediato. Si deseas cerrar tu cuenta, basta con que dejes de
              utilizar la Aplicación o nos lo comuniques.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">12. Ley aplicable</h2>
            <p>
              Estos Términos se regirán e interpretarán de conformidad con las
              leyes de Brasil, sin tener en cuenta sus normas sobre conflictos
              de leyes.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              13. Resolución de controversias
            </h2>
            <p>
              Toda controversia que se derive de estos Términos o guarde relación
              con ellos se resolverá mediante una negociación amistosa. Si no es
              posible resolverla de forma amistosa, cualquier acción judicial
              deberá presentarse ante los tribunales competentes de Brasil.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              14. Disposiciones generales
            </h2>
            <p>
              Si alguna disposición de estos Términos se considera inválida o
              inexigible, se modificará e interpretará de forma que cumpla sus
              objetivos en la medida de lo posible. Las demás disposiciones
              mantendrán su plena vigencia y efecto.
            </p>
            <p>
              El hecho de que no hagamos valer algún derecho o disposición de
              estos Términos no se considerará una renuncia a tales derechos.
              La renuncia a cualquier derecho o disposición solo surtirá efecto
              si consta por escrito y lleva la firma de un representante
              autorizado de SeriesTrend.
            </p>
            <p>
              Estos Términos, junto con la{" "}
              <Link
                href="/es/privacy-policy"
                className="text-accent hover:underline"
              >
                Política de Privacidad
              </Link>
              , constituyen el acuerdo íntegro entre tú y SeriesTrend en relación
              con la Aplicación y sustituyen a todos los acuerdos anteriores y
              contemporáneos, escritos u orales, relativos a la Aplicación.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">15. Contacto</h2>
            <p>
              Si tienes alguna pregunta sobre estos Términos, puedes ponerte en
              contacto con nosotros por cualquiera de estos medios.
            </p>
            <ul className="list-none mt-2 mb-4 space-y-2">
              <li>
                <strong>Correo electrónico</strong> marcelo.cae@gmail.com
              </li>
              <li>
                <Link href="/es/contact" className="text-accent hover:underline">
                  Formulario de contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
