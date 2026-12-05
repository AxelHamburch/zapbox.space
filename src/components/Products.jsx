import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import GalleryModal from '@/components/GalleryModal';

const simpleImages = [
  "/images/6d5fa42f7dd4e9ab186868c2296fd118.webp",
  "/images/49f03eade986ca7f386de75b754ce516.webp",
  "/images/84d9d1b1575f5dd3ef80755512ac2be4.webp",
  "/images/bf15eff32edb51946788ef688978b43f.webp"
];

const compactImages = [
  "/images/d6bf50925240bbda2116c6266ff6c1a1.webp",
  "/images/1179806e74c6af1b89228d58cdf9f340.webp",
  "/images/9699376f9824da24106e42015172e274.webp",
  "/images/98d89233bd08f435c491674f4880caef.webp",
  "/images/eb31dcc7004b2f318990235f1efc7f0f.webp",
  "/images/4799438c0a054774c2c2192751e2d3c2.webp",
  "/images/22b071ca47b6fd2ad8fe38dd8d9563b3.webp",
  "/images/230e29bb13d65b1d0bbb5b5a044b48f0.webp",
  "/images/98a82ab910562bec81f4ada348f4ef63.webp",
  "/images/068405d14dcd689f521136ad302948c5.webp",
  "/images/3901ff1e434efdac5d5ea7f76dd6f1b4.webp",
  "/images/cf1101270e041da57269e2139cf327b4.webp",
  "/images/a179f9d3338f89175bff72203c966036.webp",
  "/images/a40e6c8750486de69123effe4046b994.webp",
  "/images/7e4e668b8963c4820a3f0bd1b7aa0978.webp",
  "/images/e80af2dba69b5c7e60070f19765e5f97.webp",
  "/images/df2086c5a6079746fb39cf013e5a0770.webp", 
  "/images/9bc6e2d6d33eb5f1e2659eaf53792c30.webp"  
];

const duoImages = [
  "/images/6c46c594b86d01ef8195b9224a5ce386.webp",
  "/images/c39745ea5e1884ddfbea7f5907c018b1.webp",
  "/images/771e0d572955981023f77c97fd6287fe.webp",
  "/images/a40ce6b68c83cfb01f3d72f3ced7d7ce.webp",
  "/images/125063814e0f502a642a7ee35aaf5a39.webp",
  "/images/535a72968da236a2b7d036ed32f9f09d.webp",
  "/images/721a3014773e3e5a9abd8ba9f8eabd70.webp",
  "/images/88f635cd2cfa30a9187deed8453a942a.webp",
  "/images/3d3634df2243d73fe76cc5b7a1ec7e31.webp",
  "/images/ffc6f0f5a8bd2e52dd1e2f216ae6ea59.webp",
  "/images/0dd3ed84b0693cb318a6bf9ac1b72a89.webp"
];

const quattroImages = [
  "/images/2bf543e3328ef7f583d25af8c8e62289.webp",
  "/images/613c79c934fd595ea0cf51f7b9f024cf.webp",
  "/images/891d67156e644d718359b2d44d78d4b4.webp",
  "/images/069d27a70e306a62b3ed6283f4bc7f68.webp",
  "/images/4fedcde7e53d09796fdd47545b42cc33.webp",
  "/images/ea4f6c0e3f68558f091cc2e59a659d56.webp",
  "/images/9b416091144c989ff6da8fa935a46400.webp",
  "/images/41ff5e314ae5b2229d645fb843c10225.webp",
  "/images/457e31a2fe58ab64d6dbc710333c006b.webp",
  "/images/e9e3da7e961bb7b55e28bbd95e166cb7.webp",
  "/images/9d6273c30e70ffebe8af1a472778a6ba.webp"
];

const headlessSimpleImages = [
  "/images/cdcd29fc5cb227b09b2ee785f827e07a.webp",
  "/images/9be22d2d549aad66c36d30835f07c736.webp",
  "/images/2e379e74e6738d7e432dbb131766c82d.webp",
  "/images/759360247fa425e6b206a375b5911fdf.webp",
  "/images/fef45a5d8bfe7853e5d4844eb839684c.webp",
  "/images/9311900315dfce02074100db9b3535b0.webp"
];

