import emailImg from '../assets/projects/email-security.svg';
import siemImg from '../assets/projects/siem-logging.svg';
import alertingImg from '../assets/projects/logic-apps-alerting.svg';
import voipImg from '../assets/projects/teams-voip.svg';
import deployImg from '../assets/projects/fog-deployment.svg';
import siteImg from '../assets/projects/portfolio-site.svg';

// Each project can later get a `link` field pointing to its Substack write-up.
export const projects = [
  {
    id: 'email-security',
    title: 'Email Security Modernization',
    category: 'Security Engineering',
    image: emailImg,
    description:
      'Led discovery, communications, implementation, and monitoring to bring SPF, DKIM, and DMARC policy and email deliverability under control across 200 domains.',
  },
  {
    id: 'siem-logging',
    title: 'SIEM Integration & Logging Modernization',
    category: 'Security Engineering',
    image: siemImg,
    description:
      'Leading data lake integration with critical applications and infrastructure so security logging aligns with CISA best practices and supports faster investigations.',
  },
  {
    id: 'logic-apps-alerting',
    title: 'Cross-Platform Security Alerting',
    category: 'Automation',
    image: alertingImg,
    description:
      'Built Azure Logic Apps that route Microsoft security alerts into Jira and Teams, so the right people see incidents where they already work.',
  },
  {
    id: 'teams-voip',
    title: 'Mitel to Microsoft Teams VoIP Migration',
    category: 'Infrastructure',
    image: voipImg,
    description:
      'Engineered an organization-wide move off a legacy Mitel phone system onto Microsoft Teams calling and VoIP.',
  },
  {
    id: 'fog-deployment',
    title: 'Automated Endpoint Deployment',
    category: 'Automation',
    image: deployImg,
    description:
      'Automated hardware imaging and software deployment with FOG Server and PowerShell to make new-device setup faster and more consistent.',
  },
  {
    id: 'portfolio-site',
    title: 'Personal Portfolio Site',
    category: 'Web Development',
    image: siteImg,
    description:
      'This site: a multi-page React and React Router app built for IS 312 at City University of Seattle, showcasing my background, résumé, and projects.',
  },
];
