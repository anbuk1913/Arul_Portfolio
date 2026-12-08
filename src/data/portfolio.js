// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the website.
// Media files live in /public/projects/<project>/ and are referenced by path.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Arul Emmanuvel',
  role: 'Embedded Systems & IoT Developer',
  tagline: 'Building Smart Embedded Solutions Through Connected Technologies.',
  focus: ['Microcontroller Programming', 'Firmware Development', 'IoT Applications', 'Hardware Integration'],
  location: 'Tamil Nadu, India',
  // TODO: replace these placeholders with your real details
  email: 'arulalexander2003@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arul-emmanuvel-a-8a5792320',
  github: 'https://github.com/arulalexander2003-boop',
  resume: '', // e.g. '/Arul_Emmanuvel_Resume.pdf' (put the PDF in /public)
}

export const about = [
  'I am an Embedded Systems and IoT Developer with a background in Electrical and Electronics Engineering and practical experience in developing microcontroller-based applications and connected electronic systems.',
  'My technical experience includes working with ESP32, ESP8266, Raspberry Pi and Raspberry Pi Pico platforms — microcontroller programming, sensor interfacing, firmware development, communication protocols, IoT connectivity and hardware troubleshooting.',
  'I enjoy developing practical solutions that connect hardware, software and intelligent monitoring systems, and I continuously explore new embedded technologies to build reliable and efficient IoT applications.',
]

export const stats = [
  { value: '1 yr', label: 'Industry experience' },
  { value: '6 mo', label: 'Embedded internship' },
  { value: '7+', label: 'Hands-on projects' },
]

export const education = [
  { title: 'B.E. Electrical & Electronics Engineering', subtitle: 'Bachelor of Engineering' },
  { title: 'Diploma in Electrical & Electronics Engineering', subtitle: 'Diploma' },
]

export const skills = [
  { title: 'Microcontrollers & Boards', icon: 'Cpu', items: ['ESP32', 'ESP8266', 'Raspberry Pi', 'Raspberry Pi Pico', 'Arduino UNO'] },
  { title: 'Programming', icon: 'Code2', items: ['Embedded C', 'C', 'Python'] },
  { title: 'Tools & Software', icon: 'Wrench', items: ['Arduino IDE', 'VS Code', 'Keil uVision', 'Proteus'] },
  { title: 'Protocols & Connectivity', icon: 'Wifi', items: ['UART', 'I2C', 'SPI', 'Wi-Fi', 'Bluetooth', 'MQTT', 'HTTP'] },
  { title: 'IoT Development', icon: 'Cloud', items: ['Blynk IoT', 'ThingSpeak', 'Web Server', 'Mobile App Integration', 'Sensor Interfacing'] },
  {
    title: 'Sensors & Modules',
    icon: 'Radar',
    items: ['DHT11', 'DS18B20', 'MQ-6', 'HC-SR04', 'PIR', 'LDR', 'Soil Moisture', 'MAX30100', 'Hall Effect', 'SIM800L GSM', 'MFRC522 RFID', 'EM18 RFID', 'OLED', 'TFT LCD', 'I2C LCD', 'Relays', 'Motor Drivers'],
  },
]

export const experience = [
  {
    company: 'IMBED Software',
    place: 'Karaikudi',
    role: 'Embedded Systems & IoT',
    period: '1 Year',
    points: [
      'Microcontroller programming and embedded application development.',
      'ESP-based hardware integration.',
      'Sensor interfacing and data acquisition.',
      'IoT connectivity and communication.',
      'Hardware testing, debugging and troubleshooting.',
    ],
  },
  {
    company: 'SMNG Academy',
    place: '',
    role: 'Embedded Systems Intern',
    period: '6 Months',
    points: [
      'Embedded C programming and microcontroller fundamentals.',
      'Sensor and peripheral interfacing.',
      'Embedded hardware and software integration.',
      'Communication interfaces (UART, I2C, SPI).',
    ],
  },
]