const headlessImages = [
  "/images/86d9a74c5745733512cd2a92058c222e.jpg", 
  "/images/bbaf0d2cf52ae0d058a43cda0e7fa5f5.webp",
  "/images/b6a62ac33d76870b2f516f86bfdad36b.webp",
  "/images/7ca3b8767f8f717e0e359532a60fbe30.webp",
  "/images/1df8b9dbe295beadb983a8707ffac97f.webp",
  "/images/ce6b141604199f75720afdfd5d080aca.webp",
  "/images/ec2c69b80f6ea435da51617948dc8cde.webp",
  "/images/44a46b0ead0124cb241dc980dbb38f30.webp",
  "/images/10343338636fc7bc98fe392f242a3002.webp",
  "/images/65ab76177bf367dbf95345f8728a84b9.jpg",
  "/images/039d1f9ae31f155b4938920087199f1b.webp",
  "/images/7be562a57b31c8f375a63f750bc79f43.webp"
];

const zapOMatImages = [
  "/images/bd557b58b64d14d5062b8df10ddd1471.webp",
  "/images/842b17c6d0094966d2fd4e0600d3902b.webp",
  "/images/05d89ed00076bd47d09d9057c68db2ca.webp",
  "/images/7f22e8a8b81a6546e040d89b65b75450.webp"
];

const servoImages = [
  "/images/207665538d7456c1e035253a39a5ae9b.webp",
  "/images/c752c4987d2925f0bc0e4298a9f1a6d4.webp",
  "/images/a3276f05d29096a7192fadaf45ed7e81.webp",
  "/images/11a686fec110791602aa949bfca7ae61.webp",
  "/images/fbafdd498079153ea34cb56f5c8ba214.webp",
  "/images/715cee5b622a2800f8a775f74376d687.webp",
  "/images/c3fdf5b63646497148c96cbc3c05b121.webp",
  "/images/997f42de502b60d7fb4cadc9ff3b4a5e.webp"
];

const headlessServoImages = [
  "/images/75623c51055113576805c3271a75e214.webp",
  "/images/7e319218cc9314483917aa73e6fee703.webp",
  "/images/0197d678c75df4f8497611fd3ffce891.webp",
  "/images/78952581dcfce2edb71d1189b8ec6ea8.webp",
  "/images/3af3d449bec473ff56f125b087bd5e5a.webp",
  "/images/0b02ba6bbdc5372a5a90121216ec970c.webp"
];

const touch35Images = [
  "/images/cba5f171700ee45182880cfd1a30a581.webp",
  "/images/3309d994e4f2c1fec3977374dde6bc21.webp",
  "/images/b57c32ba6aa4248e9f1d5899abac4081.webp",
  "/images/94f9248a5661b07f12b271ef55b5f427.webp",
  "/images/3ef32a3e80a09f2e128510f19c4d4033.webp",
  "/images/c5f4b68b40c7123236c1b1d173aa854c.webp"
];

const touch35OneImages = [
  "/images/f8623f777471ac2460fb31c68441158e.webp",
  "/images/cb6cbae8ae5de0050f49a01de8237659.webp",
  "/images/b001b25280f707180eca451007bab8fe.webp",
  "/images/ba225967afcb99ce0039a02b9b17a4a7.webp",
  "/images/77610b44256b947510f0d3fceb0da6a5.webp"
];

const touch35FourImages = [
  "/images/4798ec1cd650e65c2d3c4bf24e387c30.webp",
  "/images/c1047bda2ff9e653bc2e462190780020.webp",
  "/images/fd8ecfd0e598b1c83de15399912883b7.webp",
  "/images/d689b6b934bae1e843a308ba4b43aaff.webp",
  "/images/33d1ed9ab5d515f71c6ed0abcec91996.webp"
];

const touch35SixPlusImages = [
  "/images/10fa135f87ca36b10b72ff0746efb39d.webp",
  "/images/036bb621959fccd64ab99614a900a591.webp",
  "/images/aa3f9badffe901e015030702bc435ddc.webp",
  "/images/1f4510876c238c8999fb10a1a52cf7c4.webp",
  "/images/1b9464d39889e0d1bfef29f369419cea.webp"
];

