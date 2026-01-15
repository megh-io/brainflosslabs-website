import React from 'react';

export function Privacy() {
    return (
        <article className="max-w-3xl">
            {/* Header */}
            <header className="mb-12">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
                    Privacy Policy
                </h1>
                <p className="text-muted-foreground">
                    Last updated: January 15, 2026
                </p>
            </header>

            {/* Introduction */}
            <section className="mb-12">
                <p className="text-muted-foreground leading-relaxed mb-4">
                    This Privacy Policy outlines how Brainfloss UK Private Limited ("we", "us", or "our") collects, uses, and protects the personal data of users ("you" or "your") of the Brainfloss Labs virtual lab platform (the "Service"). We are committed to protecting your privacy and ensuring that your personal data is handled in a safe and responsible manner in compliance with the UK General Data Protection Regulation (UK GDPR).
                </p>
                <p className="text-muted-foreground leading-relaxed">
                    Brainfloss Labs is a virtual lab platform used for training purposes, where students are provided with virtual machines (VMs) to complete coding assignments and other training activities. This policy applies to all personal data processed by us in connection with the Service.
                </p>
            </section>

            {/* Data Controller */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Data Controller Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                    The data controller for the personal data processed through the Service is:
                </p>
                <div className="text-muted-foreground leading-relaxed">
                    <p className="text-white font-medium">Brainfloss UK Private Limited</p>
                    <p>Company Number: 14536853</p>
                    <p>Registered Address: Unit 66, The Grange, 1 Central Road, Morden SM4 5PQ</p>
                    <p className="mt-4">
                        For any data protection inquiries, you can contact our Data Protection Officer at{' '}
                        <a href="mailto:dpo@brainfloss.com" className="text-white hover:underline">
                            dpo@brainfloss.com
                        </a>.
                    </p>
                </div>
            </section>

            {/* Data We Collect */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Data We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                    We collect the following types of personal data from and about users of our Service:
                </p>

                <div className="overflow-x-auto mb-6">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left py-3 pr-4 text-white font-medium">Data Category</th>
                                <th className="text-left py-3 pr-4 text-white font-medium">Examples</th>
                                <th className="text-left py-3 text-white font-medium">Purpose</th>
                            </tr>
                        </thead>
                        <tbody className="text-muted-foreground">
                            <tr className="border-b border-white/5">
                                <td className="py-3 pr-4 align-top font-medium text-white/80">Identity Data</td>
                                <td className="py-3 pr-4 align-top">First name, last name, email address.</td>
                                <td className="py-3 align-top">To create and manage your user account and identify you on the platform.</td>
                            </tr>
                            <tr className="border-b border-white/5">
                                <td className="py-3 pr-4 align-top font-medium text-white/80">Technical Data</td>
                                <td className="py-3 pr-4 align-top">IP address, browser type and version, operating system, and other technology on the devices you use to access the Service.</td>
                                <td className="py-3 align-top">To ensure the security and proper functioning of our platform, and for analytics.</td>
                            </tr>
                            <tr>
                                <td className="py-3 pr-4 align-top font-medium text-white/80">Usage Data</td>
                                <td className="py-3 pr-4 align-top">Information about how you use our Service, including activity logs within the virtual machines, assignment submissions, and interaction with the platform features.</td>
                                <td className="py-3 align-top">To provide the Service, monitor for academic integrity and security, and to improve our platform.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                    We do not collect any special categories of personal data (e.g., health, race, or ethnic origin).
                </p>
            </section>

            {/* How We Use Your Data */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">How We Use Your Data</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                    We use your personal data for the following purposes:
                </p>
                <ul className="list-disc list-outside ml-5 text-muted-foreground space-y-3">
                    <li>
                        <span className="text-white/80 font-medium">To Provide and Manage the Service:</span> This includes creating and managing your account, providing you with access to the virtual labs, and delivering the core functionalities of the platform.
                    </li>
                    <li>
                        <span className="text-white/80 font-medium">For Monitoring and Security:</span> We monitor activity within the virtual machines to ensure the security of our platform and to uphold academic integrity. This is to prevent misuse of the Service and to ensure a safe learning environment.
                    </li>
                    <li>
                        <span className="text-white/80 font-medium">For Analytics and Improvement:</span> We use analytics tools to understand how our Service is used, which helps us to improve the user experience and develop new features.
                    </li>
                    <li>
                        <span className="text-white/80 font-medium">To Communicate with You:</span> We may use your contact information to send you important notices about the Service, such as updates to our terms or policies.
                    </li>
                </ul>
            </section>

            {/* Lawful Basis */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Lawful Basis for Processing</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                    Under UK GDPR, we rely on the following lawful bases for processing your personal data:
                </p>
                <ul className="list-disc list-outside ml-5 text-muted-foreground space-y-3">
                    <li>
                        <span className="text-white/80 font-medium">Performance of a Contract:</span> The processing of your personal data is necessary for the performance of the contract between us and the client (your employer or training provider) to provide you with the Service.
                    </li>
                    <li>
                        <span className="text-white/80 font-medium">Legitimate Interests:</span> We process your data for our legitimate interests, such as for security monitoring and service improvement, provided that these interests are not overridden by your rights and interests.
                    </li>
                </ul>
            </section>

            {/* Data Sharing */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Data Sharing and Third Parties</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                    We do not sell or rent your personal data to third parties. However, we may share your data with the following categories of third-party service providers who act as data processors on our behalf:
                </p>
                <ul className="list-disc list-outside ml-5 text-muted-foreground space-y-3">
                    <li>
                        <span className="text-white/80 font-medium">Authentication Services:</span> We use Amazon Web Services Cognito for user authentication, both for email/password and Single Sign-On (SSO) logins. Cognito processes your identity data to facilitate secure access to the Service.
                    </li>
                    <li>
                        <span className="text-white/80 font-medium">Analytics Providers:</span> We use Google Analytics and PostHog to collect and analyze usage data. This data is used to improve our Service and is processed in a way that does not directly identify you.
                    </li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                    We have agreements in place with these third-party service providers to ensure that they process your personal data securely and only for the purposes we specify.
                </p>
            </section>

            {/* Data Retention */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                    We will retain your personal data for a period of <span className="text-white/80 font-medium">one year</span> after the completion of your training course, or as otherwise required by our agreement with the client (your employer or training provider). After this period, your personal data will be securely deleted.
                </p>
            </section>

            {/* Your Rights */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Your Data Protection Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                    Under the UK GDPR, you have the following rights in relation to your personal data:
                </p>
                <ul className="list-disc list-outside ml-5 text-muted-foreground space-y-2">
                    <li><span className="text-white/80 font-medium">The right to be informed:</span> You have the right to be informed about the collection and use of your personal data.</li>
                    <li><span className="text-white/80 font-medium">The right of access:</span> You have the right to access your personal data and supplementary information.</li>
                    <li><span className="text-white/80 font-medium">The right to rectification:</span> You have the right to have inaccurate personal data rectified, or completed if it is incomplete.</li>
                    <li><span className="text-white/80 font-medium">The right to erasure:</span> You have the right to have your personal data erased.</li>
                    <li><span className="text-white/80 font-medium">The right to restrict processing:</span> You have the right to request the restriction or suppression of your personal data.</li>
                    <li><span className="text-white/80 font-medium">The right to data portability:</span> You have the right to obtain and reuse your personal data for your own purposes across different services.</li>
                    <li><span className="text-white/80 font-medium">The right to object:</span> You have the right to object to the processing of your personal data in certain circumstances.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                    To exercise any of these rights, please contact us at{' '}
                    <a href="mailto:dpo@brainfloss.com" className="text-white hover:underline">dpo@brainfloss.com</a>.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                    You also have the right to lodge a complaint with the Information Commissioner's Office (ICO), the UK supervisory authority for data protection issues ({' '}
                    <a href="https://www.ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">www.ico.org.uk</a>).
                </p>
            </section>

            {/* Cookies */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Cookies and Tracking Technologies</h2>
                <p className="text-muted-foreground leading-relaxed">
                    We use cookies for session management and to keep you logged into the Service. We also use cookies in conjunction with our analytics providers (Google Analytics and PostHog) to collect information about your use of our platform. You can control the use of cookies at the individual browser level.
                </p>
            </section>

            {/* Data Security */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                    We have implemented appropriate technical and organizational security measures to protect your personal data from accidental or unlawful destruction, loss, alteration, unauthorized disclosure, or access. However, please be aware that no method of transmission over the internet or method of electronic storage is 100% secure.
                </p>
            </section>

            {/* Changes */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-4">Changes to This Privacy Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this Privacy Policy periodically for any changes.
                </p>
            </section>

            {/* Contact */}
            <section>
                <h2 className="text-2xl font-semibold text-white mb-4">Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                    If you have any questions about this Privacy Policy or our data protection practices, please contact us at:
                </p>
                <div className="text-muted-foreground">
                    <p>
                        <span className="text-white/80 font-medium">Email:</span>{' '}
                        <a href="mailto:hi@brainflosslabs.com" className="text-white hover:underline">hi@brainflosslabs.com</a>{' '}
                        or{' '}
                        <a href="mailto:dpo@brainfloss.com" className="text-white hover:underline">dpo@brainfloss.com</a>
                    </p>
                    <p className="mt-2">
                        <span className="text-white/80 font-medium">Address:</span> Unit 66, The Grange, 1 Central Road, Morden SM4 5PQ
                    </p>
                </div>
            </section>
        </article>
    );
}
