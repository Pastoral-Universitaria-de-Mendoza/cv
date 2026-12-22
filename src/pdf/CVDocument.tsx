import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import { generateProfileSummary, normalizeName, normalizePhoneDisplay } from '../utils/formatters';
import { translateTaskChip } from '../data/mendozaData';

interface Palette {
  accent: string;
  accentLight: string;
  accentBorder: string;
}

const PALETTES: Palette[] = [
  { accent: '#1E3A5F', accentLight: '#EFF6FF', accentBorder: '#BFDBFE' }, // Azul Marino
  { accent: '#14532D', accentLight: '#F0FDF4', accentBorder: '#BBF7D0' }, // Verde Bosque
  { accent: '#7F1D1D', accentLight: '#FEF2F2', accentBorder: '#FECACA' }, // Borgoña
  { accent: '#334155', accentLight: '#F8FAFC', accentBorder: '#CBD5E1' }, // Pizarra
  { accent: '#312E81', accentLight: '#EEF2FF', accentBorder: '#C7D2FE' }, // Índigo
  { accent: '#7C2D12', accentLight: '#FFF7ED', accentBorder: '#FED7AA' }, // Terracota
];

type LayoutVariant = 'classic' | 'modern-band' | 'minimal-circle';
const LAYOUTS: LayoutVariant[] = ['classic', 'modern-band', 'minimal-circle'];

const INK = '#0F172A';
const BODY = '#1E293B';
const MUTED = '#475569';
const SUBTLE = '#64748B';
const RULE = '#CBD5E1';
const SURFACE = '#F8FAFC';
const TAG_BG = '#F1F5F9';

const createStyles = (palette: Palette, layout: LayoutVariant) =>
  StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: BODY,
    backgroundColor: '#FFFFFF',
    paddingTop: 36,
    paddingBottom: 40,
    paddingHorizontal: 44,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: layout === 'classic' ? 6 : 0,
    backgroundColor: palette.accent,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    marginBottom: 18,
    ...(layout === 'modern-band'
      ? {
          backgroundColor: palette.accentLight,
          padding: 14,
          borderRadius: 6,
          borderLeftWidth: 4,
          borderLeftColor: palette.accent,
        }
      : {
          borderBottomWidth: 1.5,
          borderBottomColor: palette.accent,
        }),
  },
  headerText: { flex: 1, paddingRight: 16 },
  name: {
    fontSize: 22,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    color: INK,
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  rubroSubtitle: {
    fontSize: 10,
    lineHeight: 1.3,
    fontFamily: 'Helvetica-Bold',
    color: palette.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  contactItem: {
    fontSize: 9.5,
    lineHeight: 1.4,
    color: MUTED,
    marginRight: 12,
    marginBottom: 2,
  },
  contactStrong: {
    fontFamily: 'Helvetica-Bold',
    color: INK,
  },
  photo: {
    width: 82,
    height: 82,
    objectFit: 'cover',
    borderRadius: layout === 'minimal-circle' ? 41 : 8,
    borderWidth: 1.5,
    borderColor: RULE,
  },
  section: { marginBottom: 18 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: RULE,
    paddingBottom: 5,
    marginBottom: 10,
  },
  sectionAccentDot: {
    width: 4,
    height: 11,
    backgroundColor: palette.accent,
    borderRadius: 1,
    marginRight: 7,
  },
  sectionTitle: {
    fontSize: 11,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    color: palette.accent,
    letterSpacing: 0.9,
  },
  profileBox: {
    backgroundColor: SURFACE,
    borderLeftWidth: 3,
    borderLeftColor: palette.accent,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 3,
  },
  paragraph: {
    textAlign: 'left',
    color: BODY,
    fontSize: 10,
    lineHeight: 1.55,
  },
  expBlock: {
    marginBottom: 13,
    paddingLeft: 10,
    borderLeftWidth: 1.5,
    borderLeftColor: '#E2E8F0',
  },
  expTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  expRole: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
    lineHeight: 1.3,
    color: INK,
    flex: 1,
    paddingRight: 8,
  },
  expPeriodBadge: {
    backgroundColor: TAG_BG,
    color: MUTED,
    fontSize: 8.5,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 3,
  },
  expPlace: {
    color: MUTED,
    fontSize: 9.5,
    lineHeight: 1.35,
    marginBottom: 5,
  },
  bullet: { flexDirection: 'row', marginBottom: 4, paddingLeft: 2 },
  bulletDot: { width: 12, lineHeight: 1.5, color: palette.accent, fontFamily: 'Helvetica-Bold' },
  bulletText: { flex: 1, lineHeight: 1.5, color: BODY },
  bulletLabel: { fontFamily: 'Helvetica-Bold', color: INK },
  chipsGroupLabel: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: SUBTLE,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
    marginTop: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 7,
  },
  chipPrimary: {
    backgroundColor: palette.accentLight,
    borderWidth: 0.75,
    borderColor: palette.accentBorder,
    color: palette.accent,
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  chipNeutral: {
    backgroundColor: TAG_BG,
    borderWidth: 0.75,
    borderColor: '#E2E8F0',
    color: BODY,
    fontSize: 9,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  refCard: {
    backgroundColor: SURFACE,
    borderWidth: 0.75,
    borderColor: '#E2E8F0',
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  refRow: { fontSize: 10, color: BODY },
  footer: {
    position: 'absolute',
    bottom: 16,
    left: 42,
    right: 42,
    textAlign: 'right',
    fontSize: 8.5,
    color: SUBTLE,
  },
});

type CVStyles = ReturnType<typeof createStyles>;

const Bullet: React.FC<{ styles: CVStyles; label?: string; text: string }> = ({
  styles,
  label,
  text,
}) => (
  <View style={styles.bullet} wrap={false}>
    <Text style={styles.bulletDot}>•</Text>
    <Text style={styles.bulletText}>
      {label ? <Text style={styles.bulletLabel}>{label}: </Text> : null}
      {text}
    </Text>
  </View>
);

const Section: React.FC<{ styles: CVStyles; title: string; children: React.ReactNode }> = ({
  styles,
  title,
  children,
}) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader} minPresenceAhead={40}>
      <View style={styles.sectionAccentDot} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
);

