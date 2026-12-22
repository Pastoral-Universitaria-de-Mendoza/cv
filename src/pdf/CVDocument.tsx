import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import {
  formatPeriod,
  formatStrengthLabel,
  generateProfileSummary,
  normalizeName,
  normalizePhoneDisplay,
  sortExperiencesDesc,
} from '../utils/formatters';
import { RUBRO_OPTIONS, translateTaskChip } from '../data/mendozaData';

const BLACK = '#000000';
const DARK = '#1A1A1A';

// Standard Helvetica base-14 fonts with unified body size/line-height and no decorative shapes for clean ATS parsing.
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    lineHeight: 1.32,
    color: BLACK,
    backgroundColor: '#FFFFFF',
    paddingTop: 26,
    paddingBottom: 24,
    paddingHorizontal: 36,
  },
  headerCentered: {
    alignItems: 'center',
    marginBottom: 10,
  },
  headerWithPhoto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTextLeft: {
    flex: 1,
    paddingRight: 14,
  },
  name: {
    fontSize: 20,
    lineHeight: 1.15,
    fontFamily: 'Helvetica-Bold',
    color: BLACK,
    marginBottom: 3,
  },
  roleSubtitle: {
    fontSize: 10,
    lineHeight: 1.32,
    fontFamily: 'Helvetica-Bold',
    color: DARK,
    marginBottom: 2,
  },
  headerLine: {
    fontSize: 10,
    lineHeight: 1.32,
    color: DARK,
    marginBottom: 1,
  },
  headerLineCentered: {
    textAlign: 'center',
  },
  photo: {
    width: 60,
    height: 60,
    objectFit: 'cover',
    borderRadius: 2,
  },
  section: {
    marginBottom: 8.5,
  },
  sectionHeader: {
    borderTopWidth: 1.2,
    borderTopColor: BLACK,
    paddingTop: 5,
    marginBottom: 3.5,
  },
  sectionTitle: {
    fontSize: 11,
    lineHeight: 1.2,
    fontFamily: 'Helvetica-Bold',
    color: BLACK,
  },
  paragraph: {
    fontSize: 10,
    lineHeight: 1.32,
    color: BLACK,
    textAlign: 'left',
  },
  entryBlock: {
    marginBottom: 5.5,
  },
  entryBlockLast: {
    marginBottom: 0,
  },
  entryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 1,
  },
  entryTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    lineHeight: 1.32,
    color: BLACK,
    flex: 1,
    paddingRight: 10,
  },
  entryDate: {
    fontSize: 10,
    lineHeight: 1.32,
    color: DARK,
    flexShrink: 0,
  },
  entrySub: {
    fontSize: 10,
    lineHeight: 1.32,
    color: DARK,
    marginBottom: 2,
  },
  subLabel: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    lineHeight: 1.32,
    color: BLACK,
    marginTop: 2,
    marginBottom: 2,
  },
  bullet: {
    flexDirection: 'row',
    marginBottom: 1.5,
    paddingLeft: 8,
  },
  bulletDot: {
    width: 9,
    fontSize: 10,
    lineHeight: 1.32,
    color: BLACK,
  },
  bulletText: {
    flex: 1,
    fontSize: 10,
    lineHeight: 1.32,
    color: BLACK,
  },
  bulletLabel: {
    fontFamily: 'Helvetica-Bold',
    color: BLACK,
  },
  footer: {
    position: 'absolute',
    bottom: 12,
    left: 36,
    right: 36,
    textAlign: 'right',
    fontSize: 9,
    color: DARK,
  },
});

const Bullet: React.FC<{ label?: string; text: string }> = ({ label, text }) => (
  <View style={styles.bullet} wrap={false}>
    <Text style={styles.bulletDot}>•</Text>
    <Text style={styles.bulletText}>
      {label ? <Text style={styles.bulletLabel}>{label}: </Text> : null}
      {text}
    </Text>
  </View>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader} minPresenceAhead={45} wrap={false}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
);

