'use client';

import { useTranslations } from 'next-intl';
import { CtaSection } from '@/components/ui/cta-section';

export function ServiceDetailCta() {
  const t = useTranslations('ServiceDetail.cta');

  return (
    <CtaSection
      imageSrc="/images/team/echipa-cta.webp"
      imageAlt="Echipa Stan-Baculescu"
      label={t('label')}
      title={t('title')}
      description={t('description')}
      buttonText={t('button')}
      buttonTextShort="Consultație"
      buttonHref="/contact"
      phoneText="+40 744 201 694"
      phoneHref="tel:+40744201694"
      callLabel={t('callLabel')}
      callLabelShort="Sună"
      availableText={t('available')}
      className="bg-white"
    />
  );
}