const Products = ({ language }) => {
  const { toast } = useToast();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeGalleryImages, setActiveGalleryImages] = useState(compactImages);
  const [activeGalleryTitle, setActiveGalleryTitle] = useState('');

  const translations = {
    de: {
      title: 'Das Portfolio',
      subtitle: 'Für jeden Anwendungsfall die richtige ZapBox',
      simple: 'ZapBox Simple',
      simpleDesc: 'Das Fundament für einfache Anwendungen mit Display – und günstig dazu.',
      compact: 'ZapBox Compact',
      compactDesc: 'Die Basis für einfache Anwendungen mit vollem Komfort.',
      duo: 'ZapBox Duo',
      duoDesc: '2-kanalig mit einem extra leistungsstarken Relais und Multibuchse',
      quattro: 'ZapBox Quattro',
      quattroDesc: '4-kanalig für anspruchsvolle Automatisierungsaufgaben',
      headlessSimple: 'ZapBox Headless Simple',
      headlessSimpleDesc: 'Einfach, vielseitig und günstig',
      headless: 'ZapBox Headless',
      headlessDesc: 'Einfach, kompakt, robust und gut',
      zapOMat: 'ZapBox ZapOMat',
      zapOMatDesc: 'Der Automat für einfache Antriebe und ein paar Extras',
      servo: 'ZapBox Servo',
      servoDesc: 'Multifunktionaler Automat, der auch digitale Servoantriebe unterstützt',
      headlessServo: 'ZapBox Headless Servo',
      headlessServoDesc: 'Einfach, kompakt, robust – für grundlegende Automatisierungsaufgaben',
      touch35: 'ZapBox Touch 3.5 Prototyp',
      touch35Desc: 'Die universelle ZapBox mit 3,5-Zoll-Touch-Farbdisplay für maximales Nutzererlebnis',
      touch35One: 'ZapBox Touch 3.5 ONE',
      touch35OneDesc: 'Die universelle ZapBox mit 3,5-Zoll-Touch-Farbdisplay für maximales Nutzererlebnis',
      touch35Four: 'ZapBox Touch 3.5 FOUR',
      touch35FourDesc: 'Die universelle ZapBox mit 3,5-Zoll-Touch-Farbdisplay für maximales Nutzererlebnis',
      touch35SixPlus: 'ZapBox Touch 3.5 SIX+',
      touch35SixPlusDesc: 'Die universelle ZapBox mit 3,5-Zoll-Touch-Farbdisplay für maximales Nutzererlebnis',
      gallerySimple: 'Info Galerie Simple',
      galleryCompact: 'Info Galerie Compact',
      galleryDuo: 'Info Galerie Duo',
      galleryQuattro: 'Info Galerie Quattro',
      galleryHeadlessSimple: 'Info Galerie Headless Simple',
      galleryHeadless: 'Info Galerie Headless',
      galleryZapOMat: 'Info Galerie ZapOMat',
      galleryServo: 'Info Galerie Servo',
      galleryHeadlessServo: 'Info Galerie Headless Servo',
      galleryTouch35: 'Info Galerie Touch 3.5 Prototyp',
      galleryTouch35One: 'Info Galerie Touch 3.5 ONE',
      galleryTouch35Four: 'Info Galerie Touch 3.5 FOUR',
      galleryTouch35SixPlus: 'Info Galerie Touch 3.5 SIX+',
      features: {
        simple: [
          'T-Display-S3 Mikrocontroller mit 1.9" LCD Display',
          '35° Frontblende',
          'Eingang/Ausgang: Dual USB-A und USB-C',
          '2 OnBoard Bedientaster (HELP / NEXT)',
          'BTC-Ticker Anzeige (optional)',
        ],
        compact: [
          'T-Display-S3 Mikrocontroller mit 1.9" LCD Display',
          'Wahlweise mit 35° oder 90° Frontblende',
          'Eingang: USB-C',
          'Ausgang: 1-kanalig / USB-A-Buchse',
          '2 OnBoard Bedientaster (HELP / NEXT)',
          '3-poliger Schalter (AUTO / OFF / ON)',
          '2-poliger Schalter (Ausgang invertieren)',
          'BTC-Ticker Anzeige (optional)',
          'NFC-Modul für Bolt Cards (optional)',
        ],
        duo: [
          'T-Display-S3 Mikrocontroller mit 1.9" LCD Display',
          'Wahlweise mit 35° oder 90° Frontblende',
          'Eingang: USB-C',
          'Ausgang: 2-kanalig',
          '  Kanal 1: 30A Leistungsrelais mit externen Klemmen',
          '  Kanal 2: Doppelbuchse mit USB-A und USB-C',
          'LED-Button mit voller ZapBox Bedienbarkeit',
          '3-poliger Schalter (AUTO / OFF / ON)',
          '2-poliger Schalter (Ausgang invertieren)',
          'BTC-Ticker Anzeige (optional)',
          '2 OnBoard Bedientaster (optional)',
          'NFC-Modul für Bolt Cards (optional)',
        ],
        quattro: [
          'T-Display-S3 Mikrocontroller mit 1.9" LCD Display',
          'Wahlweise mit 35° oder 90° Frontblende',
          'Eingang: USB-C',
          'Ausgang: 4-kanalig',
          '  Kanal 1-4: Externe Klemmen (NO/COM/NC)',
          'LED-Button mit voller ZapBox Bedienbarkeit',
          'BTC-Ticker Anzeige (optional)',
          '2 OnBoard Bedientaster (optional)',
          'NFC-Modul für Bolt Cards (optional)',
        ],
        headlessSimple: [
          'ESP32 Mikrocontroller',
          'Kompakte Bauform ohne Display',
          'Eingang/Ausgang: Dual USB-A und USB-C',
          '2 Status LEDs für Ready & Action',
          'Bedienung: Mikrotaster im Gehäuse',
        ],
        headless: [
          'ESP32 Mikrocontroller',
          'Kompakte Bauform ohne Display',
          'Eingang: USB-C',
          'Ausgang: 1-kanalig / USB-C-Buchse',
          '3-poliger Schalter (AUTO / OFF / ON)',
          '2 Status LEDs für Ready & Action',
          'Bedienung: Mikrotaster im Gehäuse',
          'NFC-Modul für Bolt Cards (optional)',
        ],
        zapOMat: [
          'T-Display-S3 Mikrocontroller mit 1.9" LCD Display',
          'Wahlweise mit 35° oder 90° Frontblende',
          'Weitbereichseingang 5V–24V (optional)',
          'Eingang/Ausgang: 16-poliger Klemmenblock',
          'Kanal 1-4: Externe Klemmen (NO/COM/NC)',
          'LED-Button mit voller ZapBox Bedienbarkeit',
          'BTC-Ticker Anzeige (optional)',
          '2 OnBoard Bedientaster (optional)',
          'NFC-Modul für Bolt Cards (optional)'
        ],
        servo: [
          'T-Display-S3 Mikrocontroller mit 1.9" LCD Display',
          'Wahlweise mit 35° oder 90° Frontblende',
          'Weitbereichseingang 5V–24V (optional)',
          'Eingang/Ausgang: 16-poliger Klemmenblock',
          'Kanal 1, 4: Relaiskontakt (NO/COM/NC)',
          'Kanal 2, 3: Servosteuerung 180° / 360°',
          'LED-Button mit voller ZapBox Bedienbarkeit',
          'BTC-Ticker Anzeige (optional)',
          '2 OnBoard Bedientaster (optional)',
          'NFC-Modul für Bolt Cards (optional)'
        ],
        headlessServo: [
          'ESP32 Mikrocontroller',
          'Kompakte Bauform ohne Display',
          'Eingang: USB-C',
          'Ausgang: 3-kanalig / 5-poliger Stecker',
          'Kanal 1: Servomotoren oder Relais',
          'Kanal 2, 3: Sensoren und Aktoren',
          '2 Status LEDs für Ready & Action',
          'Bedienung: Mikrotaster im Gehäuse',
          'NFC-Modul für Bolt Cards (optional)',
          '3-poliger Schalter (AUTO / OFF / ON) (optional)'
        ],
        touch35: [
          'ESP32-S3 mit 3,5" QSPI-Touchdisplay (480×320)',
          'Gehäuse mit zwei integrierten NFC-Modulen für Bolt Cards mit PIN-Eingabe und NFC für Mobiltelefone',
          'Weitbereichseingang 5V–24V + USB-C (5V)',
          'Eingang/Ausgang: 6-poliger Klemmenblock',
          'Kanal 1, 2: Zwei eingebaute Relais, Kontakte nach außen geführt',
          'Kanal 3, 4: GPIO (General Purpose Input/Output) nach außen geführt. Optional 3,3V Steuerung als Schaltkontakt 0/1, Servosteuerung 180° / 360° oder für Sensoren (NPN)',
          'LED-Button (optional)',
          'BTC-Ticker Anzeige (optional)'
        ],
        touch35One: [
          'ESP32-S3 mit 3,5" QSPI-Touchdisplay (480×320)',
          'Gehäuse mit zwei integrierten NFC-Modulen für Bolt Cards mit PIN-Eingabe und NFC für Mobiltelefone',
          'Eingang: USB-C (5V)',
          'Ausgang: 1-kanalig / USB-C, per Relais geschaltet',
          'Eingebauter Akku mit EIN/AUS-Schiebeschalter',
          'Ideal als Mini-Kasse (POS)',
          'LED-Button (optional)',
          'BTC-Ticker Anzeige (optional)'
        ],
        touch35Four: [
          'ESP32-S3 mit 3,5" QSPI-Touchdisplay (480×320)',
          'Gehäuse mit zwei integrierten NFC-Modulen für Bolt Cards mit PIN-Eingabe und NFC für Mobiltelefone',
          'Weitbereichseingang 5V–24V + USB-C (5V)',
          'Eingang/Ausgang: 6-poliger Klemmenblock',
          'Kanal 1, 2: Zwei eingebaute Relais, Kontakte nach außen geführt',
          'Kanal 3, 4: GPIO (General Purpose Input/Output) nach außen geführt. Optional 3,3V Steuerung als Schaltkontakt 0/1, Servosteuerung 180° / 360° oder für Sensoren (NPN)',
          'LED-Button (optional)',
          'BTC-Ticker Anzeige (optional)'
        ],
        touch35SixPlus: [
          'ESP32-S3 mit 3,5" QSPI-Touchdisplay (480×320)',
          'Gehäuse mit zwei integrierten NFC-Modulen für Bolt Cards mit PIN-Eingabe und NFC für Mobiltelefone',
          'Weitbereichseingang 6V–36V + USB-C (5V)',
          'Eingang/Ausgang: 16-poliger Klemmenblock',
          'Zusätzlicher 6-poliger Anschluss für externe I2C-Module, z. B. I/O-Expander oder externe NFC-Module',
          'Kanal 1, 2: Zwei eingebaute Relais, Kontakte nach außen geführt',
          'Kanal 3, 4: GPIO (General Purpose Input/Output) nach außen geführt. Optional 3,3V Steuerung als Schaltkontakt 0/1, Servosteuerung 180° / 360° oder für Sensoren (NPN)',
          'LED-Button (optional)',
          'BTC-Ticker Anzeige (optional)'
        ]
      }
    },
    en: {
      title: 'The Portfolio',
      subtitle: 'The right ZapBox for every use case',
      simple: 'ZapBox Simple',
      simpleDesc: 'The foundation for simple applications with a display—and affordable, too.',
      compact: 'ZapBox Compact',
      compactDesc: 'The basis for simple applications with full comfort.',
      duo: 'ZapBox Duo',
      duoDesc: '2-channel with an extra powerful relay and multi-socket',
      quattro: 'ZapBox Quattro',
      quattroDesc: '4-channel for demanding automation tasks',
      headlessSimple: 'ZapBox Headless Simple',
      headlessSimpleDesc: 'Simple, versatile, and affordable',
      headless: 'ZapBox Headless',
      headlessDesc: 'Simple, compact, robust, and good',
      zapOMat: 'ZapBox ZapOMat',
      zapOMatDesc: 'The vending machine for simple drives and a few extra features',
      servo: 'ZapBox Servo',
      servoDesc: 'Multifunctional machine that also supports digital servo drives',
      headlessServo: 'ZapBox Headless Servo',
      headlessServoDesc: 'Simple, compact, rugged – for basic automation tasks',
      touch35: 'ZapBox Touch 3.5 Prototyp',
      touch35Desc: 'The universal ZapBox with 3.5-inch touch color display',
      touch35One: 'ZapBox Touch 3.5 ONE',
      touch35OneDesc: 'The universal ZapBox with a 3.5-inch color touchscreen for simple and mobile applications',
      touch35Four: 'ZapBox Touch 3.5 FOUR',
      touch35FourDesc: 'The universal ZapBox with a 3.5-inch color touchscreen for medium-sized applications',
      touch35SixPlus: 'ZapBox Touch 3.5 SIX+',
      touch35SixPlusDesc: 'The universal ZapBox with 3.5-inch touch color display for maximum user experience',
      gallerySimple: 'Info Gallery Simple',
      galleryCompact: 'Info Gallery Compact',
      galleryDuo: 'Info Gallery Duo',
      galleryQuattro: 'Info Gallery Quattro',
      galleryHeadlessSimple: 'Info Gallery Headless Simple',
      galleryHeadless: 'Info Gallery Headless',
      galleryZapOMat: 'Info Gallery ZapOMat',
      galleryServo: 'Info Gallery Servo',
      galleryHeadlessServo: 'Info Gallery Headless Servo',
      galleryTouch35: 'Info Gallery Touch 3.5 Prototyp',
      galleryTouch35One: 'Info Gallery Touch 3.5 ONE',
      galleryTouch35Four: 'Info Gallery Touch 3.5 FOUR',
      galleryTouch35SixPlus: 'Info Gallery Touch 3.5 SIX+',
      features: {
        simple: [
          'T-Display-S3 microcontroller with 1.9" LCD display',
          '35° front panel',
          'Input/Output: Dual USB-A and USB-C',
          '2 On-board control buttons (HELP / NEXT)',
          'BTC ticker display (optional)',
        ],
        compact: [
          'T-Display-S3 microcontroller with 1.9" LCD display',
          'Optional 35° or 90° front panel',
          'Input: USB-C',
          'Output: 1-channel / USB-A socket',
          '2 On-board control buttons (HELP / NEXT)',
          '3-pole switch (AUTO / OFF / ON)',
          '2-pole switch (Invert output)',
          'BTC ticker display (optional)',
          'NFC module for Bolt Cards (optional)',
        ],
        duo: [
          'T-Display-S3 microcontroller with 1.9" LCD display',
          'Optional 35° or 90° front panel',
          'Input: USB-C',
          'Output: 2-channel',
          '  Channel 1: 30A power relay with external terminals',
          '  Channel 2: Double socket with USB-A and USB-C',
          'LED button with full ZapBox operability',
          '3-pole switch (AUTO / OFF / ON)',
          '2-pole switch (Invert output)',
          'BTC ticker display (optional)',
          '2 On-board control buttons (optional)',
          'NFC module for Bolt Cards (optional)',
        ],
        quattro: [
          'T-Display-S3 microcontroller with 1.9" LCD display',
          'Optional 35° or 90° front panel',
          'Input: USB-C',
          'Output: 4-channel',
          '  Channels 1-4: External terminals (NO/COM/NC)',
          'LED button with full ZapBox operability',
          'BTC ticker display (optional)',
          '2 On-board control buttons (optional)',
          'NFC module for Bolt Cards (optional)',
        ],
        headlessSimple: [
          'ESP32 microcontroller',
          'Compact design without display',
          'Input/Output: Dual USB-A and USB-C',
          '2 Status LEDs for Ready & Action',
          'Operation: Micro button in housing',
        ],
        headless: [
          'ESP32 microcontroller',
          'Compact design without display',
          'Input: USB-C',
          'Output: 1-channel / USB-C socket',
          '3-pole switch (AUTO / OFF / ON)',
          '2 Status LEDs for Ready & Action',
          'Operation: Micro button in housing',
          'NFC module for Bolt Cards (optional)',
        ],
        zapOMat: [
          'T-Display-S3 microcontroller with 1.9" LCD display',
          'Optional 35° or 90° front Panel',
          'Wide-range input 5V–24V (optional)',
          'Input/Output: 16-pin terminal block',
          'Channels 1-4: External terminals (NO/COM/NC)',
          'LED button with full ZapBox operability',
          'BTC ticker display (optional)',
          '2 On-board control buttons (optional)',
          'NFC module for Bolt Cards (optional)'
        ],
        servo: [
          'T-Display-S3 microcontroller with 1.9" LCD display',
          'Optional 35° or 90° front Panel',
          'Wide-range input 5V–24V (optional)',
          'Input/Output: 16-pin terminal block',
          'Channels 1,4: Relais contact (NO/COM/NC)',
          'Channels 2,3: Servo control 180° / 360°',
          'LED button with full ZapBox operability',
          'BTC ticker display (optional)',
          '2 On-board control buttons (optional)',
          'NFC module for Bolt Cards (optional)'
        ],
        headlessServo: [
          'ESP32 microcontroller',
          'Compact design without display',
          'Input: USB-C',
          'Output: 3-channel / 5-pin connector',
          'Channel 1: Servo motors or relays',
          'Channel 2, 3: Sensors and Actuators',
          '2 Status LEDs for Ready & Action',
          'Operation: Micro button in housing',
          'NFC module for Bolt Cards (optional)',
          '3-pole switch (AUTO / OFF / ON) (optional)'
        ],
        touch35: [
          'ESP32-S3 with 3.5" QSPI touch display (480×320)',
          'Housing with two integrated NFC modules for Bolt Cards with PIN input and NFC for mobile phones',
          'Wide-range input 5V–24V + USB-C (5V)',
          'Input/Output: 6-pin terminal block',
          'Channels 1, 2: Two built-in relays, contacts routed to external terminal',
          'Channels 3, 4: GPIO (General Purpose Input/Output) routed externally. Optional 3.3V control as switch contact 0/1, servo control 180° / 360° or for sensors (NPN)',
          'LED button (optional)',
          'BTC ticker display (optional)'
        ],
        touch35One: [
          'ESP32-S3 with 3.5" QSPI touch display (480×320)',
          'Housing with two integrated NFC modules for Bolt Cards with PIN input and NFC for mobile phones',
          'Input: USB-C (5V)',
          '1-channel USB-C output switched via relay',
          'Built-in rechargeable battery with ON/OFF slide switch',
          'Ideal for use as a mini POS',
          'LED button (optional)',
          'BTC ticker display (optional)'
        ],
        touch35Four: [
          'ESP32-S3 with 3.5" QSPI touch display (480×320)',
          'Housing with two integrated NFC modules for Bolt Cards with PIN input and NFC for mobile phones',
          'Wide-range input 5V–24V + USB-C (5V)',
          'Input/Output: 6-pin terminal block',
          'Channels 1, 2: Two built-in relays, contacts routed to external terminal',
          'Channels 3, 4: GPIO (General Purpose Input/Output) routed externally. Optional 3.3V control as switch contact 0/1, servo control 180° / 360° or for sensors (NPN)',
          'LED button (optional)',
          'BTC ticker display (optional)'
        ],
        touch35SixPlus: [
          'ESP32-S3 with 3.5" QSPI touch display (480×320)',
          'Housing with two integrated NFC modules for Bolt Cards with PIN input and NFC for mobile phones',
          'Wide-range power input 6V–36V + USB-C (5V)',
          'Input/Output: 16-pin terminal block',
          'Additional 6-pin connector for external I2C modules, such as I/O expanders or external NFC modules.',
          'Channels 1, 2: Two built-in relays, contacts routed to external terminal',
          'Channels 3, 4: GPIO (General Purpose Input/Output) routed externally. Optional 3.3V control as switch contact 0/1, servo control 180° / 360° or for sensors (NPN)',
          'LED button (optional)',
          'BTC ticker display (optional)'
        ]
      }
    }
  };

  const t = translations[language];

  const products = [
    {
      name: t.simple,
      description: t.simpleDesc,
      features: t.features.simple,
      gradient: 'from-slate-800 to-slate-900',
      images: simpleImages,
      galleryLabel: t.gallerySimple
    },
    {
      name: t.compact,
      description: t.compactDesc,
      features: t.features.compact,
      gradient: 'from-slate-800 to-slate-900',
      images: compactImages,
      galleryLabel: t.galleryCompact
    },
    {
      name: t.duo,
      description: t.duoDesc,
      features: t.features.duo,
      gradient: 'from-slate-800 to-slate-900',
      images: duoImages,
      galleryLabel: t.galleryDuo
    },
    {
      name: t.quattro,
      description: t.quattroDesc,
      features: t.features.quattro,
      gradient: 'from-slate-800 to-slate-900',
      images: quattroImages,
      galleryLabel: t.galleryQuattro
    },
    {
      name: t.headlessSimple,
      description: t.headlessSimpleDesc,
      features: t.features.headlessSimple,
      gradient: 'from-slate-800 to-slate-900',
      images: headlessSimpleImages,
      galleryLabel: t.galleryHeadlessSimple
    },
    {
      name: t.headless,
      description: t.headlessDesc,
      features: t.features.headless,
      gradient: 'from-slate-800 to-slate-900',
      images: headlessImages, 
      galleryLabel: t.galleryHeadless
    },
    {
      name: t.zapOMat,
      description: t.zapOMatDesc,
      features: t.features.zapOMat,
      gradient: 'from-slate-800 to-slate-900',
      images: zapOMatImages,
      galleryLabel: t.galleryZapOMat
    },
    {
      name: t.servo,
      description: t.servoDesc,
      features: t.features.servo,
      gradient: 'from-slate-800 to-slate-900',
      images: servoImages,
      galleryLabel: t.galleryServo
    },
    {
      name: t.headlessServo,
      description: t.headlessServoDesc,
      features: t.features.headlessServo,
      gradient: 'from-slate-800 to-slate-900',
      images: headlessServoImages,
      galleryLabel: t.galleryHeadlessServo
    },
    {
      name: t.touch35,
      description: t.touch35Desc,
      features: t.features.touch35,
      gradient: 'from-slate-800 to-slate-900',
      images: touch35Images,
      galleryLabel: t.galleryTouch35
    },
    {
      name: t.touch35One,
      description: t.touch35OneDesc,
      features: t.features.touch35One,
      gradient: 'from-slate-800 to-slate-900',
      images: touch35OneImages,
      galleryLabel: t.galleryTouch35One
    },
    {
      name: t.touch35Four,
      description: t.touch35FourDesc,
      features: t.features.touch35Four,
      gradient: 'from-slate-800 to-slate-900',
      images: touch35FourImages,
      galleryLabel: t.galleryTouch35Four
    },
    {
      name: t.touch35SixPlus,
      description: t.touch35SixPlusDesc,
      features: t.features.touch35SixPlus,
      gradient: 'from-slate-800 to-slate-900',
      images: touch35SixPlusImages,
      galleryLabel: t.galleryTouch35SixPlus
    }
  ];

  const handleGallery = (images, title) => {
    if (images && images.length > 0) {
      setActiveGalleryImages(images);
      setActiveGalleryTitle(title);
      setCurrentIndex(0);
      setIsGalleryOpen(true);
    } else {
      toast({
        title: language === 'de' ? "Keine Bilder verfügbar" : "No images available",
        description: language === 'de' ? "Die Bildergalerie für dieses Produkt wird bald hinzugefügt." : "The image gallery for this product will be added soon.",
        duration: 3000,
      });
    }
  };

  return (
    <>
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-[1800px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.title}
            </h2>
            <p className="text-xl text-slate-400">
              {t.subtitle}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mx-auto justify-center">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative w-full max-w-sm mx-auto"
              >
                <div className={`bg-gradient-to-br ${product.gradient} rounded-2xl p-6 border border-slate-700 hover:border-[#F7931A]/50 transition-all duration-300 h-full flex flex-col`}>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {product.name}
                    </h3>
                    <p className="text-slate-400 h-16 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <Button 
                    onClick={() => handleGallery(product.images, product.name)}
                    className="w-full bg-[#F7931A] hover:bg-orange-600 text-white py-4 text-sm shadow-lg transition-all duration-300 mb-6"
                  >
                    {product.galleryLabel}
                  </Button>

                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-4 h-4 rounded-full bg-[#F7931A]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-[#F7931A]" />
                        </div>
                        <span className="text-slate-300 text-sm whitespace-pre-wrap">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center mt-12 space-y-2"
          >
            <p className="text-slate-400 text-sm italic">
              {language === 'de' ? (
                <>
                  Die Software Modelle können alle über eine Webseite (<a href="http://installer.zapbox.space/" target="_blank" rel="noopener noreferrer" className="text-[#F7931A] hover:underline">Web Installer</a>) aktualisiert und parametriert werden.
                </>
              ) : (
                <>
                  The software models can all be updated and parameterized via a website (<a href="http://installer.zapbox.space/" target="_blank" rel="noopener noreferrer" className="text-[#F7931A] hover:underline">Web Installer</a>).
                </>
              )}
            </p>
            <p className="text-slate-400 text-sm italic">
              {language === 'de' ? (
                <>
                  Die aktuellsten Bedienungsanleitungen für alle Modelle findest du auf <a href="https://github.com/AxelHamburch/ZapBox?tab=readme-ov-file#operating-instructions" target="_blank" rel="noopener noreferrer" className="text-[#F7931A] hover:underline">GitHub</a>.
                </>
              ) : (
                <>
                  You can find the latest operation instructions for all models on <a href="https://github.com/AxelHamburch/ZapBox?tab=readme-ov-file#operating-instructions" target="_blank" rel="noopener noreferrer" className="text-[#F7931A] hover:underline">GitHub</a>.
                </>
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <GalleryModal 
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        images={activeGalleryImages}
        title={activeGalleryTitle}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
};

export default Products;