export const CVDocument: React.FC<{ data: CVData }> = ({ data }) => {
  const displayName = normalizeName(data.fullName) || 'Postulante';
  const displayPhone = normalizePhoneDisplay(data.phone);
  const rubroOption = RUBRO_OPTIONS.find((r) => r.id === data.rubro);
  const headerSubtitle =
    data.targetRole?.trim() ||
    (data.rubro === 'otros' && data.customRubro?.trim()
      ? data.customRubro.trim()
      : rubroOption?.label || '');
  const hasFormalExp = !data.noFormalExperience && data.experiences.length > 0;
  const sortedExperiences = sortExperiencesDesc(data.experiences);

  const contactLine = [
    data.location?.trim() || '',
    displayPhone,
    data.altPhone?.trim() ? normalizePhoneDisplay(data.altPhone) : '',
    data.email.trim(),
  ]
    .filter(Boolean)
    .join(' | ');
  const ageText = data.ageOrBirth?.trim() || '';
  const ageLabel = ageText ? (/\baños\b/i.test(ageText) ? `Edad: ${ageText}` : `Edad: ${ageText} años`) : '';
  const extraHeaderLine = [
    ageLabel,
    data.dniOrCuil?.trim() ? `DNI: ${data.dniOrCuil.trim()}` : '',
    data.linkedinOrPortfolio?.trim() || '',
  ]
    .filter(Boolean)
    .join(' | ');

  const availability: string[] = [];
  if (data.fullTimeOrRotating === true) availability.push('Full-time y turnos rotativos');
  if ((data.preferredShifts || []).length > 0)
    availability.push(`Turnos (${(data.preferredShifts || []).join(', ')})`);
  if (data.weekendsAvailable === true) availability.push('Fines de semana');
  if (data.immediateStart === true) availability.push('Incorporación inmediata');
  if (data.canTravel === true) availability.push('Traslado a otras zonas');

  const extras: string[] = [];
  if (data.hasLicense === true)
    extras.push(
      data.licenseCategory
        ? `Carnet de conducir categoría ${data.licenseCategory}`
        : 'Carnet de conducir'
    );
  if (data.hasMobility === true)
    extras.push(data.mobilityType ? `Movilidad propia (${data.mobilityType})` : 'Movilidad propia');
  if (data.hasFoodHandling === true) extras.push('Manipulación de alimentos y libreta sanitaria');

  const strengthLabels = data.strengths.map(formatStrengthLabel).filter(Boolean);
  const validLangs = (data.languages || []).filter(
    (l) => l.language.trim() && l.language.trim() !== 'Otro'
  );
  const validCourses = data.courses.filter((c) => c.name.trim());
  const validRefs = data.references.filter((r) => r.name.trim());
  const indTasks = data.independentTasks || [];

  const experienceBlock = () => {
    if (!hasFormalExp && (!data.noFormalExperience || indTasks.length === 0)) return null;
    if (!hasFormalExp && data.noFormalExperience && indTasks.length > 0) {
      return (
        <Section title="EXPERIENCIA LABORAL">
          <Text style={styles.entrySub}>Trabajos independientes y tareas comunitarias</Text>
          {indTasks.map((t, i) => (
            <Bullet key={i} text={t} />
          ))}
        </Section>
      );
    }
    return (
      <Section title="EXPERIENCIA LABORAL">
        {sortedExperiences.map((exp, idx) => {
          const period = formatPeriod(exp);
          const tasks = exp.selectedTasks.map((c) => translateTaskChip(data.rubro, c));
          if (exp.extraTask.trim()) tasks.push(exp.extraTask.trim());
          const isLast = idx === sortedExperiences.length - 1;
          return (
            <View key={exp.id} style={isLast ? styles.entryBlockLast : styles.entryBlock}>
              <View style={styles.entryTop} wrap={false}>
                <Text style={styles.entryTitle}>{exp.role.trim() || 'Personal operativo'}</Text>
                {period ? <Text style={styles.entryDate}>{period}</Text> : null}
              </View>
              {exp.place.trim() ? <Text style={styles.entrySub}>{exp.place.trim()}</Text> : null}
              {tasks.map((t, i) => (
                <Bullet key={i} text={t} />
              ))}
            </View>
          );
        })}
      </Section>
    );
  };

  const educationBlock = () => {
    const isHigherEdu =
      data.educationLevel === 'Terciario' || data.educationLevel === 'Universitario';
    const eduCareer = isHigherEdu ? data.educationCareer?.trim() || '' : '';
    const eduTitle = eduCareer
      ? `${eduCareer} (${data.educationLevel} - ${data.educationStatus})`
      : `${data.educationLevel} - ${data.educationStatus}`;
    const eduYear = data.educationYear?.trim() || '';
    const eduInst = data.educationInstitution?.trim() || '';

    return (
      <Section title="EDUCACIÓN">
        <View style={validCourses.length > 0 ? styles.entryBlock : styles.entryBlockLast} wrap={false}>
          <View style={styles.entryTop}>
            <Text style={styles.entryTitle}>{eduTitle}</Text>
            {eduYear ? <Text style={styles.entryDate}>{eduYear}</Text> : null}
          </View>
          {eduInst ? <Text style={styles.entrySub}>{eduInst}</Text> : null}
        </View>
        {validCourses.length > 0 && (
          <>
            <Text style={styles.subLabel}>Cursos y capacitaciones</Text>
            {validCourses.map((c) => (
              <Bullet
                key={c.id}
                text={`${c.name.trim()}${c.institution.trim() ? `, ${c.institution.trim()}` : ''}`}
              />
            ))}
          </>
        )}
      </Section>
    );
  };

  const skillsBlock = () => {
    if (strengthLabels.length === 0 && data.digitalTools.length === 0) return null;
    return (
      <Section title="HABILIDADES Y HERRAMIENTAS">
        {strengthLabels.length > 0 && (
          <Bullet label="Fortalezas" text={strengthLabels.join(', ')} />
        )}
        {data.digitalTools.length > 0 && (
          <Bullet label="Herramientas digitales" text={data.digitalTools.join(', ')} />
        )}
      </Section>
    );
  };

  const availabilityBlock = () => {
    if (availability.length === 0 && extras.length === 0) return null;
    return (
      <Section title="DISPONIBILIDAD Y ADICIONALES">
        {availability.length > 0 && (
          <Bullet label="Disponibilidad" text={availability.join(', ')} />
        )}
        {extras.map((item) => (
          <Bullet key={item} text={item} />
        ))}
      </Section>
    );
  };

  const languagesBlock = () => {
    if (validLangs.length === 0) return null;
    return (
      <Section title="IDIOMAS">
        {validLangs.map((l) => {
          const lang = l.language.trim();
          const lvl = l.level.trim();
          return (
            <Bullet
              key={l.id}
              label={lvl ? lang : undefined}
              text={lvl ? `Nivel ${lvl.toLowerCase()}` : lang}
            />
          );
        })}
      </Section>
    );
  };

  const referenceBlock = () => {
    if (validRefs.length === 0) return null;
    return (
      <Section title="REFERENCIAS">
        {validRefs.map((r) => {
          const details = [
            r.relation.trim(),
            r.phone.trim() ? `Tel: ${normalizePhoneDisplay(r.phone)}` : '',
          ]
            .filter(Boolean)
            .join(', ');
          return (
            <Bullet
              key={r.id}
              label={details ? r.name.trim() : undefined}
              text={details || r.name.trim()}
            />
          );
        })}
      </Section>
    );
  };

  const keywords = Array.from(
    new Set(
      [
        headerSubtitle,
        ...sortedExperiences.map((e) => e.role.trim()),
        ...validCourses.map((c) => c.name.trim()),
        ...strengthLabels,
        ...data.digitalTools,
        ...validLangs.map((l) => l.language.trim()),
        ...extras,
      ].filter(Boolean)
    )
  ).join(', ');

  return (
    <Document
      title={`CV - ${displayName}`}
      author={displayName}
      subject={headerSubtitle ? `Currículum Vitae - ${headerSubtitle}` : 'Currículum Vitae'}
      keywords={keywords || undefined}
      language="es-AR"
    >
      <Page size="A4" style={styles.page}>
        {data.photoDataUrl ? (
          <View style={styles.headerWithPhoto}>
            <View style={styles.headerTextLeft}>
              <Text style={styles.name}>{displayName}</Text>
              {headerSubtitle ? <Text style={styles.roleSubtitle}>{headerSubtitle}</Text> : null}
              {contactLine ? <Text style={styles.headerLine}>{contactLine}</Text> : null}
              {extraHeaderLine ? <Text style={styles.headerLine}>{extraHeaderLine}</Text> : null}
            </View>
            <Image src={data.photoDataUrl} style={styles.photo} />
          </View>
        ) : (
          <View style={styles.headerCentered}>
            <Text style={styles.name}>{displayName}</Text>
            {headerSubtitle ? (
              <Text style={[styles.roleSubtitle, styles.headerLineCentered]}>{headerSubtitle}</Text>
            ) : null}
            {contactLine ? (
              <Text style={[styles.headerLine, styles.headerLineCentered]}>{contactLine}</Text>
            ) : null}
            {extraHeaderLine ? (
              <Text style={[styles.headerLine, styles.headerLineCentered]}>{extraHeaderLine}</Text>
            ) : null}
          </View>
        )}

        <Section title="PERFIL PROFESIONAL">
          <Text style={styles.paragraph}>
            {data.customProfile?.trim() || generateProfileSummary(data)}
          </Text>
        </Section>

        {hasFormalExp ? (
          <>
            {experienceBlock()}
            {educationBlock()}
            {languagesBlock()}
            {skillsBlock()}
            {availabilityBlock()}
          </>
        ) : (
          <>
            {experienceBlock()}
            {educationBlock()}
            {skillsBlock()}
            {availabilityBlock()}
            {languagesBlock()}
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