export const CVDocument: React.FC<{ data: CVData }> = ({ data }) => {
  const seed = Math.abs(data.templateSeed ?? 0);
  const palette = PALETTES[seed % PALETTES.length];
  const layout = LAYOUTS[Math.floor(seed / PALETTES.length) % LAYOUTS.length];
  const styles = createStyles(palette, layout);

  const LocalBullet: React.FC<{ label?: string; text: string }> = (props) => (
    <Bullet styles={styles} {...props} />
  );
  const LocalSection: React.FC<{ title: string; children: React.ReactNode }> = (props) => (
    <Section styles={styles} {...props} />
  );
  const displayName = normalizeName(data.fullName) || 'Postulante';
  const displayPhone = normalizePhoneDisplay(data.phone);
  const hasFormalExp = !data.noFormalExperience && data.experiences.length > 0;

  const availability: string[] = [];
  if (data.fullTimeOrRotating === true) availability.push('Disponibilidad full-time y turnos rotativos');
  if ((data.preferredShifts || []).length > 0)
    availability.push(`Turnos disponibles: ${(data.preferredShifts || []).join(', ')}`);
  if (data.weekendsAvailable === true) availability.push('Disponibilidad los fines de semana');
  if (data.immediateStart === true) availability.push('Disponibilidad de incorporación inmediata');
  if (data.canTravel === true) availability.push('Disponibilidad para trasladarse / trabajar en otras zonas');

  const extras: string[] = [];
  if (data.hasLicense === true)
    extras.push(
      data.licenseCategory
        ? `Carnet de conducir (categoría ${data.licenseCategory})`
        : 'Carnet de conducir'
    );
  if (data.hasMobility === true)
    extras.push(data.mobilityType ? `Movilidad propia (${data.mobilityType})` : 'Movilidad propia');
  if (data.hasFoodHandling === true) extras.push('Manipulación de alimentos / Libreta sanitaria');

  const skillsBlock = () => {
    const hasAny =
      data.strengths.length > 0 ||
      data.digitalTools.length > 0 ||
      availability.length > 0 ||
      extras.length > 0;
    if (!hasAny) return null;
    return (
      <LocalSection title="HABILIDADES Y DISPONIBILIDAD">
        {data.strengths.length > 0 && (
          <View wrap={false}>
            <Text style={styles.chipsGroupLabel}>Fortalezas</Text>
            <View style={styles.chipsRow}>
              {data.strengths.map((s) => (
                <Text key={s} style={styles.chipPrimary}>
                  {s}
                </Text>
              ))}
            </View>
          </View>
        )}
        {data.digitalTools.length > 0 && (
          <View wrap={false}>
            <Text style={styles.chipsGroupLabel}>Herramientas digitales</Text>
            <View style={styles.chipsRow}>
              {data.digitalTools.map((tool) => (
                <Text key={tool} style={styles.chipNeutral}>
                  {tool}
                </Text>
              ))}
            </View>
          </View>
        )}
        {availability.map((a) => (
          <LocalBullet key={a} text={a} />
        ))}
        {extras.map((a) => (
          <LocalBullet key={a} text={a} />
        ))}
      </LocalSection>
    );
  };

  const experienceBlock = () => {
    const indTasks = data.independentTasks || [];
    if (!hasFormalExp && (!data.noFormalExperience || indTasks.length === 0)) return null;
    if (!hasFormalExp && data.noFormalExperience && indTasks.length > 0) {
      return (
        <LocalSection title="EXPERIENCIA INDEPENDIENTE Y OFICIOS">
          {indTasks.map((t, i) => (
            <LocalBullet key={i} text={t} />
          ))}
        </LocalSection>
      );
    }
    return (
      <LocalSection title="EXPERIENCIA LABORAL">
        {data.experiences.map((exp) => {
          const startStr = [exp.startMonth?.trim(), exp.startYear.trim()].filter(Boolean).join(' ');
          const endStr = exp.isCurrent
            ? 'Actualidad'
            : [exp.endMonth?.trim(), exp.endYear.trim()].filter(Boolean).join(' ');
          const period = startStr || endStr ? `${startStr || '—'} - ${endStr || '—'}` : '';
          const tasks = exp.selectedTasks.map((c) => translateTaskChip(data.rubro, c));
          if (exp.extraTask.trim()) tasks.push(exp.extraTask.trim());
          return (
            <View key={exp.id} style={styles.expBlock}>
              <View style={styles.expTop} wrap={false}>
                <Text style={styles.expRole}>{exp.role.trim() || 'Trabajador/a'}</Text>
                {period ? <Text style={styles.expPeriodBadge}>{period}</Text> : null}
              </View>
              {exp.place.trim() ? <Text style={styles.expPlace}>{exp.place.trim()}</Text> : null}
              {tasks.map((t, i) => (
                <LocalBullet key={i} text={t} />
              ))}
            </View>
          );
        })}
      </LocalSection>
    );
  };

  const educationBlock = () => {
    const eduDetails = [
      `${data.educationLevel} — ${data.educationStatus}`,
      data.educationInstitution?.trim(),
      data.educationYear?.trim() ? `(${data.educationYear.trim()})` : '',
    ]
      .filter(Boolean)
      .join(' ');
    const validLangs = (data.languages || []).filter((l) => l.language.trim());

    return (
      <LocalSection title="ESTUDIOS Y CAPACITACIONES">
        <LocalBullet text={eduDetails} />
        {data.courses
          .filter((c) => c.name.trim())
          .map((c) => (
            <LocalBullet
              key={c.id}
              text={`${c.name.trim()}${c.institution.trim() ? ` — ${c.institution.trim()}` : ''}`}
            />
          ))}
        {validLangs.length > 0 && (
          <LocalBullet
            label="Idiomas"
            text={validLangs
              .map((l) => `${l.language.trim()}${l.level.trim() ? ` (${l.level.trim()})` : ''}`)
              .join(', ')}
          />
        )}
      </LocalSection>
    );
  };

  const referenceBlock = () => {
    const validRefs = data.references.filter((r) => r.name.trim());
    if (validRefs.length === 0) return null;
    return (
      <LocalSection title="REFERENCIAS">
        {validRefs.map((r) => (
          <View key={r.id} style={[styles.refCard, { marginBottom: 6 }]} wrap={false}>
            <Text style={styles.refRow}>
              <Text style={styles.bulletLabel}>{r.name.trim()}</Text>
              {r.relation.trim() ? ` (${r.relation.trim()})` : ''}
              {r.phone.trim() ? ` — Tel: ${normalizePhoneDisplay(r.phone)}` : ''}
            </Text>
          </View>
        ))}
      </LocalSection>
    );
  };

  return (
    <Document title={`CV - ${displayName}`} author={displayName} language="es-AR">
      <Page size="A4" style={styles.page}>
        <View style={styles.topBar} fixed />

        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.name}>{displayName}</Text>
            {data.targetRole?.trim() ? (
              <Text style={styles.rubroSubtitle}>{data.targetRole.trim()}</Text>
            ) : data.rubro ? (
              <Text style={styles.rubroSubtitle}>{data.rubro}</Text>
            ) : null}
            <View style={styles.contactGrid}>
              {displayPhone ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>WhatsApp: </Text>
                  {displayPhone}
                </Text>
              ) : null}
              {data.altPhone?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Tel. alt.: </Text>
                  {normalizePhoneDisplay(data.altPhone)}
                </Text>
              ) : null}
              {data.email.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Email: </Text>
                  {data.email.trim()}
                </Text>
              ) : null}
              {data.location ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Localidad: </Text>
                  {data.location}
                </Text>
              ) : null}
              {data.ageOrBirth?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Edad: </Text>
                  {data.ageOrBirth.trim()}
                </Text>
              ) : null}
              {data.dniOrCuil?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>DNI/CUIL: </Text>
                  {data.dniOrCuil.trim()}
                </Text>
              ) : null}
              {data.linkedinOrPortfolio?.trim() ? (
                <Text style={styles.contactItem}>
                  <Text style={styles.contactStrong}>Perfil: </Text>
                  {data.linkedinOrPortfolio.trim()}
                </Text>
              ) : null}
            </View>
          </View>
          {data.photoDataUrl ? <Image src={data.photoDataUrl} style={styles.photo} /> : null}
        </View>

        <LocalSection title="PERFIL PROFESIONAL">
          <View style={styles.profileBox}>
            <Text style={styles.paragraph}>
              {data.customProfile?.trim() || generateProfileSummary(data)}
            </Text>
          </View>
        </LocalSection>

        {hasFormalExp ? (
          <>
            {experienceBlock()}
            {skillsBlock()}
            {educationBlock()}
          </>
        ) : (
          <>
            {skillsBlock()}
            {educationBlock()}
          </>
        )}

        {referenceBlock()}

        <Text
          style={styles.footer}
          fixed
          render={({ pageNumber, totalPages }) =>
            totalPages > 1 ? `Página ${pageNumber} de ${totalPages}` : ''
          }
        />
      </Page>
    </Document>
  );
};
