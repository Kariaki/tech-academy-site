export const metadata = {
  title: 'Terms of Service - Academia',
  description: 'Read the Terms of Service for Academia.',
};

export default function TermsOfServicePage() {
  return (
    <div className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl 2xl:prose-2xl mx-auto py-12 px-4 max-w-3xl">
      <h1 className="font-headline text-primary">Terms of Service</h1>
      <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

      <p>Welcome to Academia! These terms and conditions outline the rules and regulations for the use of Academia's Website, located at [Your Website URL].</p>

      <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use Academia if you do not agree to take all of the terms and conditions stated on this page.</p>

      <h2 className="font-headline text-primary">Cookies</h2>
      <p>We employ the use of cookies. By accessing Academia, you agreed to use cookies in agreement with the Academia's Privacy Policy.</p>
      <p>Most interactive websites use cookies to let us retrieve the user's details for each visit. Cookies are used by our website to enable the functionality of certain areas to make it easier for people visiting our website. Some of our affiliate/advertising partners may also use cookies.</p>

      <h2 className="font-headline text-primary">License</h2>
      <p>Unless otherwise stated, Academia and/or its licensors own the intellectual property rights for all material on Academia. All intellectual property rights are reserved. You may access this from Academia for your own personal use subjected to restrictions set in these terms and conditions.</p>
      <p>You must not:</p>
      <ul>
        <li>Republish material from Academia</li>
        <li>Sell, rent or sub-license material from Academia</li>
        <li>Reproduce, duplicate or copy material from Academia</li>
        <li>Redistribute content from Academia</li>
      </ul>

      <h2 className="font-headline text-primary">User Comments</h2>
      <p>This Agreement shall begin on the date hereof.</p>
      <p>Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. Academia does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of Academia,its agents and/or affiliates. Comments reflect the views and opinions of the person who post their views and opinions. To the extent permitted by applicable laws, Academia shall not be liable for the Comments or for any liability, damages or expenses caused and/or suffered as a result of any use of and/or posting of and/or appearance of the Comments on this website.</p>
      <p>Academia reserves the right to monitor all Comments and to remove any Comments which can be considered inappropriate, offensive or causes breach of these Terms and Conditions.</p>

      <h2 className="font-headline text-primary">Disclaimer</h2>
      <p>To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will:</p>
      <ul>
        <li>limit or exclude our or your liability for death or personal injury;</li>
        <li>limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
        <li>limit any of our or your liabilities in any way that is not permitted under applicable law; or</li>
        <li>exclude any of our or your liabilities that may not be excluded under applicable law.</li>
      </ul>
      <p>The limitations and prohibitions of liability set in this Section and elsewhere in this disclaimer: (a) are subject to the preceding paragraph; and (b) govern all liabilities arising under the disclaimer, including liabilities arising in contract, in tort and for breach of statutory duty.</p>
      <p>As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss or damage of any nature.</p>

      <p>For any questions regarding our Terms of Service, please contact us at [Your Contact Email].</p>
    </div>
  );
}