export const services = [
  { title: 'Embedded Programming', icon: 'Cpu', text: 'Microcontroller programming, firmware development, peripheral interfacing and debugging.' },
  { title: 'IoT Application Development', icon: 'Wifi', text: 'Sensor-based monitoring, Wi-Fi connectivity, MQTT / HTTP communication and IoT integration.' },
  { title: 'Hardware Integration', icon: 'CircuitBoard', text: 'Interfacing sensors, displays, RFID readers, communication modules and electronic peripherals.' },
  { title: 'IoT Monitoring Systems', icon: 'MonitorSmartphone', text: 'Web-connected monitoring dashboards integrating microcontrollers with mobile and cloud platforms.' },
]

// Categories used by the project filter
export const categories = ['All', 'IoT', 'Embedded', 'Computer Vision']

export const projects = [
  {
    id: 'smart-trolley',
    title: 'Smart Shopping Trolley',
    featured: true,
    category: ['IoT', 'Embedded'],
    icon: 'ShoppingCart',
    summary:
      'An ESP32-powered shopping trolley with RFID product scanning, automatic billing, anti-theft item verification and UPI QR payment from a live web dashboard.',
    description:
      'Each product carries an RFID tag. Scanning it with the MFRC522 reader adds the item to the cart and opens the motorised lid for a few seconds. An IR sensor at the lid edge counts items going in, so anything dropped without scanning triggers the buzzer alarm. The ESP32 hosts a web server showing the live cart, lets the shopper remove items, and generates a UPI payment link for the total.',
    features: [
      'RFID-based product identification & automatic billing',
      'Motorised lid that opens only after a valid scan',
      'IR sensor item check with buzzer alert for unscanned items',
      'ESP32 web dashboard: live cart, remove item, mute buzzer',
      'UPI QR / deep-link payment for the cart total',
      'Physical push button with double-press actions',
    ],
    tech: ['ESP32', 'MFRC522 RFID', 'IR Sensor', 'Motor Driver', 'Buzzer', 'Wi-Fi', 'HTTP Web Server'],
    cover: '/projects/smart-trolley/cover.jpeg',
    media: [
      { type: 'image', src: '/projects/smart-trolley/cover.jpeg', caption: 'Trolley hardware build' },
      { type: 'video', src: '/projects/smart-trolley/demo.mp4', caption: 'Working demo' },
    ],
  },
  {
    id: 'bus-attendance',
    title: 'RFID School Bus Attendance',
    featured: true,
    category: ['IoT'],
    icon: 'Bus',
    summary:
      'Students tap an RFID card when boarding; the ESP32 posts the record over Wi-Fi to a Node.js server that shows attendance on a login-protected dashboard.',
    description:
      'The ESP32 reads the RFID card ID, matches it with the registered student list and sends the attendance entry to a REST endpoint using HTTP POST. The Express.js backend stores the records and renders an EJS attendance dashboard behind a session-based login, deployable on Vercel.',
    features: [
      'RFID card tap-in for students',
      'ESP32 Wi-Fi HTTP POST to a REST API',
      'Node.js / Express backend with JSON storage',
      'Session-based login and EJS attendance dashboard',
      'Serverless deployment on Vercel',
    ],
    tech: ['ESP32', 'RFID', 'Wi-Fi', 'HTTP', 'Node.js', 'Express', 'EJS'],
    cover: null,
    media: [{ type: 'video', src: '/projects/bus-attendance/demo.mp4', caption: 'System demo' }],
  },
  {
    id: 'ic-tester',
    title: 'Digital Logic IC Tester',
    featured: true,
    category: ['Embedded'],
    icon: 'Microchip',
    summary:
      'Plug in a 74-series logic IC and the tester auto-detects its type and reports whether every gate works, on a 16×2 I2C LCD.',
    description:
      'The microcontroller drives every input combination into each gate and compares the outputs with the truth table of each known IC. It automatically identifies the chip and shows its number, gate type and GOOD / BAD status on the LCD.',
    features: [
      'Auto-detects 7400 NAND, 7402 NOR, 7404 NOT, 7408 AND, 7432 OR, 7486 XOR',
      'Full truth-table test of every gate',
      'Result and IC type shown on 16×2 I2C LCD',
      'Fast pass / fail check for lab and repair use',
    ],
    tech: ['Arduino Nano', 'Embedded C', 'I2C LCD 16×2', '74xx Logic ICs'],
    cover: '/projects/ic-tester/cover.jpeg',
    media: [
      { type: 'image', src: '/projects/ic-tester/cover.jpeg', caption: 'Tester detecting a 7408 AND IC' },
      { type: 'video', src: '/projects/ic-tester/demo-1.mp4', caption: 'Demo 1' },
      { type: 'video', src: '/projects/ic-tester/demo-2.mp4', caption: 'Demo 2' },
    ],
  },
  {
    id: 'face-alert',
    title: 'Face Detection Audio Alert',
    category: ['Computer Vision'],
    icon: 'ScanFace',
    summary:
      'Real-time face detection on a phone’s IP-camera stream that plays an audio alert whenever a person appears.',
    description:
      'A Python application reads the Wi-Fi video stream from a phone acting as an IP camera, detects faces with MediaPipe and OpenCV, and plays an alert sound on a background thread with a cooldown so it never blocks the video or repeats too often.',
    features: [
      'Wireless IP-camera video input',
      'MediaPipe face detection with bounding boxes',
      'Non-blocking threaded audio alert',
      'Configurable confidence and cooldown',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'IP Camera'],
    cover: null,
    media: [],
  },
  {
    id: 'hand-motor',
    title: 'Hand Gesture Motor Control',
    category: ['Computer Vision', 'Embedded'],
    icon: 'Hand',
    summary:
      'Control a BLDC motor’s speed in the air — the distance between thumb and index finger is mapped to a PWM signal.',
    description:
      'MediaPipe Hands tracks finger landmarks from a webcam. The thumb–index distance is converted into a PWM duty cycle and sent to the board over Firmata (pyFirmata2), driving the motor speed in real time.',
    features: [
      'Real-time hand landmark tracking',
      'Finger distance → PWM speed mapping',
      'Live on-screen visual feedback',
      'PC-to-board control via Firmata',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'pyFirmata2', 'Arduino', 'PWM'],
    cover: null,
    media: [],
  },
  {
    id: 'color-detector',
    title: 'Colour Detection with Voice Output',
    category: ['Embedded'],
    icon: 'Palette',
    summary:
      'A colour sensor identifies red, green or blue objects and the system announces the colour out loud.',
    description:
      'The microcontroller reads the colour sensor and sends the detected colour over serial. A Python script confirms the colour is stable for 5 seconds before playing the matching voice clip, avoiding false triggers.',
    features: ['Red / green / blue detection', '5-second stability check', 'Voice announcement for each colour', 'Serial link between board and PC'],
    tech: ['Arduino', 'Colour Sensor', 'UART', 'Python'],
    cover: null,
    media: [],
  },
  {
    id: 'ultrasonic-alert',
    title: 'Ultrasonic Proximity Audio Alert',
    category: ['Embedded'],
    icon: 'Radar',
    summary: 'An HC-SR04 ultrasonic sensor measures distance and plays a warning sound when an object comes within 40 cm.',
    description:
      'The board measures distance with the HC-SR04 and streams it over serial. A Python script monitors the readings and plays an audio alert whenever an obstacle is closer than the 40 cm threshold.',
    features: ['Continuous distance measurement', '40 cm proximity threshold', 'Audio warning output', 'Serial data monitoring'],
    tech: ['Arduino', 'HC-SR04', 'UART', 'Python'],
    cover: null,
    media: [],
  },
]
