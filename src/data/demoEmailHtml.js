// Email de demostración propio (sin contenido de cliente), pensado para
// mostrar la función de email HTML a tabla, compatible con clientes de correo.
// Marca y datos ficticios: "Flowstack".

const demoEmailHtml = `<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>

<head>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="referrer" content="no-referrer" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <title>Flowstack · Tus reportes, automáticos</title>
  <style type="text/css">
    ReadMsgBody { width: 100%; }
    .ExternalClass { width: 100%; }
    .ExternalClass, .ExternalClass p, .ExternalClass span, .ExternalClass font,
    .ExternalClass td, .ExternalClass div { line-height: 100%; }
    html { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; margin: 0 !important; }
    body { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; margin: 0 !important; }
    p { margin: 1em 0; }
    table { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    table td { border-collapse: collapse !important; mso-line-height-rule: exactly; }
    img { outline: 0; display: block; }
    a img { border: none; }
    @-ms-viewport { width: device-width; }
  </style>
  <style type="text/css">
    @media only screen and (max-width: 480px) {
      .container { width: 100% !important; }
      .stack-column {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box;
      }
      .stack-column-right { padding-top: 18px !important; }
      .mobile-hidden { display: none !important; }
      .mobile-padding { padding-left: 24px !important; padding-right: 24px !important; }
      .hero-heading { font-size: 26px !important; line-height: 32px !important; }
      img { max-width: 100% !important; height: auto !important; }
    }
  </style>
</head>

<body bgcolor="#f3f5f6" text="#1f2430" style="background-color: #f3f5f6; color: #1f2430; padding: 0px; -webkit-text-size-adjust: none; font-size: 16px; font-family: arial, helvetica, sans-serif">

  <!-- Preheader: se ve en la bandeja de entrada, oculto en el cuerpo -->
  <div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#f3f5f6;">
    Reportes listos antes de que sirvas tu café.
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f5f6" style="background-color: #f3f5f6">
    <tr>
      <td align="center">

        <!-- Contenedor central -->
        <table width="600" align="center" cellpadding="0" cellspacing="0" border="0" class="container" style="width: 600px">

          <!-- Logo -->
          <tr>
            <td style="padding: 26px 32px; background-color: #121826">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family: Arial, Helvetica, sans-serif; font-size: 18px; font-weight: bold; color: #ffffff; letter-spacing: 0.3px">
                    Flowstack
                  </td>
                  <td class="mobile-hidden" align="right" style="font-family: Arial, Helvetica, sans-serif; font-size: 13px; color: #c7ccd6">
                    <a href="#" style="color: #c7ccd6; text-decoration: none; margin-left: 18px">Producto</a>
                    <a href="#" style="color: #c7ccd6; text-decoration: none; margin-left: 18px">Precios</a>
                    <a href="#" style="color: #c7ccd6; text-decoration: none; margin-left: 18px">Ayuda</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td class="mobile-padding" style="padding: 56px 48px; background-color: #121826" align="left">
              <h1 class="hero-heading" style="margin: 0 0 16px; font-family: Arial, Helvetica, sans-serif; font-size: 32px; line-height: 40px; font-weight: bold; color: #ffffff">
                Tus reportes de ventas, automáticos cada semana
              </h1>
              <p style="margin: 0 0 28px; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 26px; color: #c7ccd6">
                Conecta tus datos una vez y recibe el resumen en tu correo cada lunes, sin armar una sola hoja de cálculo.
              </p>

              <!-- Botón a prueba de Outlook -->
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="border-radius: 6px; background-color: #0f6a5c">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="#" style="height:48px;v-text-anchor:middle;width:230px;" arcsize="12%" stroke="f" fillcolor="#0f6a5c">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;">Probar 14 días gratis</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="#" target="_blank" style="display: inline-block; padding: 14px 28px; font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: bold; color: #ffffff; text-decoration: none">
                      Probar 14 días gratis
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Imagen de referencia -->
          <tr>
            <td style="background-color: #ffffff">
              <img src="https://placehold.co/600x260/e7ebee/121826?text=Vista+del+panel+de+Flowstack" width="600" alt="Panel de reportes de Flowstack" style="width: 100%; max-width: 600px; height: auto; display: block" />
            </td>
          </tr>

          <!-- Características -->
          <tr>
            <td class="mobile-padding" style="padding: 48px 48px 16px; background-color: #ffffff">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack-column" valign="top" width="33.33%" style="padding-right: 16px">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr><td width="36" height="36" align="center" valign="middle" style="background-color: #e4f2ef; border-radius: 8px; font-size: 16px">🔗</td></tr>
                    </table>
                    <p style="margin: 16px 0 6px; font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: bold; color: #121826">Conecta tus fuentes</p>
                    <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 13px; line-height: 20px; color: #5b6472">Une tu CRM, tu tienda en línea y tus hojas de cálculo en un solo lugar, sin escribir código.</p>
                  </td>
                  <td class="stack-column stack-column-right" valign="top" width="33.33%" style="padding-right: 16px">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr><td width="36" height="36" align="center" valign="middle" style="background-color: #e4f2ef; border-radius: 8px; font-size: 16px">⏱️</td></tr>
                    </table>
                    <p style="margin: 16px 0 6px; font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: bold; color: #121826">Automatiza el envío</p>
                    <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 13px; line-height: 20px; color: #5b6472">Elige el día y la hora, y Flowstack arma el reporte y lo envía por ti.</p>
                  </td>
                  <td class="stack-column stack-column-right" valign="top" width="33.33%">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr><td width="36" height="36" align="center" valign="middle" style="background-color: #e4f2ef; border-radius: 8px; font-size: 16px">👥</td></tr>
                    </table>
                    <p style="margin: 16px 0 6px; font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: bold; color: #121826">Comparte con tu equipo</p>
                    <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 13px; line-height: 20px; color: #5b6472">Cada persona recibe solo los datos que le corresponden, sin copiar y pegar nada.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Estadística / cita -->
          <tr>
            <td class="mobile-padding" align="center" style="padding: 40px 48px; background-color: #f3f5f6">
              <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 40px; font-weight: bold; color: #0f6a5c">4.8/5</p>
              <p style="margin: 6px 0 18px; font-family: Arial, Helvetica, sans-serif; font-size: 13px; color: #5b6472">Calificación promedio de equipos de ventas</p>
              <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 15px; line-height: 24px; font-style: italic; color: #1f2430">
                "Dejamos de armar el reporte del lunes a mano. Ahora solo lo leemos."
              </p>
              <p style="margin: 10px 0 0; font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #5b6472">— Equipo de operaciones, cliente de Flowstack</p>
            </td>
          </tr>

          <!-- CTA secundario -->
          <tr>
            <td align="center" style="padding: 40px 48px; background-color: #0f6a5c">
              <p style="margin: 0 0 18px; font-family: Arial, Helvetica, sans-serif; font-size: 18px; font-weight: bold; color: #ffffff">
                ¿Lista para dejar de armar reportes a mano?
              </p>
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="border-radius: 6px; background-color: #ffffff">
                    <a href="#" target="_blank" style="display: inline-block; padding: 13px 26px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; color: #0f6a5c; text-decoration: none">
                      Empezar ahora
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="mobile-padding" align="center" style="padding: 28px 32px; background-color: #121826">
              <p style="margin: 0 0 10px; font-family: Arial, Helvetica, sans-serif; font-size: 11px; line-height: 17px; color: #8890a0">
                Flowstack Inc. · Calle Ficticia 123, Ciudad de México
              </p>
              <p style="margin: 0 0 10px; font-family: Arial, Helvetica, sans-serif; font-size: 11px; line-height: 17px; color: #8890a0">
                Recibiste este correo porque te registraste en flowstack.app.
                <a href="#" style="color: #c7ccd6; text-decoration: underline">Cancelar suscripción</a>
              </p>
              <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 11px; color: #8890a0">
                <a href="#" style="color: #c7ccd6; text-decoration: none">Twitter</a>
                &nbsp;|&nbsp;
                <a href="#" style="color: #c7ccd6; text-decoration: none">LinkedIn</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
`;

export default demoEmailHtml;