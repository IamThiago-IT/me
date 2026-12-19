export type CvFile = {
    href: string;
    downloadName: string;
    label: string;
    ariaLabel?: string;
};

export function getCvFiles(): CvFile[] {
    return [
        {
            href: '/cv-ptbr.pdf',
            downloadName: 'Curriculo-PTBR.pdf',
            label: 'Baixar CV (PT-BR)',
            ariaLabel: 'Baixar currículo em português',
        },
        {
            href: '/cv-en.pdf',
            downloadName: 'Resume-EN.pdf',
            label: 'Download CV (EN)',
            ariaLabel: 'Download résumé in English',
        },
    ];
}
