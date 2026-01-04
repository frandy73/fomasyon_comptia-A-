import { ExamCore, Flashcard } from './types';

export const FLASHCARDS_DATA: Flashcard[] = [
  // PORTS (Core 1)
  { id: 'p1', category: 'Ports', front: 'FTP', back: 'Port 20, 21 (Transfert de fichiers)' },
  { id: 'p2', category: 'Ports', front: 'SSH', back: 'Port 22 (Connexion sécurisée)' },
  { id: 'p3', category: 'Ports', front: 'Telnet', back: 'Port 23 (Non sécurisé)' },
  { id: 'p4', category: 'Ports', front: 'SMTP', back: 'Port 25 (Envoi email)' },
  { id: 'p5', category: 'Ports', front: 'DNS', back: 'Port 53 (Nom de domaine -> IP)' },
  { id: 'p6', category: 'Ports', front: 'HTTP', back: 'Port 80 (Web non sécurisé)' },
  { id: 'p7', category: 'Ports', front: 'POP3', back: 'Port 110 (Réception email)' },
  { id: 'p8', category: 'Ports', front: 'IMAP', back: 'Port 143 (Réception email avec sync)' },
  { id: 'p9', category: 'Ports', front: 'HTTPS', back: 'Port 443 (Web sécurisé)' },
  { id: 'p10', category: 'Ports', front: 'RDP', back: 'Port 3389 (Bureau à distance Microsoft)' },
  { id: 'p11', category: 'Ports', front: 'SMB/CIFS', back: 'Port 445 (Partage fichiers Windows)' },
  
  // HARDWARE (Core 1)
  { id: 'h1', category: 'Hardware', front: 'SODIMM', back: 'RAM pour Laptop (Petit format)' },
  { id: 'h2', category: 'Hardware', front: 'ZIF Connector', back: 'Connecteur fragile pour nappes plates (Laptops)' },
  { id: 'h3', category: 'Hardware', front: 'RAID 0', back: 'Striping (Vitesse, pas de redondance)' },
  { id: 'h4', category: 'Hardware', front: 'RAID 1', back: 'Mirroring (Copie exacte, Redondance)' },
  { id: 'h5', category: 'Hardware', front: 'RAID 5', back: 'Striping avec Parité (Vitesse + Redondance, min 3 disques)' },

  // COMMANDES (Core 2)
  { id: 'c1', category: 'Commandes', front: 'ipconfig', back: 'Affiche IP, Masque, Gateway (Windows)' },
  { id: 'c2', category: 'Commandes', front: 'ping', back: 'Teste la connectivité vers une adresse' },
  { id: 'c3', category: 'Commandes', front: 'tracert', back: 'Affiche le chemin (routeurs) vers une destination' },
  { id: 'c4', category: 'Commandes', front: 'netstat', back: 'Affiche les connexions réseaux actives' },
  { id: 'c5', category: 'Commandes', front: 'nslookup', back: 'Interroge le serveur DNS' },
  { id: 'c6', category: 'Commandes', front: 'chkdsk', back: 'Vérifie et répare les erreurs disque' },
  { id: 'c7', category: 'Commandes', front: 'gpupdate /force', back: 'Force la mise à jour des stratégies de groupe' },
  { id: 'c8', category: 'Commandes', front: 'sfc /scannow', back: 'Vérifie l\'intégrité des fichiers système' },
];

