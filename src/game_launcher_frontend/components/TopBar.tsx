import React from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useNavigate } from "react-router-dom";
import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { useScrollPosition } from "@todayweb/hooks";
import { useAuthContext } from "@/context/authContext";
import { useGlobalContext } from "@/context/globalContext";
import { useThemeContext } from "@/context/themeContext";
import { navPaths } from "@/shared";
import { cx } from "@/utils";
import SideBar from "./SideBar";
import ThemeSwitcher from "./ThemeSwitcher";
import Button from "./ui/Button";
import { useGetUserProfileDetail } from "@/api/profile";
import Loader from "./ui/Loader";
import toast from "react-hot-toast";
import "../styles/Terms.css";
import Space from "./ui/Space";

import "@nfid/identitykit/react/styles.css"
// @ts-ignore 
import { ConnectWallet, ConnectWalletButton } from "@nfid/identitykit/react";
// @ts-ignore 
import { IdentityKitProvider, useAuth, useIdentity } from "@nfid/identitykit/react";
import IdentityKitButton from "./IdentityKitButton";

const TopBar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { isOpenNavSidebar, setIsOpenNavSidebar } = useGlobalContext();
  const { session, login, logout } = useAuthContext();
  const { theme } = useThemeContext();

  const scrollY = useScrollPosition();

  const openOrNotTop = (open: boolean) => scrollY > 0 || open;

  const principal = session?.address?.slice(0, 10);

  const paths = [
    {
      name: t("navigation.gaming_guilds"),
      path: navPaths.home
    },
    {
      name: t("navigation.launchpad"),
      path: navPaths.launchpad
    }
  ];

  const dev_tools = [
    {
      name: t("navigation.browse_games"),
      path: navPaths.browse_games,
    },
    {
      name: t("navigation.upload_games"),
      path: navPaths.upload_games,
    },
    {
      name: t("navigation.world_deployer"),
      path: navPaths.world_deployer
    },
    {
      name: t("navigation.manage_NFTs"),
      path: navPaths.manage_nfts,
    },
    {
      name: t("navigation.token_deployer"),
      path: navPaths.token_deployer,
    }
  ];

  const [selectedOption, setSelectedOption] = React.useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const { data: userProfile, isLoading } = useGetUserProfileDetail();

  const handleOptionClickLoggedIn = () => {
    setIsDropdownOpen(false);
  };

  const handleTosClick = () => {
    setIsOpenNavSidebar(false);
    toast.custom(() => (
      <div className="w-full h-screen bg-black/50 text-center p-0 m-0">
        <div className="w-3/4 rounded-3xl mb-7 p-0.5 gradient-bg mt-32 inline-block">
          <div className="h-full w-full dark:bg-white bg-dark rounded-3xl p-4 dark:text-black text-white">
            <p className="text-2xl font-bold mt-4">Terms Of Service</p>
            <p className="c5 c3"><span className="c1"></span></p>
            <p className="c5 c3"><span className="c1"></span></p>
            <div className="overflow-y-auto h-80 px-20 ml-0 text-left">
              <p className="c5"><span className="c8">Last Revised:</span><span className="c2">&nbsp;October 22, 2024</span></p>
              <br></br>
              <b>INTRODUCTION</b>
              <br></br>
              <br></br>

              BOOM Launchpad (“Platform”) is a Platform operated by RocketBlast Labs Inc (“RocketBlast”, "we", “us”, or “our”).
              <br></br>
              <br></br>
              These Terms of Use (“Terms”) govern your access to and use of the Platform, including any of its subdomains and any functionality and services provided via the Platform ( “Services”).
              <br></br>
              <br></br>
              By accessing or using the Platform, connecting your Digital Wallet with the Platform, or by indicating your acceptance through the "I accept" button or respective check box in connection with or related to these Terms, you are acknowledging that you have read, accepted without modifications, and agreed to be bound by these Terms and all terms incorporated herein by reference.
              <br></br>
              <br></br>
              Please read these Terms carefully as they affect your obligations and legal rights as they establish a legally binding agreement between you and us.
              <br></br>
              <br></br>
              If you do not accept or agree to these Terms, you are not allowed to access or use the Platform, and must immediately discontinue any use thereof. If you are acting for or on behalf of an entity, you hereby represent and warrant that you are authorised to accept these Terms and enter into a binding agreement with us on such entity’s behalf, and you accept these Terms both on behalf of such entity and on your own behalf.
              <br></br>
              <br></br>
              As with any asset, the values of Digital Currencies may fluctuate significantly, and there is a substantial risk of economic losses when purchasing, selling, holding or investing in Digital Currencies and their derivatives.
              <br></br>
              <br></br>
              BY MAKING USE OF OUR SERVICES, YOU ACKNOWLEDGE AND AGREE THAT: (1) YOU ARE AWARE OF THE RISKS ASSOCIATED WITH TRANSACTIONS OF DIGITAL CURRENCIES AND THEIR DERIVATIVES; (2) YOU SHALL ASSUME ALL RISKS RELATED TO THE USE OF OUR SERVICES AND TRANSACTIONS OF DIGITAL CURRENCIES AND THEIR DERIVATIVES; AND (3) WE SHALL NOT BE LIABLE FOR ANY SUCH RISKS OR ADVERSE OUTCOMES.
              <br></br>
              <br></br>
              <b>•	TERMS MODIFICATION</b>
              <br></br>
              <br></br>
              We may amend these Terms from time to time. Every time you wish to use our Platform, please check these Terms to ensure you understand the terms that apply at that time.
              <br></br>
              <br></br>
              Although we make reasonable efforts to update the information on our Platform, we make no representations, warranties or guarantees, whether express or implied, that the content on our Platform is accurate, complete or up to date.
              <br></br>
              <br></br>
              <b>•	PLATFORM MODIFICATION</b>
              <br></br>
              <br></br>
              We may update and change our Platform from time to time to reflect changes to our products, our users' needs and our business priorities
              <br></br>
              <br></br>
              <b>•	SUSPENSION OR WITHDRAWAL OF THE PLATFORM</b>
              <br></br>
              <br></br>
              We do not guarantee that our Platform, or any content on it, will always be available or be uninterrupted. We may suspend or withdraw or restrict the availability of all or any part of our Platform for business and operational reasons. We will try to give you reasonable notice of any suspension or withdrawal.
              You are also responsible for ensuring that all persons who access our Platform through your internet connection are aware of these Terms of use and other applicable terms and conditions, and that they comply with them.
              <br></br>

              <br></br>
              <b>•	ASSIGNMENT</b>
              <br></br>
              <br></br>
              We may transfer our rights and obligations under these terms to another organisation. We will always tell you in writing if this happens, and we will ensure that the transfer will not affect your rights under these Terms.
              <br></br>

              <br></br>
              <b>•	SERVICES</b>
              <br></br>
              <br></br>
              The Platform facilitates token allocations into various Gaming and Memecoin projects. Projects may make their native tokens available to the Platform's users to be swapped for other crypto assets. Users may use the Platform to gain access to the tokens offered through the Platform.
              <br></br>
              <br></br>
              You agree to the rules of the Services provided and described on the Platform and herein. We retain all authority over the offering, maintenance, and closing of the Services.
              <br></br>
              <br></br>
              <b>•	USE OF THE PLATFORM</b>
              <br></br>
              <br></br>
              We grant the User a non-exclusive, personal, non-transferable right to use the Services available on the Platform, subject to the terms and conditions contained herein.
              <br></br>
              <br></br>
              The Services are not for use by (i) minors and individuals under the age of 18 years, (ii) individuals who can be considered minors or under the age of majority adulthood in their specific jurisdiction(s) (iii) individuals accessing or using the Platform from any jurisdiction in which it is illegal to do so.
              <br></br>
              <br></br>
              We do our best to verify the legality of the Services in every jurisdiction. However, it is entirely up to you to determine whether or not your use of the Services is lawful in your home jurisdiction.
              <br></br>
              <br></br>
              We are the owner or licensee of all intellectual property rights on the Platform and in the material published on it. Those works are protected by copyright laws and treaties worldwide. All such rights are reserved. Our status (and that of any identified contributors) as the authors of content on the platform must always be acknowledged (except where the content is user-generated). You must not use any part of the content on the Platform for commercial purposes without obtaining a license to do so from us or our licensors.
              <br></br>
              <br></br>
              You may not: (a) copy, create derivative works, distribute, publish, reverse engineer, decompile, disassemble, or modify the Platform or the Services; or (b) use the Services that in any way is prohibited by applicable laws or regulations (each of the above herein defined as an "Unauthorized Use").
              <br></br>
              <br></br>
              You hereby acknowledge that by using the Service, you obtain no rights in the Platform content and/or the Trademarks, or any part thereof. Under no circumstances may you use the materials published on the Platform and/or the Trademarks without our prior written consent. Additionally, you agree not to do anything that will harm or potentially harm our rights, including intellectual property rights.
              <br></br>

              <br></br>
              <b>•	REPRESENTATIONS AND WARRANTIES</b>
              <br></br>
              <br></br>
              By using the Services, you represent and warrant that:
              <br></br>
              <br></br>
              •	your use of the Service is at your sole option, discretion and risk;
              <br></br>
              <br></br>
              •	you are solely responsible for any applicable taxes which may be payable on cryptocurrency traded or transacted by you through your using the Services;
              <br></br>
              <br></br>
              •	the telecommunications networks, blockchain networks and Internet access services required for you to access and use the Services are entirely beyond our control and we shall have no liability whatsoever for any outages, slowness, capacity constraints or other deficiencies affecting the same; and
              <br></br>
              <br></br>
              •	you are (i) eighteen years of age or older; (ii) you are of the age of majority in your jurisdiction, (iii) you are accessing the Services from a jurisdiction in which it is legal to do so, (iv) you are not a Politically Exposed Person (PEP) nor are you on any U.S. or EU or any other Sanctions lists or terrorism finance watchlists, and (v) that you will inform us immediately if you enter onto one of these lists or change your residence to a prohibited jurisdiction.

              <br></br>
              <br></br>
              <b>•	PLATFORM AVAILABILITY</b>
              <br></br>
              <br></br>
              Prior to your use of the Services and on an ongoing basis you represent, warrant, covenant and agree that:
              <br></br>
              <br></br>
              Personal Use. The Service is intended solely for the users’ personal use. The user is only allowed to use the Service for personal use and may not create multiple accounts, including for the purpose of collusion and/or abuse of service.
              <br></br>
              <br></br>
              Exploits & Bugs. The Services are provided as is, and any exploitation of the Services or errors in program logic and/or code (bugs) constitutes a Prohibited Use and a material breach of these Terms. Any funds the user may misappropriate in this manner pursuant to this clause shall be considered void and the immediate property of RocketBlast, without limit.
              <br></br>
              <br></br>
              Jurisdictions. Persons located in or residents of the United States, North Korea, Iran, Venezuela or any other jurisdiction in which it is prohibited from using the Services (the ”Prohibited Jurisdictions”) are not permitted to make use of the Services. For the avoidance of doubt, the foregoing restrictions on Services from Prohibited Jurisdictions apply equally to residents and citizens of other nations while located in a Prohibited Jurisdiction. The Services are also not offered to individuals or entities on any Politically Exposed Persons (“PEP”) lists.
              <br></br>
              <br></br>
              Any attempt to circumvent the restrictions on usage by any PEPs or persons located in a Prohibited Jurisdiction is a breach of this Agreement. An attempt at circumvention includes, but is not limited to, manipulating the information used by us to identify your location and providing us with false or misleading information regarding your location or place of residence.
              <br></br>
              <br></br>
              Any and all monies (including cryptocurrencies) of a person located in a Prohibited Jurisdiction on the Services are VOID, and can be confiscated or may be returned to the person at our sole discretion.
              <br></br>
              <br></br>
              <b>•	CONSENT TO USE DATA</b>
              <br></br>
              <br></br>
              You agree that we may, in accordance with our Privacy Policy, collect and use your information and technical data and related information.
              <br></br>
              <br></br>
              We may use information and anonymized data concerning your use of the Services for analytical, trend identification, and statistical purposes to enhance the effectiveness and efficiency of the Services.
              <br></br>
              <br></br>
              By using the Services you explicitly authorize RocketBlast to disclose any information about you in our possession to law enforcement or other government officials if we believe it is necessary or appropriate in connection with the investigation or resolution of potential crimes. We may be compelled to disclose such information to comply with any investigation, judicial order, law, regulation, or valid governmental request.
              <br></br>
              <br></br>
              You acknowledge and agree that in the event of a security breach on the Platform, we may be obligated to disclose information to relevant authorities as required by law.
              <br></br>
              <br></br>
              <b>•	KNOW YOUR CUSTOMER (“KYC”) AND ANTI-MONEY LAUNDERING (“AML”)</b>
              <br></br>
              <br></br>
              As a software development company, we operate a permissionless and fully decentralized platform for token sales and swaps. By default, we do not enforce KYC. However, we do offer tools for fundraising entities to implement KYC for their users, should they choose to do so. The decision to use KYC/AML tools is entirely at the discretion of the fundraising entities utilizing our Services.
              While we cannot guarantee the merit, legality, or legal classification of any token in terms of whether it meets the criteria of being considered a security or financial instrument under relevant securities laws, we acknowledge the necessity for certain token projects to request KYC/AML measures from their token sale participants.
              <br></br>
              <br></br>
              Therefore, and at the sole behest of fundraising entities and/or competent regulatory authorities, we reserve the right:
              <br></br><br></br>
              •	at any time, to ask for any KYC documentation we deem necessary to determine the identity and location of a user, and reserve the right to restrict Services and payment until identity is sufficiently determined;
              <br></br><br></br>
              •	to share submitted KYC information and documentation to 3rd parties to verify the authenticity of submitted information, and the end user (you) agree to this by using the Services;
              <br></br><br></br>
              •	to confiscate any and all funds that are found to be in violation of relevant and applicable AML and counter-terrorism financing laws and regulations, and to cooperate with the competent authorities when and if necessary.
              <br></br>
              <br></br>
              We expressly prohibit and reject the use of the Services for any form of illicit activity, including money laundering, terrorist financing, or trade sanctions violations, which is consistent with various jurisdictions’ laws and regulations.
              <br></br>

              <br></br>
              <b>•	THIRD-PARTY SERVICES</b>
              <br></br>
              <br></br>
              The services provided may include offerings, content, and information owned, made available, or licensed by a third party ("Third Party Services"), or may contain links to Third Party Services. It is understood that third-party services are the responsibility of the third party that has created or provided them, and users acknowledge that utilizing such third-party services is at their own risk.
              <br></br>
              <br></br>
              We do not make any representations and disclaim all warranties and liabilities arising from or relating to such Third Party Services, including their accuracy or completeness.
              <br></br>
              <br></br>
              All intellectual property rights in and to Third Party Services are the property of the respective third parties.
              <br></br>

              <br></br>
              <b>•	NO WARRANTY</b>
              <br></br>
              <br></br>
              The Platform and its components are provided "as is" and "as available." Your use of the Platform is subject to your own risk. We do not provide any warranties, whether express or implied, including warranties of title, non-infringement, integration, merchantability, and fitness for a particular purpose. We cannot guarantee that the Platform will function as expected, be secure, or meet your expectations. We cannot ensure the accuracy, reliability, or completeness of any information provided through the Platform. Additionally, we do not guarantee the functionality or value of any tokens available on the Platform. We cannot guarantee that the Platform will be free of viruses, errors, or other harmful components.
              <br></br>

              <br></br>
              <b>•	BREACH</b>
              <br></br>
              <br></br>
              Without prejudice to any other rights, if a User breaches any provision contained herein in whole or in part, we reserve the right to take such action as we see fit, including terminating this Agreement or any other agreement in place with the User and/or taking legal action against such User.
              <br></br>
              <br></br>
              You agree to fully indemnify, defend and hold harmless RocketBlast and its shareholders, directors, agents and employees from and against all claims, demands, liabilities, damages, losses, costs and expenses, including legal fees and any other charges whatsoever, howsoever caused, that may arise as a result of (i) your breach of this Agreement, in whole or in part; (ii) violation by you of any law or any third party rights; and (iii) use by you of the Services.
              <br></br>

              <br></br>
              <b>•	LIMITATIONS AND LIABILITY</b>
              <br></br>
              <br></br>
              Under no circumstances, including negligence, shall RocketBlast be liable for any special, incidental, direct, indirect or consequential damages whatsoever (including, without limitation, damages for loss of business profits, business interruption, loss of business information, or any other pecuniary loss) arising out of the use (or misuse) of the Services even if we had prior knowledge of the possibility of such damages.
              <br></br>
              <br></br>
              Nothing in this Agreement shall exclude or limit our liability for death or personal injury resulting from its negligence.
              <br></br>

              <br></br>
              <b>•	GOVERNING LAW AND JURISDICTION</b>
              <br></br>
              <br></br>
              The Agreement and any matters relating hereto shall be governed by and construed in accordance with the laws of Panama. You irrevocably agree that subject as provided below, the courts of Panama shall have exclusive jurisdiction in relation to any claim, dispute or difference concerning the Agreement and any matter arising therefrom and irrevocably waive any right that it may have to object to an action being brought in those courts, or to claim that the action has been brought in an inconvenient forum, or that those courts do not have jurisdiction. Nothing in this clause shall limit our right to take proceedings against you in any other court of competent jurisdiction, nor shall the taking of proceedings in any one or more jurisdictions preclude the taking of proceedings in any other jurisdictions, whether concurrently or not, to the extent permitted by the law of such other jurisdiction.
              <br></br>

              <br></br>
              <b>•	COMPLAINTS</b>
              <br></br>
              <br></br>
              If a User wishes to make a complaint, please contact our customer service team at team@boomdao.xyz . Should any dispute not be resolved to your satisfaction, you may pursue remedies in the governing law jurisdiction set forth below.
              <br></br>
              <br></br>
              <b>•	SEVERABILITY</b>
              <br></br>
              <br></br>
              If a provision of this Agreement is or becomes illegal, invalid or unenforceable in any jurisdiction, that shall not affect the validity or enforceability in that jurisdiction of any other provision hereof or the validity or enforceability in other jurisdictions of that or any other provision hereof.
              <br></br>

              <br></br>
              <b>•	MISCELLANEOUS</b>
              <br></br>
              <br></br>
              No waiver by us of any breach of any provision of this Agreement (including the failure to require strict and literal performance of or compliance with any provision of this Agreement) shall in any way be construed as a waiver of any subsequent breach of such provision or of any breach of any other provision of this Agreement.
              <br></br>
              <br></br>
              Nothing in this Agreement shall create or confer any rights or other benefits in favour of any third parties not party to this Agreement.
              <br></br>
              <br></br>
              Nothing in this Agreement shall create or be deemed to create a partnership, agency, trust arrangement, fiduciary relationship or joint venture between you and us.
              <br></br>
              <br></br>
              We may assign, transfer, charge, sub-license, or deal in any other manner with this Agreement, or sub-contract any of our rights and obligations under this Agreement, to any other party.
              <br></br>
              <br></br>
              These Terms constitute the entire understanding and agreement between you and us regarding the Services and supersede any prior agreement, understanding, or arrangement between you and us.
              <br></br>
              <br></br>
            </div>
            <Button onClick={() => toast.remove()} className="ml-auto">Close</Button>
          </div>
        </div>
      </div>
    ));
  };

  const handlePPClick = () => {
    setIsOpenNavSidebar(false);
    toast.custom(() => (
      <div className="w-full h-screen bg-black/50 text-center p-0 m-0">
        <div className="w-3/4 rounded-3xl mb-7 p-0.5 gradient-bg mt-32 inline-block">
          <div className="h-full w-full dark:bg-white bg-dark rounded-3xl p-4 dark:text-black text-white text-center">
            <p className="text-2xl font-bold mt-4">Privacy Policy</p>
            <p className="ppc5 c3"><span className="ppc1"></span></p>
            <p className="ppc5 c3"><span className="ppc1"></span></p>
            <div className="overflow-y-auto h-80 px-20 text-left">
              <p className="ppc3"><span className="ppc7">Effective Date:</span><span className="ppc1">&nbsp;October 22, 2024<br></br></span></p>
              <Space size="small" />
              <b>INTRODUCTION</b>
              <br></br>
              <br></br>
              This Privacy Policy ("Privacy Policy"), together with our Terms of Use ("Terms of Use") sets out the basis on which we manage our user’s (“user”, “you” or “your”) personal information, which we collect as a result of your use of BOOM Launchpad including any of its subdomains and any functionality and services provided by us (“Platform”) in provision of Services (“Services”).
              <br></br><br></br>
              We are committed to ensuring that your personal information is protected and is used, stored and disclosed in accordance with this Privacy Policy.
              <br></br><br></br>
              Please read this Privacy Policy carefully to understand what information we collect, how that information is used, and how we can share it.
              <br></br><br></br>
              By accessing or using the Platform, connecting your Digital Wallet with the Platform, or by indicating your acceptance through the "I accept" button or respective check box in connection with or related to this Privacy Policy, you are acknowledging that you have read, accepted without modifications, and agreed to be bound by this Privacy Policy and all terms incorporated herein by reference.
              <br></br><br></br>
              If you do not agree, either partially or wholly, to this Privacy Policy, you should not access or use the Platform or use the Services, functions, or features offered from time to time, and you must immediately discontinue accessing, connecting, using, or engaging in our Services and the Platform.
              <br></br><br></br>
              We will not use your Personal Information for any other purpose that has not been covered in this Privacy Policy or the Terms of Use without providing you prior notification or obtaining your consent.
              <br></br><br></br>
              You agree and acknowledge that we cannot guarantee that any losses, misuses, unauthorized accession, or alteration of your Personal Information will not occur. You hereby agree that you play a vital role in protecting your Personal Information, including your credentials.
              <br></br><br></br>
              This Privacy Policy does not apply to third-party websites linked to the Platform and over which we have no control.

              <br></br><br></br>

              <b>•	MODIFICATION</b>
              <br></br><br></br>
              We may review the Privacy Policy periodically and reserve the right to change it at any time at our discretion by posting such changes on the Platform. Changes will be effective immediately when posted. Your continued use of the website following the posting will constitute your acceptance of those changes.
              <br></br><br></br>
              <b>•	PERSONAL INFORMATION</b>
              <br></br><br></br>
              “Personal Information” means information that we directly associate with a specific person or entity, which may include, without limitations, name, addresses, telephone numbers, email address, payment information, unique device ID, device location, IP address, usage date, and other such related information.
              <br></br><br></br>
              <b>•	COLLECTION PURPOSES</b>
              <br></br><br></br>
              We may use the Personal Information collected for a variety of business purposes, including the following:
              <br></br><br></br>
              •	For maintaining your account;
              <br></br><br></br>
              •	For providing customer services to you;
              <br></br><br></br>
              •	For ensuring that our legal and statutory obligations are complied with;
              <br></br><br></br>
              •	For identifying and suggesting products or services that might interest you;
              <br></br><br></br>
              •	For verifying your identity and maintaining a record of your transactions and interactions with us;
              <br></br><br></br>
              •	For processing any transaction as applicable;
              <br></br><br></br>
              •	For making internal business decisions about current and future service offerings;
              <br></br><br></br>
              •	For creating, modifying, improving, enhancing, removing or fixing our services and their performance;
              <br></br><br></br>
              •	For providing you customized user experiences, including personalized services offerings;
              <br></br><br></br>
              •	For protecting our rights, interests, safety and property and that of our customers, service providers and other third parties and affiliates;
              <br></br><br></br>
              •	We may use Personal Information for investigations or for prevention of fraud, for consumer protection or network abuse and to protect our users;
              <br></br><br></br>
              •	We may disclose and use personally identifiable information in the course of resolving disputes, problems troubleshoot, enforcement of the Terms of Use or other legal rights, or to alert you to changes in our policies or Terms of Use that may affect your use of the Platform.
              <br></br><br></br>
              <b>•	HOW WE COLLECT YOUR PERSONAL INFORMATION</b>
              <br></br><br></br>
              We may collect information about you under the following situations:
              <br></br><br></br>
              •	Information you provide. We collect information you provide us when you register for or use the Platform, or otherwise communicate with us. Without limitations, provision of information by you may include the following: information provided when you contact us or register to participate in our affiliated products, KYC information, provide us with your personal contact information, billing information and any information shared with payment processors, all as may be necessary for the provision of the Services or the interaction executed by you.
              <br></br><br></br>
              •	Upon the establishment or modification of an account, we may collect user identification information, passwords, security question responses or other elements related to account security, or any other means of identification, which you will use for future sign-on.
              <br></br><br></br>
              •	Upon interaction with our Customer Service representatives or anyone acting on our behalf, or once you enter information on the Platform, submit survey responses, we may also collect Personal Information and other data. We may monitor and record phone calls, e-mails, live chats, or other communications between you and our Customer Service representatives or other employees or representatives.

              <br></br><br></br>
              <b>•	THE USE OF COOKIES</b>
              <br></br><br></br>
              “Cookies” refers to a small text file that a website can place on your hard drive to collect information about your activities on the website. The cookie transmits information back to the website system, which is generally the only computer that can read it. We may use cookies to enhance your experience and avoid multiple logins or password authentication requests.
              <br></br><br></br>
              In addition, your use of the Platform may direct you to certain advertisers or third-party website providers, which may also use cookies or similar web tags (small data text files placed on your computer or device) or similar technologies to identify your computer or device and record your preferences and other data for the purpose of personalizing your visits, see which areas and features are popular, and improve your experience and use of the services and websites provided.
              <br></br><br></br>
              Depending on the device used, you may be able to set your browser to reject or delete cookies, but that may result in the loss of some Platform functionality.
              <br></br><br></br>
              <b>•	USE FOR MARKETING AND ADVERTISING</b>
              We may use your Personal Information to notify you about new products, services, or promotional activities that may be of interest or benefit to you. This communication may be conveyed via email, SMS, telephone, or mail. Should you wish to discontinue receiving marketing or promotional materials from us, or if you have specific preferences regarding the mode of communication, please feel free to contact us at any time via email at team@boomdao.xyz  with your request, and we will promptly address your preferences.
              Periodically, we may reach out to you concerning the management and administration of your account. Such communications may be conducted through any of the contact methods provided during user registration. It is important to note that these communications remain independent of your opt-in or opt-out status for direct marketing communications.
              <br></br><br></br>
              <b>•	HOW WE STORE AND PROTECT PERSONAL INFORMATION</b>
              We may use a variety of physical, electronic, and procedural safeguards to protect Personal Information from unauthorized access, use, or disclosure while it is under our control. Unfortunately, no data transmission over the internet can be guaranteed to be completely secure. As a result, although we utilize security measures, we may not guarantee you against the loss, misuse, or alteration of Personal Information under our control, and you provide Personal Information to us at your own risk. You should always take care with how you handle and disclose your Personal Information and should avoid sending Personal Information through insecure email, social networks or other internet channels.
              Retention and Disposal. We retain information for as long as we have a business or tax need or as required under the applicable laws, regulations and/or government orders from time to time. Following termination of the Account, we shall endeavor to erase and discard of your data subject to the limitations and requirements under the applicable laws and regulations.
              <br></br><br></br>
              <b>•	WHEN WE SHARE INFORMATION COLLECTED ABOUT YOU</b>
              <br></br><br></br>
              Except as detailed herein in this Privacy Policy, we do not sell, license or otherwise provide your Personal Information to unaffiliated third parties without your consent.

              <br></br><br></br>We may only share and disclose your information in the following situations:
              <br></br><br></br>
              •	Compliance with Laws. We may disclose your information where we are legally required to do so in order to comply with applicable law, governmental requests, a judicial proceeding, court order, or legal processes, such as in response to a court order or a subpoena (including in response to public authorities to meet national security or law enforcement requirements).

              <br></br><br></br>•	Vital Interests and Legal Rights. We may disclose your information where we believe it is necessary to investigate, prevent, or take action regarding potential violations of our policies, suspected fraud, situations involving potential threats to the safety of any person and illegal activities, or as evidence in litigation in which we are involved.
              <br></br><br></br>•	Third-Party Service Providers. We may share your data with our third-party partners and service providers upon your consent obtained in writing, online, through "click-through" agreements and downloads, upon your acceptance of the terms of disclosures for certain services, or by other means when you interact with our third-party service providers.
              <br></br><br></br>
              <b>•	TRANSFER TO OTHER COUNTRIES</b>
              <br></br><br></br>
              To provide you with services, we may transfer your information to countries outside your country where we have infrastructure facilities. By using the Platform, you consent to the transfer of your information outside of your country.
              <br></br><br></br>
              <b>•	THIRD-PARTY COLLECTION OF PERSONAL INFORMATION</b>
              <br></br><br></br>
              This Privacy Policy only addresses the use and disclosure of the Personal Information we collect from you. To the extent that you disclose your information to other parties through the use of our Services such as by clicking on a link to any other websites of our partner networks, different rules regarding Privacy Policies may apply to their use or disclosure of the Personal Information you disclose to them.
              <br></br><br></br>
              You hereby acknowledge that we will not be responsible for the products, services, or descriptions of products or services that you receive from the third-party websites or to the content or privacy practices of the third-party websites. You hereby agree that we are not responsible for, or able to control, the privacy, security, or other practices of any third parties. This Privacy Policy will not be applied to any such third-party products and services that you access through our Platform. You hereby agree that websites, applications and services of third parties (including affiliate entities, associated companies, sponsors, advertisers or other persons) will be governed by the privacy settings, policies, and/or procedures of the third party, which may differ from this Privacy Policy. It is your responsibility to review the privacy statements, policies, terms, and conditions of any person or company to whom you choose to link or with whom you choose to contract. We are not responsible for the privacy statements, policies, terms, conditions, or other content of any website not owned or managed by us.
              <br></br><br></br>
              <b>•	USERS’ RIGHTS</b>
              <br></br><br></br>
              You have the right to access your Personal Information and to require the correction, updating and blocking of inaccurate and/or incorrect data by sending an email sending an email to us at team@boomdao.xyz .
              <br></br><br></br>
              Upon your written request, we will inform you of the Personal Information relating to you that we hold and the use and general disclosure of your Personal Information. We will also give you a copy of the Personal Information that we have retained.
              <br></br><br></br>
              You may also request the deletion or destruction of both your account and Personal Information by sending an email to us at team@boomdao.xyz . We will action your request immediately, except, where this is not consistent with our legal and regulatory obligations.
              <br></br><br></br>
              You may also ask us to transfer your Personal Information to another controller of your choice.
              <br></br><br></br>
              To ensure the confidentiality, integrity and availability of your information, we may request you to confirm your identity by providing identification documentation and/or other methods prior to assisting you in exercising any of your rights.
              <br></br><br></br>
              If you refuse to prove your identity, we may decline to take actions in respect of your data, save restricting processing, until we can ensure that such actions are the true wish of the data subject.
              <br></br><br></br>
              We may use automated processing and profiling to reduce the risks of fraud, money laundering and abuse of our services.
              <br></br><br></br>
              <b>•	CONTACT</b>
              <br></br><br></br>
              If you have any questions about this Privacy Policy, including any requests to exercise your legal rights, please contact us at team@boomdao.xyz .
              <br></br><br></br>
              <Space size="small" />
            </div>
            <Button onClick={() => toast.remove()} className="ml-auto">Close</Button>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <Disclosure as="nav">
      {({ open, close }) => (
        <div
          className={cx(
            "fixed top-0 z-50 w-full",
            openOrNotTop(open) &&
            "bg-white bg-opacity-95 shadow-sm dark:bg-dark dark:bg-opacity-95",
          )}
        >
          <div className="mx-auto w-full max-w-screen-xl px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="relative mb-2 flex-shrink-0">
                <img
                  src={`/logo-${theme}.svg`}
                  width={148}
                  alt="logo"
                  className="hidden md:flex"
                />
                <img
                  src={`/logo.svg`}
                  width={42}
                  alt="logo"
                  className="md:hidden"
                />
              </div>
              <div className="hidden sm:ml-6 md:block">
                <div className="flex items-center gap-6">
                  <div className="hidden space-x-4 text-base uppercase md:flex">
                    {(session) ? (
                      paths.map(({ name, path }) => (
                        <NavLink
                          key={name}
                          className={({ isActive }) =>
                            isActive ? "gradient-text" : ""
                          }
                          to={path}
                          onClick={() => { setIsDropdownOpen(false); setSelectedOption("DEV TOOLS"); }}
                        >
                          {name}
                        </NavLink>
                      ))
                    ) : (
                      paths.map(({ name, path }) => (
                        <NavLink
                          key={name}
                          className={({ isActive }) =>
                            isActive ? "gradient-text" : ""
                          }
                          to={path}
                          onClick={() => { setIsDropdownOpen(false); setSelectedOption("DEV TOOLS"); setIsOpenNavSidebar(true); }}
                        >
                          {name}
                        </NavLink>
                      ))
                    )
                    }
                  </div>
                  <div
                    className="cursor-pointer relative"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    {selectedOption || 'DEV TOOLS'}

                    {isDropdownOpen && (<dialog open className="whitespace-nowrap mt-5 dark:bg-white bg-black text-white dark:text-black" onMouseLeave={() => setIsDropdownOpen(false)}>
                      <div className="grid px-4 py-4">
                        {(session) ? (dev_tools.map(({ name, path }) => (
                          <NavLink
                            key={name}
                            className="hover:gradient-text my-2"
                            to={path}
                            onClick={() => handleOptionClickLoggedIn}
                          >
                            {name}
                          </NavLink>
                        ))) :
                          (dev_tools.map(({ name, path }) => (
                            <NavLink
                              key={name}
                              to={path}
                              onClick={() => setIsOpenNavSidebar(true)}
                            >
                              {name}
                            </NavLink>
                          )))}
                      </div>
                    </dialog>)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="max-w-[240px] rounded-primary dark:border-gray-700 border-2 border-gray-300">
                    {(session == null) ? (
                      <Button
                        rightArrow
                        onClick={() => setIsOpenNavSidebar(true)}
                      >
                        {t("navigation.login")}
                      </Button>
                    ) : isLoading ? (
                      <Loader className="h-5 w-5"></Loader>
                    ) : (
                      <div
                        onClick={() => setIsOpenNavSidebar(true)}
                        className="cursor-pointer text-xs py-1 px-2"
                      >
                        <div className="flex">
                          <img src={userProfile?.image} className="h-10 w-10 object-cover rounded-3xl overflow-hidden" />
                          <div className="pl-1 pt-1">
                            <p className="gradient-text font-semibold">{userProfile?.username}</p>
                            <div className="flex pt-1">
                              <img src="/xpicon.png" className="w-4" />
                              <p className="text-black dark:text-white">{userProfile?.xp}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                    }
                  </div>
                </div>

                <ThemeSwitcher className="text-black dark:text-white" />

                <SideBar open={isOpenNavSidebar} setOpen={setIsOpenNavSidebar}>
                  <div className="w-full h-screen p-6 text-center relative content-center">
                    {session ? (
                      <div>
                        <p className="font-semibold dark:text-white">Principal:</p>
                        <div>{session.address}</div>
                        <div className="space-y-4 mt-24 justify-center inline-block">
                          <Button size="big" onClick={() => { navigate((navPaths.profile_picture)); setIsOpenNavSidebar(false); }}>
                            {t("navigation.profile")}
                          </Button>
                          <Button size="big" onClick={() => { navigate((navPaths.wallet_tokens)); setIsOpenNavSidebar(false); }}>
                            {t("navigation.wallet")}
                          </Button>
                          <Button size="big" onClick={() => { logout(); navigate((navPaths.home)); }}>
                            {t("navigation.logout")}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* <Button onClick={login} className="justify-center inline-block">{t("navigation.login")}</Button> */}
                        <ConnectWallet 
                          connectButtonComponent={IdentityKitButton}
                        />
                        <div className="space-y-1">
                          <p>Login to the BOOM Gaming Guild to Play, Compete and Earn!</p>
                        </div>
                      </div>
                    )}
                    <div className="w-full flex justify-between">
                      <a className="text-sm cursor-pointer absolute bottom-0 pl-4" onClick={() => handleTosClick()}>
                        {t("footer.tos")}
                      </a>
                      <a className="text-sm cursor-pointer absolute bottom-0 right-0 pr-10" onClick={() => handlePPClick()}>
                        {t("footer.privacy-policy")}
                      </a>
                    </div>
                  </div>
                </SideBar>

                {session && (
                  <div className="-mr-2 flex gap-4 md:hidden">
                    <Disclosure.Button
                      className={cx(
                        "inline-flex items-center justify-center rounded-md p-2 text-black focus:outline-none focus:ring-0",
                        "text-black dark:text-white",
                      )}
                    >
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XMarkIcon
                          className="block h-6 w-6"
                          aria-hidden="true"
                        />
                      ) : (
                        <Bars3Icon
                          className="block h-6 w-6"
                          aria-hidden="true"
                        />
                      )}
                    </Disclosure.Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Disclosure.Panel className="w-full max-w-screen-xl px-8 py-2 md:hidden">
            <div className="flex flex-col space-y-2 pt-2 pb-3 text-lg">
              {session &&
                paths.map(({ name, path }) => (
                  <Disclosure.Button key={name} as={"div"}>
                    <NavLink
                      key={name}
                      className={({ isActive }) =>
                        isActive
                          ? "gradient-text"
                          : "text-black dark:text-white"
                      }
                      to={path}
                      onClick={() => close()}
                    >
                      {name}
                    </NavLink>
                  </Disclosure.Button>
                ))}
            </div>
          </Disclosure.Panel>
        </div>
      )}
    </Disclosure>
  );
};

export default TopBar;
