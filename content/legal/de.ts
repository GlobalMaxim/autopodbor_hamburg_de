import { owner } from './owner';
import type { LegalContent } from './types';

const address = [owner.name, owner.street, owner.city, 'Deutschland'];
const contact = [`Telefon: ${owner.phone}`, `E-Mail: ${owner.email}`];

export const de: LegalContent = {
  impressum: {
    title: 'Impressum',
    sections: [
      {
        title: 'Angaben gemäß § 5 DDG',
        blocks: [
          { lines: address },
          'Beratung und Begleitung beim Kauf und der Zulassung von Kfz / Vermittlung beim Verkauf von Kraftfahrzeugen'
        ]
      },
      { title: 'Kontakt', blocks: [{ lines: contact }] },
      {
        title: 'Wirtschafts-Identifikationsnummer',
        blocks: [owner.wIdNr]
      },
      {
        title: 'Hinweis zur Umsatzsteuer',
        blocks: ['Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).']
      },
      {
        title: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
        blocks: [{ lines: [owner.name, owner.street, owner.city] }]
      }
    ]
  },
  datenschutz: {
    title: 'Datenschutzerklärung',
    updated: 'Stand: Dezember 2026',
    sections: [
      {
        title: 'Verantwortlicher',
        blocks: [
          'Verantwortlich für die Datenverarbeitung im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
          { lines: [...address, ...contact] }
        ]
      },
      {
        title: 'Überblick',
        blocks: [
          'Diese Website verwendet keine Analyse- oder Werbe-Tools und erstellt keine Nutzerprofile. Es gibt keine Benutzerkonten. Die Angaben im Formular zur Fahrzeugsuche werden nicht an unseren Server übertragen: Sie werden in Ihrem Browser zu einer Nachricht zusammengesetzt und erst dann an Telegram übergeben, wenn Sie die entsprechende Schaltfläche anklicken.'
        ]
      },
      {
        title: 'Hosting und Server-Logfiles',
        blocks: [
          'Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf der Website verarbeitet Vercel technisch notwendige Daten:',
          {
            list: [
              'IP-Adresse',
              'Datum und Uhrzeit des Zugriffs',
              'aufgerufene Seite und zuvor besuchte Seite (Referrer)',
              'Browsertyp, Betriebssystem und Spracheinstellung'
            ]
          },
          'Die Verarbeitung dient der sicheren und stabilen Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO). Vercel verarbeitet die Daten in unserem Auftrag. Dabei können Daten in die USA übertragen werden. Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert; die Übermittlung stützt sich auf den Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).'
        ]
      },
      {
        title: 'Videos und Vorschaubilder (Bunny.net)',
        blocks: [
          'Für die Bereitstellung von Videos und Vorschaubildern nutzen wir den Dienst Bunny.net der BunnyWay d.o.o., Dunajska cesta 165, 1000 Ljubljana, Slowenien. Beim Laden dieser Inhalte werden Ihre IP-Adresse und technische Browserdaten an den Anbieter übertragen.',
          'Rechtsgrundlage ist unser berechtigtes Interesse an einer schnellen und zuverlässigen Darstellung unserer Fahrzeugberichte (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen: https://bunny.net/privacy'
        ]
      },
      {
        title: 'Cookies und lokaler Speicher',
        blocks: [
          'Wir verwenden ausschließlich technisch erforderliche Speicherungen für Funktionen, die Sie nutzen (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht erforderlich.',
          {
            list: [
              'Cookie „NEXT_LOCALE“: speichert die gewählte Sprache, Speicherdauer 1 Jahr.',
              'Lokaler Speicher „cases-view“: merkt sich die gewählte Darstellung der Fallbeispiele, bis Sie die Browserdaten löschen.'
            ]
          },
          'Schriftarten werden von unserer eigenen Website geladen; dabei wird keine Verbindung zu Google hergestellt.'
        ]
      },
      {
        title: 'Kontaktaufnahme',
        blocks: [
          'Wenn Sie uns per Telefon, E-Mail, WhatsApp oder Telegram kontaktieren, verarbeiten wir die Daten, die Sie uns mitteilen, zum Beispiel Name, Kontaktdaten, Fahrzeugwünsche, Budget und Fahrzeugdaten. Für die Begleitung bei Zulassung können weitere Angaben und Unterlagen erforderlich sein.',
          'Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen und die Erfüllung des Vertrags (Art. 6 Abs. 1 lit. b DSGVO), bei sonstigen Anfragen unser berechtigtes Interesse an der Beantwortung (Art. 6 Abs. 1 lit. f DSGVO). Die Angabe ist freiwillig; ohne die erforderlichen Daten können wir die Leistung jedoch nicht erbringen.',
          'Bei den genutzten Diensten gelten zusätzlich die Datenschutzbestimmungen der Anbieter:',
          {
            list: [
              'WhatsApp: WhatsApp Ireland Limited, Irland (https://www.whatsapp.com/legal/privacy-policy-eea)',
              'Telegram: Telegram Messenger Inc. (https://telegram.org/privacy)',
              'E-Mail (Gmail): Google Ireland Limited, Irland (https://policies.google.com/privacy)'
            ]
          },
          'Diese Anbieter können Daten außerhalb der EU verarbeiten, auch in Staaten ohne Angemessenheitsbeschluss. Sie entscheiden selbst, welchen Kontaktweg Sie nutzen; Telefon und E-Mail stehen als Alternative zu den Messengern zur Verfügung.'
        ]
      },
      {
        title: 'Weitergabe an Dritte',
        blocks: [
          'Wir geben Ihre Daten nur weiter, soweit dies für die von Ihnen gewünschte Leistung erforderlich ist (Art. 6 Abs. 1 lit. b DSGVO), etwa an Zulassungsstellen, Fahrzeugverkäufer oder Transportunternehmen, oder wenn wir gesetzlich dazu verpflichtet sind (Art. 6 Abs. 1 lit. c DSGVO). Ein Verkauf Ihrer Daten findet nicht statt.',
          'Bei Bedarf stellen wir für die Kfz-Versicherung den Kontakt zu einem Versicherungsspezialisten her, der Sie berät. Wir selbst schließen keine Versicherungen ab. Ihre Daten geben wir an diese Person nur mit Ihrer Einwilligung weiter (Art. 6 Abs. 1 lit. a DSGVO).'
        ]
      },
      {
        title: 'Speicherdauer',
        blocks: [
          'Nachrichten und Kundendaten werden auf dem Mobiltelefon des Verantwortlichen gespeichert und 6 Monate nach dem letzten Kontakt bzw. nach Abschluss des Auftrags gelöscht.',
          'Unterlagen, für die gesetzliche Aufbewahrungsfristen gelten (insbesondere Rechnungen und Geschäftsbriefe nach § 147 AO und § 257 HGB), bewahren wir für die gesetzlich vorgeschriebene Dauer von 6 bis 10 Jahren auf.'
        ]
      },
      {
        title: 'Kundenstimmen, Fotos und Videos',
        blocks: [
          'Bewertungen, Fotos und Videos von Kunden und ihren Fahrzeugen veröffentlichen wir nur mit deren Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 22 KunstUrhG). Die Inhalte bleiben bis zum Widerruf veröffentlicht.',
          'Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, zum Beispiel per E-Mail. Wir entfernen die Inhalte dann von unserer Website.'
        ]
      },
      {
        title: 'Links zu sozialen Netzwerken',
        blocks: [
          'Unsere Profile bei Instagram und TikTok sind nur verlinkt; es sind keine Plug-ins dieser Netzwerke eingebunden. Erst wenn Sie einen Link anklicken, gelten die Datenschutzbestimmungen des jeweiligen Anbieters.'
        ]
      },
      {
        title: 'Ihre Rechte',
        blocks: [
          'Sie haben nach der DSGVO das Recht auf:',
          {
            list: [
              'Auskunft (Art. 15)',
              'Berichtigung (Art. 16)',
              'Löschung (Art. 17)',
              'Einschränkung der Verarbeitung (Art. 18)',
              'Datenübertragbarkeit (Art. 20)',
              'Widerruf erteilter Einwilligungen (Art. 7 Abs. 3)'
            ]
          },
          'Widerspruchsrecht (Art. 21 DSGVO): Soweit wir Daten auf Grundlage berechtigter Interessen verarbeiten, können Sie der Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.',
          'Sie haben außerdem das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren. Für uns zuständig ist:',
          {
            lines: [
              'Unabhängiges Landeszentrum für Datenschutz Schleswig-Holstein (ULD)',
              'Holstenstraße 98, 24103 Kiel',
              'mail@datenschutzzentrum.de'
            ]
          }
        ]
      },
      {
        title: 'Sicherheit',
        blocks: [
          'Die Website wird verschlüsselt über HTTPS übertragen. Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.'
        ]
      }
    ]
  }
};