export const EXAMS: ExamCore[] = [
  {
    id: 'core1',
    code: '220-1101',
    title: 'CompTIA A+ Core 1 (Semèn 1-6)',
    description: 'Mobile Devices, Rezo, Hardware, Virtualization & Cloud Computing.',
    domains: [
      {
        id: 'w1',
        title: 'Semèn 1: Entwodiksyon & Mobile',
        topics: [
          { 
            id: 'w1-d1', type: 'lesson', title: 'Jou 1: Dekouvri IT & CompTIA A+', 
            description: 'Baz enformatik, wòl teknisyen ak prezantasyon kou a.', 
            objectives: ['Konprann kisa enformatik ye (Traitement, Stockage)', 'Idantifye wòl yon teknisyen (Sipò, Reparasyon)', 'Konprann estrikti CompTIA A+ (Core 1 vs Core 2)'],
            contentPrompt: `Ekri yon kou entwodiksyon an Kreyòl sou baz enformatik yo.
            1. Definisyon Enformatik: Teknik pou trete, stoke, transmèt enfòmasyon ak otomatize travay.
            2. Kisa yon Teknisyen fè? (Enstale pyès, Repare materyèl, Enstale lojisèl, Sipò itilizatè).
            3. Prezantasyon CompTIA A+: Core 1 (Materyèl/Rezo/Mobile) ak Core 2 (OS/Sekirite/Depanaj).
            4. Pou kiyès fòmasyon sa ye? (Debutan, Etidyan, Autodidactes).
            Itilize yon langaj senp ak pwofesyonèl.`,
            labPrompt: `TP Obsèvasyon: Gade toutotou w nan anviwònman w.
            1. Idantifye 1 òdinatè oswa telefòn.
            2. Idantifye 1 periferik (egzanp: sourit, klavye, enprimant).
            3. Klasifye yo: Di pou chak bagay èske se Materyèl (Hardware) oswa Lojisèl (Software).
            Esplike repons ou an Kreyòl.`
          },
          { 
            id: 'w1-d2', type: 'lesson', title: 'Jou 2: Materyèl Laptop', 
            description: 'Enstalasyon ak Ranplasman pyès.', 
            objectives: ['Idantifye RAM, SSD, HDD, Smart Card', 'Ranplase Battery ak Ekran (Screen)', 'Jere antèn Wi-Fi yo'],
            contentPrompt: 'Ekri yon kou an Kreyòl Ayisyen sou pyès anndan Laptop yo: kijan pou ranplase Keyboard, Hard Drive, SSD (M.2 vs 2.5), RAM (SODIMM), kat Wi-Fi ak Battery. Esplike prekosyon yo (ZIF connectors).',
            labPrompt: 'Misyon: Yon moun vide kafe sou keyboard laptop li. Esplike etap pa etap an Kreyòl kijan pou demonte l, netwaye l oswa ranplase l, epi fè atansyon ak ti câbles (ribbon cables/ZIF) yo.'
          },
          { 
            id: 'w1-d3', type: 'lesson', title: 'Jou 3: Ekran & Akseswa', 
            description: 'Teknoloji Ekran Mobile.', 
            objectives: ['Fè diferans ant OLED, LCD (IPS/TN)', 'Konprann wòl Inverter ak Digitizer', 'Itilize bouton Fonksyon yo (Fn Keys)'],
            contentPrompt: 'Ekri yon kou an Kreyòl sou teknoloji ekran laptop yo: diferans OLED vs LCD, wòl Digitizer (pou touch), Inverter (pou limyè ekran CCFL) ak kijan pou rezoud pwoblèm ekran.',
            labPrompt: 'Misyon Depanaj: Ekran yon laptop tou nwa, men si w klere l ak yon flash, ou wè imaj la toubiyon. Fè dyagnostik la (Inverter vs Backlight) epi bay solisyon an an Kreyòl.'
          },
          { 
            id: 'w1-d4', type: 'lesson', title: 'Jou 4: Koneksyon & Sync', 
            description: 'Bluetooth, GPS, Cloud & Email.', 
            objectives: ['Konekte Bluetooth & NFC', 'Konfigire Imèl (POP3/IMAP)', 'Senkronize done (Cloud vs Local)'],
            contentPrompt: 'Kou ibrid an Kreyòl: 1. Koneksyon san fil (Bluetooth pairing, GPS, NFC). 2. Senkronizasyon done (Android/iOS) ak Konfigirasyon Imèl pwofesyonèl (Ports SMTP/IMAP).',
            labPrompt: 'Misyon Konbine: 1. Konekte yon kas Bluetooth ak yon telefòn. 2. Konfigire yon kont imèl pro sou menm telefòn nan. Gide nou etap pa etap an Kreyòl.'
          },
          { 
            id: 'w1-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', 
            description: 'Validasyon konesans Mobile & Intro.', 
            objectives: ['Revize wòl teknisyen an', 'Metrize pyès laptop ak pò'],
            contentPrompt: 'Fè yon rezime konplè an Kreyòl sou: Baz Enformatik, Wòl Teknisyen, Materyèl Laptop (RAM/SSD), ak Koneksyon san fil.',
            labPrompt: 'Simulation PBQ: Yon kliyan pote yon laptop ki pa limen ekran an, epi li vle ou sove done l yo sou Cloud la. Ki etap ou ap swiv (Hardware + Software)?'
          }
        ]
      },
      {
        id: 'w2',
        title: 'Semèn 2: Baz Rezo (Networking)',
        topics: [
          { 
            id: 'w2-d1', type: 'lesson', title: 'Jou 1: Ports ak Pwotokòl', 
            description: 'TCP/UDP ak nimewo pò yo.', 
            objectives: ['Aprann pa kè pò 20-443 yo', 'Diferans TCP (Serye) ak UDP (Rapid)', 'Konprann wòl chak pwotokòl'],
            contentPrompt: 'Kou detaye an Kreyòl sou pò ak pwotokòl rezo: FTP(21), SSH(22), Telnet(23), SMTP(25), DNS(53), HTTP(80), HTTPS(443), RDP(3389). Esplike wòl yo tankou pòt kay. Fè yon tablo rezime.',
            labPrompt: 'Misyon Firewall: W ap konfigire yon Firewall pou yon biwo. Liste an Kreyòl ki pò (TCP/UDP) ou dwe OUVRI pou pèmèt: Navige sou Web la an sekirite, Voye Imèl, ak Koneksyon a distans (RDP).'
          },
          { 
            id: 'w2-d2', type: 'lesson', title: 'Jou 2: Materyèl Rezo', 
            description: 'Routeurs, Switchs, AP.', 
            objectives: ['Konfigire Routeur/Switch', 'Konprann Patch Panel ak PoE', 'Diferans Hub, Switch ak Routeur'],
            contentPrompt: 'Esplike an Kreyòl materyèl rezo yo: Routeurs, Switchs (Managed vs Unmanaged), Access Points, Patch Panels, PoE (Kouran nan kab rezo), ak EoP.',
            labPrompt: 'Misyon Kablasj: Ou dwe enstale yon telefòn IP ki bezwen kouran nan kab Ethernet a (PoE). Esplike an Kreyòl ki materyèl ou bezwen (Switch PoE oswa Injector) ak kijan pou branche l.'
          },
          { 
            id: 'w2-d3', type: 'lesson', title: 'Jou 3: Wi-Fi & Estanda', 
            description: '802.11a/b/g/n/ac/ax.', 
            objectives: ['Konpare vitès ak frekans (2.4 vs 5GHz)', 'Konprann chanèl Wi-Fi yo', 'Konfigire sekirite WPA'],
            contentPrompt: 'Detaye an Kreyòl nòm Wi-Fi yo 802.11 (a,b,g,n,ac,ax), frekans yo, distans yo, chanèl yo, ak kalite modpas (WEP, WPA, WPA2, WPA3).',
            labPrompt: 'Misyon Optimizasyon Wi-Fi: Nan yon bilding ki plen moun, Wi-Fi 2.4GHz la lan anpil. Analize pwoblèm nan an Kreyòl (entèferans chanèl 1, 6, 11) epi pwopoze pase sou 5GHz. Ki avantaj ak dezavantaj?'
          },
          { 
            id: 'w2-d4', type: 'lesson', title: 'Jou 4: Sèvis Rezo', 
            description: 'DHCP, DNS, SMB.', 
            objectives: ['Esplike pwosesis DORA (DHCP)', 'Konprann kijan non sit web mache (DNS)', 'Konfigire pataj fichye (SMB/CIFS)'],
            contentPrompt: 'Esplike an Kreyòl kijan sèvè yo mache: DHCP (bay IP otomatik), DNS (tradwi non an IP), Sèvè pou enprime ak Proxy.',
            labPrompt: 'Misyon IP: Yon PC pa gen aksè rezo. Lè w tape `ipconfig`, ou wè "169.254.x.x". Fè dyagnostik la an Kreyòl (APIPA/DHCP Failure) epi bay kòmand pou repare l (release/renew).'
          },
          { 
            id: 'w2-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', 
            description: 'Validasyon konesans Rezo.', 
            objectives: ['Valide pò yo pa kè', 'Metrize estanda Wi-Fi yo'],
            contentPrompt: 'Gwo rezime an Kreyòl sou Rezo: Pò, Pwotokòl, ak Estanda Wi-Fi.',
            labPrompt: 'Simulation SOHO: Enstale yon routeur Wi-Fi pou yon ti restoran. Etap yo an Kreyòl: Chanje modpas admin defo a, Mete non Wi-Fi (SSID) "Resto_Guest", Aktive WPA2, epi mete DNS Google (8.8.8.8).'
          }
        ]
      },
      {
        id: 'w3',
        title: 'Semèn 3: Materyèl (Hardware)',
        topics: [
          { 
            id: 'w3-d1', type: 'lesson', title: 'Jou 1: Kab & Konektè', 
            description: 'Copper, Fiber, Video.', 
            objectives: ['Idantifye RJ45, USB-C, Thunderbolt', 'Distenge HDMI, DisplayPort, DVI, VGA', 'Konnen kab SATA ak Molex'],
            contentPrompt: 'Fè yon lis konplè an Kreyòl sou tout kab ak konektè PC: USB (tout vèsyon), Videyo (HDMI, DP), Rezo (Cat5e, Cat6, Fibre) ak Stockage.',
            labPrompt: 'Misyon Enstalasyon: Yon grafis resevwa 2 ekran 4K ak yon gwo Disk Di ekstèn rapid. Chwazi bon kab yo an Kreyòl (DisplayPort vs HDMI, USB-C Thunderbolt) pou l ka travay byen vit.'
          },
          { 
            id: 'w3-d2', type: 'lesson', title: 'Jou 2: RAM & Stockage', 
            description: 'DDR4/5, SSD, NVMe, RAID.', 
            objectives: ['Enstale RAM an Dual Channel', 'Diferans SSD M.2 NVMe vs SATA', 'Konfigire RAID 0, 1, 5, 10'],
            contentPrompt: 'Kou an Kreyòl sou Memwa (RAM, DIMM/SODIMM, ECC) ak Dis di (HDD, SSD, NVMe). Esplike byen nivo RAID yo (0, 1, 5, 10).',
            labPrompt: 'Misyon Upgrade: Yon PC pou videyo ralanti anpil. Li gen 8GB RAM (1 barèt) ak yon vye HDD. Pwopoze epi eksplike an Kreyòl enstalasyon yon Kit Dual Channel 32GB ak yon SSD M.2 NVMe.'
          },
          { 
            id: 'w3-d3', type: 'lesson', title: 'Jou 3: Motherboard & CPU', 
            description: 'Sockets, Chipsets, BIOS.', 
            objectives: ['Chwazi CPU ki mache ak Motherboard la', 'Mete BIOS/UEFI a jou (Flash)', 'Mete lapat tèmik ak fanatik'],
            contentPrompt: 'Esplike an Kreyòl pyès prensipal yo: Fòma (ATX, ITX), Socket CPU (LGA vs PGA), Chipset, ak konfigirasyon BIOS/UEFI (TPM, Secure Boot).',
            labPrompt: 'Misyon Montaj: W ap monte yon CPU Ryzen (PGA - ak pwent) ak yon Intel (LGA - plat). Esplike an Kreyòl diferans nan montaj la ak teknik "Grenn diri" pou lapat tèmik la.'
          },
          { 
            id: 'w3-d4', type: 'lesson', title: 'Jou 4: Power Supply & Pheripherals', 
            description: 'PSU, Wattage, Enprimant.', 
            objectives: ['Kalkile konbyen Watt PC a bezwen', 'Konprann sètifikasyon 80 Plus', 'Konfigire yon enprimant rezo'],
            contentPrompt: 'Esplike an Kreyòl bwat kouran an (PSU, voltage, konektè) ak periferik yo, sitou teknoloji enprimant yo (Laser, Jet d\'encre, Thermique).',
            labPrompt: 'Misyon Depanaj Enprimant: Yon enprimant Lazè ap soti fèy ak yon liy blan vètikal. Fè dyagnostik la an Kreyòl (Toner vide? Fil Corona? Tanbou?) epi bay solisyon an.'
          },
          { 
            id: 'w3-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', 
            description: 'Validasyon Hardware.', 
            objectives: ['Idantifye konektè yo ak je', 'Konprann RAID'],
            contentPrompt: 'Fich revizyon an Kreyòl sou Hardware: Konektè, Vitès USB, ak Nivo RAID yo.',
            labPrompt: 'Simulation Sèvè: Yon ti biznis bezwen yon sèvè kote done yo pa pèdi menm si yon disk kraze. Konfigire yon RAID (1, 5 ou 10) ak 4 disk disponib. Esplike chwa a an Kreyòl.'
          }
        ]
      },
      {
        id: 'w4',
        title: 'Semèn 4: Cloud & Virtualization',
        topics: [
          { id: 'w4-d1', type: 'lesson', title: 'Jou 1: Konsèp Cloud', description: 'IaaS, SaaS, PaaS.', objectives: ['Defini modèl sèvis Cloud yo', 'Diferans Cloud Piblik/Prive/Ibrid'], contentPrompt: 'Entwodiksyon sou Cloud Computing an Kreyòl: definisyon IaaS, SaaS, PaaS, ak modèl deplwaman (Piblik, Prive, Ibrid).', labPrompt: 'TP: Klase sèvis popilè yo (Gmail, AWS EC2, Office 365) nan bon kategori Cloud la epi eksplike poukisa an Kreyòl.' },
          { id: 'w4-d2', type: 'lesson', title: 'Jou 2: Virtualization', description: 'Hypervisors Type 1 & 2.', objectives: ['Aktive VT-x/AMD-V nan BIOS', 'Konfigire yon VM (CPU, RAM)', 'Konprann sekirite VM'], contentPrompt: 'Teknik Virtualization an Kreyòl. Hypervisors Type 1 (Bare Metal) vs Type 2 (Hosted). Sa PC a bezwen pou l fè sa.', labPrompt: 'TP: Esplike an Kreyòl kijan pou kreye yon machin vityèl Windows 10 sou yon PC Linux ak VirtualBox.' },
          { id: 'w4-d3', type: 'lesson', title: 'Jou 3: Enprimant Lazè', description: 'Pwosesis enpresyon an 7 etap.', objectives: ['Aprann 7 etap Lazè yo pa kè', 'Ranplase Toner', 'Sèvi ak Kit antretyen'], contentPrompt: 'Esplike an detay pwosesis enprimant Lazè a (Processing, Charging, Exposing, Developing, Transferring, Fusing, Cleaning) an Kreyòl.', labPrompt: 'TP: Si lank la soti sou dwèt ou lè w pase men sou fèy la, ki etap ki echwe? (Fusing). Esplike an Kreyòl.' },
          { id: 'w4-d4', type: 'lesson', title: 'Jou 4: Lòt Enprimant', description: 'Jet d\'encre, Thermique, 3D.', objectives: ['Kalibre tèt enpresyon yo', 'Ranplase papye tèmik', 'Antretyen enprimant 3D'], contentPrompt: 'Kijan enprimant Jet d\'encre (bouch bouché), Thermique (tikè kesye) ak Matris (Impact) mache. Esplike an Kreyòl.', labPrompt: 'TP: Kijan pou netwaye tèt yon enprimant "Inkjet" ki ap enprime koulè yo mal? Bay pwosedi a an Kreyòl.' },
          { id: 'w4-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', description: 'Cloud ak Enpresyon.', objectives: ['Metrize vokabilè Cloud', 'Konnen sik Lazè a'], contentPrompt: 'Rezime an Kreyòl: Cloud Computing ak Pwosesis enprimant Lazè.', labPrompt: 'Simulation: Yon konpayi vle mete sèvè imèl li sou Cloud men kenbe baz done li anndan biwo a. Ki solisyon sa ye? (Hybrid). Esplike an Kreyòl.' }
        ]
      },
      {
        id: 'w5',
        title: 'Semèn 5: Depanaj (Troubleshooting)',
        topics: [
          { id: 'w5-d1', type: 'lesson', title: 'Jou 1: Metodoloji', description: '6 Etap CompTIA yo.', objectives: ['Aplike metòd ofisyèl depanaj la', 'Dokimante pann yo'], contentPrompt: 'Metodoloji depanaj CompTIA an 6 etap, esplike an Kreyòl: Idantifye, Teyori, Tès, Plan Aksyon, Verifikasyon, Dokimantasyon.', labPrompt: 'TP Senaryo: Yon moun di "PC m nan pa mache". Aplike 6 etap yo rigoureusement an Kreyòl pou jwenn pwoblèm nan (Kab debranche?).' },
          { id: 'w5-d2', type: 'lesson', title: 'Jou 2: Pann Materyèl (Hardware)', description: 'Bip POST, BSOD, Reboots.', objectives: ['Konprann kòd sonè yo (Beeps)', 'Dyagnostike gwo chalè (Overheating)', 'Teste RAM nan'], contentPrompt: 'Depanaj pyès anndan yo an Kreyòl: Bip demaraj yo (POST), Ekran Ble (BSOD), PC ki rekòmanse pou kont li, kondansateur anfle.', labPrompt: 'TP Dyagnostik: Yon PC limen, fanatik yo vire fò, men ekran an nwa epi li fè 3 bip long. Gade kòd POST yo epi idantifye pyès la an Kreyòl (souvan RAM oswa Video).' },
          { id: 'w5-d3', type: 'lesson', title: 'Jou 3: Pann Disk & Videyo', description: 'Bri, S.M.A.R.T, Imaj ki kase.', objectives: ['Dyagnostike disk di k ap fè bri', 'Rezoud pwoblèm imaj/videyo', 'Sèvi ak chkdsk'], contentPrompt: 'Sentòm pann disk (bri klick-klick, erè S.M.A.R.T) ak videyo (VGA mode, imaj kase, driver crash) esplike an Kreyòl.', labPrompt: 'TP: Itilize kòmand `chkdsk /f /r` pou repare yon disk di ki gen erè. Esplike chak etap an Kreyòl.' },
          { id: 'w5-d4', type: 'lesson', title: 'Jou 4: Depanaj Rezo', description: 'Kòmand CLI ak kab.', objectives: ['Sèvi ak ping, ipconfig, tracert, nslookup', 'Teste kab ak tèstè', 'Rezoud konfli IP'], contentPrompt: 'Zouti depanaj rezo an Kreyòl: Kòmand (ping, ipconfig, nslookup, netstat) ak zouti fizik (Toner probe, Cable tester).', labPrompt: 'TP Koneksyon: Ou pa ka monte sou "google.com". Teste nan lòd sa a an Kreyòl: Ping 127.0.0.1 (Kat la), Ping Gateway (Routeur), Ping 8.8.8.8 (Entènèt), Ping google.com (DNS). Ki kote li bloke?' },
          { id: 'w5-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', description: 'Teknik Depanaj.', objectives: ['Aplike lojik depanaj la'], contentPrompt: 'Sentèz zouti depanaj ak sentòm kouran yo an Kreyòl.', labPrompt: 'Simulation Konplè: Yon laptop etenn pou kont li chak fwa moun nan lanse yon gwo jwèt videyo. Pwopoze tès pou fè an Kreyòl (Tanperati, RAM, Driver GPU) pou jwenn koz la.' }
        ]
      },
      {
        id: 'w6',
        title: 'Semèn 6: Egzamen Blanc Core 1',
        topics: [
          { id: 'w6-d1', type: 'lesson', title: 'Jou 1: Revizyon Mobile & Cloud', description: 'Konsantre sou feblès ou yo.', objectives: ['Revize pò imèl yo', 'Revize kalite Cloud yo'], contentPrompt: 'Gwo revizyon an Kreyòl: Mobile ak Cloud. Pwen kle pou egzamen an.', labPrompt: 'Kwiz rapid mantal sou nimewo pò yo (Ports).' },
          { id: 'w6-d2', type: 'lesson', title: 'Jou 2: Revizyon Rezo', description: 'Konsantre sou Pò ak Wi-Fi.', objectives: ['Revize estanda 802.11 yo', 'Revize kablaj T568A/B'], contentPrompt: 'Gwo revizyon an Kreyòl: Rezo. Kablaj ak Pwotokòl.', labPrompt: 'Desine chema kablaj RJ45 T568B la sou yon fèy.' },
          { id: 'w6-d3', type: 'lesson', title: 'Jou 3: Revizyon Hardware', description: 'Konsantre sou Enprimant ak RAID.', objectives: ['Revize pwosesis Lazè a', 'Revize konektè yo'], contentPrompt: 'Gwo revizyon an Kreyòl: Hardware ak Depanaj.', labPrompt: 'Ekri 7 etap enprimant Lazè yo nan lòd.' },
          { id: 'w6-d4', type: 'exam', title: 'Jou 4: Simulations (PBQ)', description: 'Performance Based Questions.', objectives: ['Antrene sou senaryo pratik', 'Jere tan ou'], contentPrompt: 'Konsèy an Kreyòl pou reyisi kesyon pratik yo (PBQ): Drag & Drop, Konfigirasyon routeur, Liy kòmand.', labPrompt: 'Senaryo PBQ: Konfigire yon Access Point Wi-Fi an sekirite ak filtrage adrès MAC pou 3 aparèy espesifik. Esplike an Kreyòl.' },
          { id: 'w6-d5', type: 'exam', title: 'Jou 5: EGZAMEN BLANC FINAL', description: 'Simulation konplè Core 1.', objectives: ['90 kesyon an 90 minit', 'Jere strès'], contentPrompt: 'Dènye konsèy an Kreyòl anvan egzamen Core 1 an. Estrateji pou reponn.', labPrompt: 'Fè egzamen blanc konplè a ki disponib nan mòd Kwiz la.' }
        ]
      }
    ]
  },
  {
    id: 'core2',
    code: '220-1102',
    title: 'CompTIA A+ Core 2 (Semèn 7-12)',
    description: 'OS, Sekirite, Depanaj Logiciel & Pwosedi.',
    domains: [
      {
        id: 'w7',
        title: 'Semèn 7: Sistèm Eksplwatasyon (Windows)',
        topics: [
          { 
            id: 'w7-d1', type: 'lesson', title: 'Jou 1: Vèsyon Windows', 
            description: 'Home, Pro, Ent. & Upgrade.', 
            objectives: ['Konpare fonksyonalite (BitLocker, Domain Join)', 'Konnen chemen Upgrade yo', 'Sa w bezwen pou enstale Windows 10/11'],
            contentPrompt: 'Kou an Kreyòl sou vèsyon Windows yo (Home, Pro, Enterprise): diferans (RDP, Bitlocker, Active Directory). Sa PC a dwe genyen (Hardware requirements).',
            labPrompt: 'Misyon OS: Ou dwe prepare 50 PC pou yon konpayi. Yo bezwen antre nan domèn ("Domain Join") ak chifre disk yo ("BitLocker"). Ki vèsyon Windows 10/11 ou chwazi? Kijan ou verifye si PC yo gen chip TPM 2.0 la? Esplike an Kreyòl.'
          },
          { 
            id: 'w7-d2', type: 'lesson', title: 'Jou 2: Kòmand Liy (CLI)', 
            description: 'Navigasyon & Rezo nan CMD.', 
            objectives: ['Navige (cd, dir, md, rd)', 'Jere fichye (copy, xcopy, robocopy)', 'Zouti disk (diskpart, format, chkdsk)'],
            contentPrompt: 'Kou sou "Command Prompt" (CMD) an Kreyòl: Navigasyon, Jere fichye, Zouti sistèm (gpupdate, sfc, dism). Mete kòmand yo nan yon "code block".',
            labPrompt: 'Misyon CLI: Sèvè a an pann, ou gen sèlman ekran nwa CMD a. Itilize kòmand pou: Liste fichye disk D: a, Kopye dosye "Data" a nan "Backup", epi verifye fichye sistèm yo (sfc). Ekri kòmand yo.'
          },
          { 
            id: 'w7-d3', type: 'lesson', title: 'Jou 3: Zouti Administrasyon', 
            description: 'MMC, Task Manager, Regedit.', 
            objectives: ['Sèvi ak Task Manager', 'Konfigire Sèvis yo (Services)', 'Jere Itilizatè ak Gwoup'],
            contentPrompt: 'Zouti admin Windows yo esplike an Kreyòl: Computer Management, Device Manager, Task Manager, MSConfig, Registry Editor.',
            labPrompt: 'Misyon Admin: Yon sèvis enpòtan "Print Spooler" bloke. Itilize "Services.msc" pou redemare l epi konfigire l pou l pati pou kont li si l re-bloke. Gide nou an Kreyòl.'
          },
          { 
            id: 'w7-d4', type: 'lesson', title: 'Jou 4: Panèl Konfigirasyon', 
            description: 'Settings & Control Panel.', 
            objectives: ['Konfigire Opsyon Kouran (Power)', 'Jere Opsyon Entènèt', 'Konfigire Son ak Imaj'],
            contentPrompt: 'Konfigirasyon Windows an Kreyòl (Control Panel/Settings): Indexing, Region, Folder Options, Windows Firewall.',
            labPrompt: 'TP Konfigirasyon: Konfigire yon PC piblik. Anpeche l dòmi (Sleep mode), kache fichye sistèm yo, epi kreye yon pwen restorasyon manyèl. Esplike an Kreyòl.'
          },
          { 
            id: 'w7-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', 
            description: 'Metriz Windows.', 
            objectives: ['Metrize liy kòmand la', 'Konnen zouti admin yo'],
            contentPrompt: 'Rezime an Kreyòl: Kòmand CMD esansyèl yo ak Zouti administrasyon Windows.',
            labPrompt: 'Simulation: Yon PC lan anpil. Disk di a nan 100% nan Task Manager. Idantifye pwogram ki lakoz la epi eksplike an Kreyòl kijan pou jere Memwa Virtuel (Pagefile).'
          }
        ]
      },
      {
        id: 'w8',
        title: 'Semèn 8: Lòt OS & Lojisèl',
        topics: [
          { id: 'w8-d1', type: 'lesson', title: 'Jou 1: Baz Linux', description: 'Kòmand ak Tèminal.', objectives: ['Navige (ls, cd, pwd)', 'Jere fichye (cp, mv, rm, grep)', 'Jere pèmisyon (chmod, chown, sudo)'], contentPrompt: 'Entwodiksyon Linux an Kreyòl: Estrikti fichye, Shell, Kòmand debaz, Pèmisyon (rwx), VI editor.', labPrompt: 'TP: Kreye yon "script" bash senp ki afiche "Bonjou" epi ki montre lis fichye yo. Ekri l an Kreyòl/Code.' },
          { id: 'w8-d2', type: 'lesson', title: 'Jou 2: Baz macOS', description: 'Finder, Spotlight, Dock.', objectives: ['Sèvi ak Time Machine', 'Fòse aplikasyon fèmen (Force Quit)', 'Navige ak Finder ak Spotlight'], contentPrompt: 'Anviwònman macOS an Kreyòl: Entèfas, Zouti sistèm (Terminal, Disk Utility, Keychain), Sovgad Time Machine.', labPrompt: 'TP: Esplike an Kreyòl kijan pou refè yon fichye ou te efase pa erè lè l sèvi avèk Time Machine sou Mac.' },
          { id: 'w8-d3', type: 'lesson', title: 'Jou 3: Enstalasyon Lojisèl', description: 'Enstale, Dezenstale.', objectives: ['Enstale .exe, .msi, .dmg, .deb', 'Jere depandans', 'Konfigire konpatibilite'], contentPrompt: 'Kijan pou jere aplikasyon yo an Kreyòl: Enstalasyon, Kondisyon sistèm, Mòd konpatibilite, Sekirite.', labPrompt: 'TP: Enstale yon vye lojisèl sou Windows 10 lè l sèvi avèk "Compatibility Mode" pou Windows 7. Gide nou an Kreyòl.' },
          { id: 'w8-d4', type: 'lesson', title: 'Jou 4: Navigatè Web', description: 'Config, Cache, Sètifika.', objectives: ['Vide kach ak cookies', 'Jere extensions/plugins', 'Konprann erè sètifika'], contentPrompt: 'Konfigirasyon ak depanaj Navigatè Web an Kreyòl: Proxy, Sètifika SSL, Pop-ups, Mode Incognito.', labPrompt: 'TP: Yon sit web pa mache byen, li pa ajou. Esplike an Kreyòl kijan pou vide "Cache" ak "Cookies" yo pou rezoud sa.' },
          { id: 'w8-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', description: 'Linux, Mac & Apps.', objectives: ['Kòmand Linux debaz', 'Zouti macOS'], contentPrompt: 'Rezime an Kreyòl: Kòmand Linux endispansab ak espesifisite macOS.', labPrompt: 'Simulation: Yon itilizatè Mac gen yon aplikasyon ki bloke ("Spinning Pinwheel"). Kijan pou fòse l fèmen? (Force Quit). Esplike an Kreyòl.' }
        ]
      },
      {
        id: 'w9',
        title: 'Semèn 9: Sekirite Fizik & Lojik',
        topics: [
          { id: 'w9-d1', type: 'lesson', title: 'Jou 1: Sekirite Fizik', description: 'Kadna, Badj, Byometri.', objectives: ['Sekirize aksè sèvè yo', 'Sèvi ak filtè ekran (Privacy filter)', 'Anpeche vòl (Câbles Kensington)'], contentPrompt: 'Mezi sekirite fizik an Kreyòl: Kontwòl aksè, Byometri, Pyèj (Mantraps), USB locks, Dechikte dokiman.', labPrompt: 'TP: Fè yon enspeksyon sekirite fizik nan biwo w la. Èske ekran yo vizib pou tout moun? Èske pòt yo fèmen? Fè rapò a an Kreyòl.' },
          { id: 'w9-d2', type: 'lesson', title: 'Jou 2: Sekirite Lojik', description: 'Active Directory, Pèmisyon.', objectives: ['Jere dwa NTFS vs Share', 'Prensip "Pi piti privilèj la"', 'Konfigire MFA'], contentPrompt: 'Kontwòl aksè lojik an Kreyòl: Active Directory, Pèmisyon Fichye, GPO, Otantifikasyon a plizyè faktè (MFA).', labPrompt: 'Misyon Pèmisyon: Ou gen yon dosye "Kontabilite". Esplike an Kreyòl kijan pou bay gwoup "Kontab" dwa pou chanje bagay, men gwoup "Stajyè" dwa pou gade sèlman.' },
          { id: 'w9-d3', type: 'lesson', title: 'Jou 3: Sekirite San Fil (Wi-Fi)', description: 'WPA3, RADIUS, TACACS.', objectives: ['Konfigire yon AP an sekirite', 'Konprann AAA (Auth, Auth, Acc)'], contentPrompt: 'Pwotokòl sekirite Wi-Fi an Kreyòl: WEP (Vye), WPA2 (AES), WPA3, Enterprise (802.1x/RADIUS), WPS (Danje).', labPrompt: 'TP: Konfigire yon routeur pou l itilize WPA2-AES sèlman epi dezaktive WPS pou sekirite. Esplike an Kreyòl.' },
          { id: 'w9-d4', type: 'lesson', title: 'Jou 4: Malwares', description: 'Viris ak Atak.', objectives: ['Idantifye Ransomware, Trojan, Keylogger', 'Rekonèt yon Botnet', 'Konprann Rootkits'], contentPrompt: 'Klasifikasyon viris ak malveyan an Kreyòl: Virus, Worm, Trojan, Ransomware, Spyware, Rootkit, Keylogger.', labPrompt: 'Misyon Analiz: Yon PC ap louvri paj piblisite pou kont li epi paj dakèy navigatè a chanje. Idantifye tip viris la (Adware/Hijacker) epi di premye sa w ap fè an Kreyòl.' },
          { id: 'w9-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', description: 'Baz Sekirite.', objectives: ['Vokabilè Sekirite', 'Tip Malwares'], contentPrompt: 'Rezime an Kreyòl: Mezi sekirite fizik ak lojik. Kalite menas yo.', labPrompt: 'Simulation: Yon anplwaye jwenn yon kle USB nan pakin nan. Kisa l dwe fè avè l? (Pa branche l!). Esplike an Kreyòl.' }
        ]
      },
      {
        id: 'w10',
        title: 'Semèn 10: Menas & Prevansyon',
        topics: [
          { id: 'w10-d1', type: 'lesson', title: 'Jou 1: Jeni Sosyal (Social Eng.)', description: 'Phishing, Vishing, Tailgating.', objectives: ['Detekte Phishing', 'Reyaji a Vishing (Telefòn)', 'Prevni Tailgating (Suiv moun)'], contentPrompt: 'Atak Jeni Sosyal an Kreyòl: Phishing (Imèl pyèj), Vishing (Vwa), Tailgating (Pase dèyè moun), Dumpster Diving (Fouye fatra).', labPrompt: 'TP: Analize 3 imèl epi di kilès ki fo (Phishing). Gade adrès la, fot òtograf yo, ak presyon y ap mete sou ou. Fè analiz la an Kreyòl.' },
          { id: 'w10-d2', type: 'lesson', title: 'Jou 2: Retire Malware', description: '7 Etap CompTIA yo.', objectives: ['Aprann 7 etap yo nan lòd', 'Konnen ki lè pou dezaktive System Restore'], contentPrompt: 'Pwosedi ofisyèl pou retire viris an 7 etap, esplike an Kreyòl: 1. Idantifye 2. Karantèn 3. Dezaktive Restore 4. Netwaye 5. Mizajou 6. Aktive Restore 7. Edike.', labPrompt: 'Misyon Dezenfeksyon: Yon PC enfekte. Aplike 7 etap yo an Kreyòl. Ki lè egzak ou debranche entènèt la? Ki lè ou remete System Restore mache?' },
          { id: 'w10-d3', type: 'lesson', title: 'Jou 3: Sekirite Workstation', description: 'Bon Pratik.', objectives: ['Konfigire lock ekran', 'Dezaktive Autorun', 'Jere kont par defo'], contentPrompt: 'Bon pratik sekirite pou PC an Kreyòl: Modpas solid, Ekran ki fèmen pou kont li, Dezaktive kont envite.', labPrompt: 'TP: Konfigire yon règ sekirite (Policy) ki fòse moun chanje modpas yo chak 90 jou. Esplike an Kreyòl.' },
          { id: 'w10-d4', type: 'lesson', title: 'Jou 4: Sekirite Mobil', description: 'MDM, BYOD, Encryption.', objectives: ['Konfigire verouy byometrik', 'Konprann Remote Wipe', 'Sekirize apps (sous APK)'], contentPrompt: 'Sekirite telefòn an Kreyòl: MDM (Jere flòt), BYOD (Telefòn pèsonèl nan travay), Chifreman, Efase a distans.', labPrompt: 'TP: Aktive lokalizasyon a distans sou yon telefòn epi simule kòmand pou efase tout done yo si yo vòlè l. Esplike an Kreyòl.' },
          { id: 'w10-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', description: 'Defans & Netwayaj.', objectives: ['7 Etap Malware', 'Deteksyon Social Engineering'], contentPrompt: 'Rezime an Kreyòl: Pwosedi pou netwaye viris ak kijan pou pa pran nan pyèj moun.', labPrompt: 'Simulation: Yon itilizatè wè yon ekran "FBI Warning" ki mande l voye kòb. Ki premye etap la? (Dekonekte rezo a). Esplike an Kreyòl.' }
        ]
      },
      {
        id: 'w11',
        title: 'Semèn 11: Pwosedi Operasyonèl',
        topics: [
          { id: 'w11-d1', type: 'lesson', title: 'Jou 1: Dokimantasyon', description: 'Tikè, Envantè, KB.', objectives: ['Ekri yon bon tikè', 'Sèvi ak Knowledge Base (KB)', 'Jere envantè (Asset tags)'], contentPrompt: 'Enpòtans dokimantasyon an Kreyòl: Sistèm tikè, Etikèt byen (Asset tags), Atik solisyon (KB), Chema rezo.', labPrompt: 'Misyon Tikè: Yon moun rele: "Enprimant lan pa mache". Ekri yon tikè konplè an Kreyòl: Kesyon ou poze yo, Sentòm yo, Kategori a, ak Priyorite a.' },
          { id: 'w11-d2', type: 'lesson', title: 'Jou 2: Jestion Chanjman', description: 'Change Management.', objectives: ['Konprann CAB (Komite Chanjman)', 'Planifye retou an aryè (Backout plan)'], contentPrompt: 'Pwosesis ofisyèl pou fè chanjman (Change Management) an Kreyòl: Analiz risk, Plan, Apwobasyon, Enplemantasyon, Plan B.', labPrompt: 'TP: Ekri yon demann ofisyèl pou mete sèvè a ajou. Ki risk ki genyen? Kisa w ap fè si sa pase mal? Ekri l an Kreyòl.' },
          { id: 'w11-d3', type: 'lesson', title: 'Jou 3: Backup & Recovery', description: 'Full, Incremental, Differential.', objectives: ['Chwazi estrateji sovgad la', 'Aplike règ 3-2-1 an'], contentPrompt: 'Estrateji sovgad an Kreyòl: Full, Incremental, Differential. Règ 3-2-1. Onduleurs (UPS) pou pwoteje kont kouran.', labPrompt: 'TP: Konfigire yon backup otomatik chak semèn sou Windows. Esplike etap yo an Kreyòl.' },
          { id: 'w11-d4', type: 'lesson', title: 'Jou 4: Sekirite & Anviwònman', description: 'MSDS, ESD, Dife.', objectives: ['Jere pwodwi toksik (Pil, Toner)', 'Pwoteje kont ESD (Estatik)', 'Extincteurs Classe C'], contentPrompt: 'Sekirite nan travay an Kreyòl: MSDS (Fich sekirite pwodwi), ESD (Kouran estatik ki touye pyès), Resiklaj elektwonik, Kijan pou leve pwa lou.', labPrompt: 'TP: Chèche fich MSDS pou "Alcohol Isopropyl". Ki prekosyon ou dwe pran? Note sa an Kreyòl.' },
          { id: 'w11-d5', type: 'exam', title: 'Jou 5: Revizyon & Kwiz Semèn', description: 'Pwosedi Pwofesyonèl.', objectives: ['Pwosesis Chanjman', 'Tip Backup'], contentPrompt: 'Rezime an Kreyòl: Jestion chanjman, Kalite sovgad ak Sekirite nan anviwònman an.', labPrompt: 'Simulation: Ou dwe ranplase yon batri UPS nan sal sèvè a. Ki prekosyon sekirite ou dwe pran? (Linèt, Bijou). Esplike an Kreyòl.' }
        ]
      },
      {
        id: 'w12',
        title: 'Semèn 12: Egzamen Blanc Core 2',
        topics: [
          { id: 'w12-d1', type: 'lesson', title: 'Jou 1: Revizyon OS', description: 'Windows/Linux/Mac.', objectives: ['Revize kòmand CLI yo', 'Revize kondisyon enstalasyon'], contentPrompt: 'Revizyon entansif an Kreyòl: Sistèm operasyon. Kòmand ak Zouti.', labPrompt: 'Kwiz Kòmand: Ki kòmand Linux pou chanje mèt yon fichye? (chown). Esplike an Kreyòl.' },
          { id: 'w12-d2', type: 'lesson', title: 'Jou 2: Revizyon Sekirite', description: 'Malwares & Social Eng.', objectives: ['Revize tip atak yo', 'Revize dezenfeksyon'], contentPrompt: 'Revizyon entansif an Kreyòl: Sekirite. Menas ak Pwosedi.', labPrompt: 'Senaryo: Yon kòlèg resevwa yon apèl nan men "Sipò IT" ki mande modpas li. Kisa sa ye? (Vishing). Esplike an Kreyòl.' },
          { id: 'w12-d3', type: 'lesson', title: 'Jou 3: Revizyon Pwosedi', description: 'Change Mgt & Scripting.', objectives: ['Revize ekstansyon script (.bat, .ps1, .sh)', 'Revize jestion chanjman'], contentPrompt: 'Revizyon entansif an Kreyòl: Pwosedi ak Baz Scripting (Varyab, Bouk, Ekstansyon).', labPrompt: 'Idantifye yon script: Èske se Python (.py) oswa PowerShell (.ps1)? Kijan w fè konnen?' },
          { id: 'w12-d4', type: 'exam', title: 'Jou 4: Simulations (PBQ)', description: 'Performance Based Core 2.', objectives: ['Jere tikè yo', 'Fè patisyon disk nan CLI'], contentPrompt: 'Preparasyon pou PBQ Core 2 an Kreyòl: Jestion tikè, Patisyon disk, Konfigirasyon Imèl mobil.', labPrompt: 'Senaryo PBQ: Yon itilizatè gen yon ekran ble (BSOD) lè l limen PC a. Demare an "Safe Mode" epi retounen sou ansyen driver a (Rollback). Gide l an Kreyòl.' },
          { id: 'w12-d5', type: 'exam', title: 'Jou 5: EGZAMEN BLANC FINAL', description: 'Simulation konplè Core 2.', objectives: ['90 kesyon an 90 minit', 'Prè pou sètifikasyon!'], contentPrompt: 'Dènye konsèy estratejik an Kreyòl pou egzamen Core 2 a. Kominikasyon pwofesyonèl.', labPrompt: 'Fè egzamen blanc konplè Core 2 a ki disponib nan mòd Kwiz la.' }
        ]
      }
    ]
  }
];