import React, { useState } from 'react';
import { CheckCircle, XCircle, ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react';

const flashcardsData = [
  // --- หมวด: Basic Device Configuration & Passwords ---
  {
    id: 1,
    question: "คำสั่ง show version ใช้เพื่ออะไร?",
    options: {
      A: "ตรวจสอบตาราง Routing",
      B: "ตรวจสอบเวอร์ชัน IOS และข้อมูลระบบ",
      C: "ตรวจสอบสถานะ Interface",
      D: "ตรวจสอบ Startup-config"
    },
    correctAnswer: "B",
    explanation: "คำสั่ง show version ใช้สำหรับดูรายละเอียดของฮาร์ดแวร์, เวอร์ชันของระบบปฏิบัติการ (IOS), เวลาอัปไทม์ (Uptime) และข้อมูล Configuration Register ของอุปกรณ์ Cisco"
  },
  {
    id: 2,
    question: "เมื่อเข้าสู่ Router และเห็น prompt สัญลักษณ์ Router> แสดงว่าอยู่ในโหมดใด?",
    options: {
      A: "Global configuration mode",
      B: "Privileged EXEC mode",
      C: "User EXEC mode",
      D: "ROMMON mode"
    },
    correctAnswer: "C",
    explanation: "เครื่องหมาย > หมายถึง User EXEC mode ซึ่งเป็นโหมดแรกสุด มีสิทธิ์จำกัด หากต้องการสิทธิ์สูงขึ้นต้องใช้คำสั่ง enable เพื่อเข้าสู่ Privileged EXEC mode (สัญลักษณ์ #)"
  },
  {
    id: 3,
    question: "คำสั่ง copy running-config startup-config ใช้เพื่ออะไร?",
    options: {
      A: "ลบ Running-config",
      B: "บันทึกการตั้งค่าปัจจุบันลง NVRAM",
      C: "คัดลอก IOS ลง Flash",
      D: "รีโหลด Router"
    },
    correctAnswer: "B",
    explanation: "running-config คือค่าที่ทำงานอยู่ (ใน RAM ถ้าไฟดับจะหายไป) ส่วน startup-config คือค่าตอนเปิดเครื่อง (ใน NVRAM) คำสั่งนี้จึงเป็นการ 'Save' การตั้งค่าให้คงอยู่ถาวร"
  },
  {
    id: 4,
    question: "คำสั่งใดใช้เข้าสู่ Global configuration mode?",
    options: {
      A: "enable",
      B: "configure terminal",
      C: "setup",
      D: "show running-config"
    },
    correctAnswer: "B",
    explanation: "การจะเข้าไปตั้งค่าระดับระบบ (สัญลักษณ์ Router(config)#) จะต้องพิมพ์คำสั่ง configure terminal (หรือย่อว่า conf t) จากโหมด Privileged EXEC เสมอ"
  },
  {
    id: 5,
    question: "คำสั่งที่ใช้ตั้งรหัสผ่านเข้าสู่ Privileged EXEC mode แบบ Plain Text คือ?",
    options: {
      A: "enable password",
      B: "enable secret",
      C: "password enable",
      D: "service password-encryption"
    },
    correctAnswer: "A",
    explanation: "คำสั่ง 'enable password' จะเก็บรหัสผ่านเป็นข้อความธรรมดา (Plain text) ซึ่งใครมาแอบดูไฟล์คอนฟิก (show run) ก็จะเห็นรหัสผ่านได้เลย จึงไม่ปลอดภัยนัก"
  },
  {
    id: 6,
    question: "enable secret แตกต่างจาก enable password อย่างไร?",
    options: {
      A: "ไม่มีความแตกต่าง",
      B: "enable secret ถูกเข้ารหัสแบบ MD5",
      C: "enable password ปลอดภัยกว่า",
      D: "ทั้งคู่ถูกเก็บเป็น Plain text"
    },
    correctAnswer: "B",
    explanation: "เพื่อความปลอดภัย Cisco แนะนำให้ใช้ 'enable secret' เพราะรหัสผ่านจะถูกเข้ารหัส ทำให้ผู้อื่นอ่านไม่ออกเมื่อใช้คำสั่ง show running-config"
  },
  {
    id: 7,
    question: "คำสั่ง service password-encryption มีหน้าที่อะไร?",
    options: {
      A: "สร้างรหัสผ่านอัตโนมัติ",
      B: "เข้ารหัสรหัสผ่านทั้งหมดใน configuration",
      C: "เปิดใช้งาน enable secret",
      D: "ลบ password ที่ซ้ำกัน"
    },
    correctAnswer: "B",
    explanation: "คำสั่งนี้จะกวาดรหัสผ่านทั้งหมดที่เป็น Plain text ในระบบ (เช่น console password) มาทำการเข้ารหัสแบบ Type 7 อัตโนมัติ เพื่อป้องกันการแอบดูเบื้องต้น"
  },
  {
    id: 8,
    question: "ถ้าต้องการตั้งรหัสผ่านสำหรับ Console line ต้องใช้คำสั่งใดเข้าสู่โหมดการตั้งค่า?",
    options: {
      A: "line vty 0 4",
      B: "line con 0",
      C: "interface vlan 1",
      D: "enable secret"
    },
    correctAnswer: "B",
    explanation: "พอร์ต Console มีพอร์ตเดียว (เบอร์ 0) การจะเข้าไปตั้งค่ารหัสผ่านสำหรับการเสียบสายตั้งค่าหน้าเครื่อง ต้องใช้คำสั่ง 'line con 0' (ย่อจาก line console 0)"
  },
  // --- หมวด: Datalink, Network Layer & IPv4 ---
  {
    id: 9,
    question: "คำสั่งลัดที่แอดมินนิยมใช้มากที่สุดเพื่อตรวจสอบ IP และสถานะของทุก Interface คือ?",
    options: {
      A: "show interface",
      B: "show ip route",
      C: "show ip interface brief",
      D: "show protocols"
    },
    correctAnswer: "C",
    explanation: "show ip interface brief (sh ip int br) จะแสดงตารางสรุปสถานะพอร์ตทั้งหมดแบบสั้นๆ รวมถึง IP address และสถานะ Up/Down"
  },
  {
    id: 10,
    question: "Layer ใดใน OSI Model ที่จัดการเรื่อง MAC Address?",
    options: {
      A: "Physical Layer",
      B: "Data Link Layer",
      C: "Network Layer",
      D: "Transport Layer"
    },
    correctAnswer: "B",
    explanation: "Data Link Layer (Layer 2) เป็นชั้นที่มีการจัดการ MAC Address และใช้ Switch เป็นอุปกรณ์หลักในการทำงาน"
  },
  {
    id: 11,
    question: "MAC Address มีความยาวทั้งหมดกี่บิต?",
    options: {
      A: "16 บิต",
      B: "32 บิต",
      C: "48 บิต",
      D: "128 บิต"
    },
    correctAnswer: "C",
    explanation: "MAC Address มีขนาด 48 บิต (6 bytes) มักเขียนในรูปเลขฐานสิบหก เช่น 00:1A:2B:3C:4D:5E"
  },
  {
    id: 12,
    question: "IPv4 Address มีความยาวทั้งหมดกี่บิต?",
    options: {
      A: "16 บิต",
      B: "32 บิต",
      C: "48 บิต",
      D: "128 บิต"
    },
    correctAnswer: "B",
    explanation: "IPv4 มีขนาด 32 บิต แบ่งเป็น 4 ชุด ชุดละ 8 บิต (Octet) เช่น 192.168.1.1"
  },
  {
    id: 13,
    question: "โปรโตคอลใดทำหน้าที่ในการสอบถาม MAC Address ของเครื่องปลายทางเมื่อทราบเพียง IP Address?",
    options: {
      A: "DNS",
      B: "DHCP",
      C: "ARP",
      D: "ICMP"
    },
    correctAnswer: "C",
    explanation: "ARP (Address Resolution Protocol) ทำหน้าที่ Broadcast ถามหา MAC Address จาก IP ปลายทางที่ต้องการส่งข้อมูลไปหา"
  },
  {
    id: 14,
    question: "คำสั่ง ping ทำงานโดยอาศัยโปรโตคอลใด?",
    options: {
      A: "TCP",
      B: "UDP",
      C: "ARP",
      D: "ICMP"
    },
    correctAnswer: "D",
    explanation: "ping ใช้โปรโตคอล ICMP (Internet Control Message Protocol) ในการส่ง Echo Request และรับ Echo Reply เพื่อทดสอบการเชื่อมต่อ"
  },
  {
    id: 15,
    question: "MTU (Maximum Transmission Unit) คืออะไร?",
    options: {
      A: "ความเร็วสูงสุดของพอร์ตแลน",
      B: "ขนาดสูงสุดของแพ็กเก็ตที่สามารถส่งได้โดยไม่ต้องถูกแยกส่วน (Fragment)",
      C: "จำนวนเราเตอร์สูงสุดที่สามารถส่งผ่านได้",
      D: "ระยะทางสูงสุดที่สายแลนลากได้"
    },
    correctAnswer: "B",
    explanation: "MTU คือขนาดที่ใหญ่ที่สุดของข้อมูล (Payload) ที่ Layer 3 จะส่งลงมาให้ Layer 2 จัดการได้ (ปกติ Ethernet มี MTU ที่ 1500 bytes)"
  },
  // --- หมวด: Subnetting & VLSM ---
  {
    id: 16,
    question: "IP Address 192.168.10.50 /24 มี Subnet Mask คือข้อใด?",
    options: {
      A: "255.0.0.0",
      B: "255.255.0.0",
      C: "255.255.255.0",
      D: "255.255.255.240"
    },
    correctAnswer: "C",
    explanation: "/24 หมายถึงบิตเครือข่ายยาว 24 บิต (8x3) ซึ่งก็คือ 255.255.255.0"
  },
  {
    id: 17,
    question: "หากคุณมีวงเน็ตเวิร์ก /24 และต้องการแบ่งโดยใช้ Subnet Mask /26 คุณจะได้เครือข่ายย่อยกี่วง?",
    options: {
      A: "2 วง",
      B: "4 วง",
      C: "8 วง",
      D: "16 วง"
    },
    correctAnswer: "B",
    explanation: "เพิ่มจาก /24 เป็น /26 หมายถึงยืมบิตมาใช้ 2 บิต (2^2 = 4) ดังนั้นจะได้ Subnet ทั้งหมด 4 วง"
  },
  {
    id: 18,
    question: "จากข้อที่แล้ว Subnet /26 สามารถรองรับ Host (IP ที่ใช้งานได้) กี่เครื่องต่อวง?",
    options: {
      A: "30 เครื่อง",
      B: "62 เครื่อง",
      C: "64 เครื่อง",
      D: "126 เครื่อง"
    },
    correctAnswer: "B",
    explanation: "/26 เหลือ Host bit 6 บิต (32-26) นำมาคำนวณ Host คือ (2^6) - 2 = 64 - 2 = 62 IP"
  },
  {
    id: 19,
    question: "การทำ VLSM (Variable Length Subnet Mask) มีประโยชน์หลักคืออะไร?",
    options: {
      A: "เพิ่มความเร็วของเน็ตเวิร์ก",
      B: "ประหยัด IP Address โดยซอยเครือข่ายให้มีขนาดพอดีกับการใช้งาน",
      C: "เพิ่มความปลอดภัยด้วยการเข้ารหัส",
      D: "ป้องกันไวรัสเครือข่าย"
    },
    correctAnswer: "B",
    explanation: "VLSM อนุญาตให้เราแบ่ง Subnet ที่มีขนาด (Prefix length) ไม่เท่ากันได้ ทำให้ไม่เปลือง IP Address สำหรับวงที่มี Host น้อยๆ (เช่นวง WAN เชื่อม Router ใช้แค่ /30)"
  },
  // --- หมวด: VLAN & DHCP ---
  {
    id: 20,
    question: "VLAN ช่วยแก้ปัญหาหรือเพิ่มประสิทธิภาพเครือข่ายในเรื่องใด?",
    options: {
      A: "เพิ่มความเร็วในการโอนไฟล์",
      B: "ลดขนาดของ Broadcast Domain และแบ่งกลุ่มตามโครงสร้างองค์กร",
      C: "เพิ่มจำนวน IP Address ให้มากขึ้น",
      D: "ทำให้ Switch ทำหน้าที่เป็น Router"
    },
    correctAnswer: "B",
    explanation: "VLAN (Virtual LAN) คือการจำลองสวิตช์ 1 ตัวให้เสมือนเป็นสวิตช์หลายตัว เพื่อแยก Broadcast Domain และแยกแผนกต่างๆ ออกจากกัน"
  },
  {
    id: 21,
    question: "การที่ Switch จะส่งข้อมูลที่มีมากกว่า 1 VLAN ผ่านสายแลนเส้นเดียวกันได้ ต้องทำพอร์ตนั้นให้เป็นโหมดใด?",
    options: {
      A: "Access Port",
      B: "Trunk Port",
      C: "Route Port",
      D: "Span Port"
    },
    correctAnswer: "B",
    explanation: "Trunk Port คือพอร์ตที่อนุญาตให้หลาย VLAN วิ่งผ่านได้ โดยจะมีการแปะป้าย (VLAN Tagging 802.1Q) เพื่อบอกว่าแพ็กเก็ตนี้มาจาก VLAN ไหน"
  },
  {
    id: 22,
    question: "กระบวนการขอ IP อัตโนมัติจาก DHCP Server (IPv4) เรียกว่าอะไร?",
    options: {
      A: "SLAAC",
      B: "DORA",
      C: "ARP",
      D: "ICMP"
    },
    correctAnswer: "B",
    explanation: "DORA ย่อมาจาก Discover, Offer, Request, Acknowledge ซึ่งเป็น 4 ขั้นตอนที่ Client ใช้คุยกับ DHCP Server เพื่อขอ IP"
  },
  // --- หมวด: IPv6 ---
  {
    id: 23,
    question: "IPv6 Address มีความยาวทั้งหมดกี่บิต?",
    options: {
      A: "32 บิต",
      B: "64 บิต",
      C: "128 บิต",
      D: "256 บิต"
    },
    correctAnswer: "C",
    explanation: "IPv6 ถูกออกแบบมาเพื่อแก้ปัญหา IP หมด โดยมีขนาดใหญ่ถึง 128 บิต เขียนในรูปเลขฐาน 16 จำนวน 8 ชุด"
  },
  {
    id: 24,
    question: "IPv6 ที่ขึ้นต้นด้วย 2000::/3 จัดเป็น IP ประเภทใด?",
    options: {
      A: "Link-Local",
      B: "Loopback",
      C: "Multicast",
      D: "Global Unicast Address (GUA)"
    },
    correctAnswer: "D",
    explanation: "GUA คือ IP สาธารณะ (Public IP) ในโลกของ IPv6 ที่สามารถออกอินเทอร์เน็ตได้ ปัจจุบัน IANA จ่าย IP ในช่วง 2000::/3 ให้ใช้งาน"
  },
  {
    id: 25,
    question: "IPv6 ที่ขึ้นต้นด้วย fe80:: จัดเป็น IP ประเภทใด?",
    options: {
      A: "Link-Local",
      B: "Global Unicast",
      C: "Anycast",
      D: "Unique Local"
    },
    correctAnswer: "A",
    explanation: "Link-Local Address (fe80::/10) เป็น IP ที่อุปกรณ์ IPv6 ทุกตัวต้องมีโดยอัตโนมัติ ใช้สำหรับคุยกันเองในวง LAN เดียวกันเท่านั้น (ออก Router ไม่ได้)"
  },
  {
    id: 26,
    question: "SLAAC (Stateless Address Autoconfiguration) ใน IPv6 คืออะไร?",
    options: {
      A: "ระบบความปลอดภัยของ IPv6",
      B: "การที่อุปกรณ์สามารถสร้าง IPv6 GUA ขึ้นมาใช้งานได้เองโดยไม่ต้องพึ่งพา DHCP Server",
      C: "การแปลง IPv4 เป็น IPv6",
      D: "โปรโตคอลสำหรับทำ Routing"
    },
    correctAnswer: "B",
    explanation: "SLAAC อนุญาตให้ Client ฟังข้อมูล Prefix จาก Router (RA Message) แล้วเอามาผสมกับ MAC Address ของตัวเองสร้างเป็น IPv6 สมบูรณ์พร้อมใช้ออกเน็ตได้เลย"
  },
  // --- หมวด: Routing ---
  {
    id: 27,
    question: "กฎการตัดสินใจเลือกเส้นทางของ Router หากมีหลายเส้นทางที่ไปปลายทางเดียวกันได้ คือข้อใด?",
    options: {
      A: "Shortest Path First",
      B: "Longest Prefix Match",
      C: "Highest IP Address",
      D: "Lowest MAC Address"
    },
    correctAnswer: "B",
    explanation: "Router จะใช้กฎ Longest Prefix Match เสมอ นั่นคือเลือกเส้นทางที่มี Subnet Mask ระบุเจาะจงที่สุด (ตัวเลข / มากที่สุด) เช่น เลือก /24 แทนที่จะไปทาง /16"
  },
  {
    id: 28,
    question: "Default Route ของ IPv4 (ทางออกครอบจักรวาล) เขียนด้วย Network Address ใด?",
    options: {
      A: "255.255.255.255 0.0.0.0",
      B: "0.0.0.0 255.255.255.255",
      C: "0.0.0.0 0.0.0.0",
      D: "127.0.0.1 255.0.0.0"
    },
    correctAnswer: "C",
    explanation: "0.0.0.0 0.0.0.0 (หรือ 0.0.0.0/0) ใช้เป็น Default Route หมายความว่า 'ถ้าหาเป้าหมายอื่นใน Routing Table ไม่เจอเลย ให้ส่งมาทางนี้'"
  },
  {
    id: 29,
    question: "ข้อใดคือรูปแบบ Default Route ของ IPv6?",
    options: {
      A: "::/0",
      B: "0:0:0:0::/128",
      C: "ffff::/16",
      D: "2000::/3"
    },
    correctAnswer: "A",
    explanation: "::/0 คือตัวแทนของ Default Route ในโลกของ IPv6 มีความหมายเทียบเท่ากับ 0.0.0.0/0 ใน IPv4"
  },
  {
    id: 30,
    question: "โปรโตคอลใดที่จัดเป็น Dynamic Routing Protocol?",
    options: {
      A: "HTTP, FTP",
      B: "TCP, UDP",
      C: "OSPF, EIGRP",
      D: "ARP, ICMP"
    },
    correctAnswer: "C",
    explanation: "OSPF และ EIGRP เป็นโปรโตคอลที่ให้เร้าเตอร์คุยและแลกเปลี่ยนข้อมูลเส้นทางกันเองโดยอัตโนมัติ (Dynamic Routing)"
  },
  // --- หมวด: Transport Layer (TCP/UDP) ---
  {
    id: 31,
    question: "ข้อใดคือคุณสมบัติหลักของโปรโตคอล TCP?",
    options: {
      A: "รวดเร็ว ข้อมูลหายไม่เป็นไร",
      B: "ไม่มีการสร้าง Connection ล่วงหน้า",
      C: "Reliable, ยืนยันการรับของ (ACK), และมีการส่งซ้ำเมื่อข้อมูลหาย",
      D: "ใช้สำหรับการ Live Stream เป็นหลัก"
    },
    correctAnswer: "C",
    explanation: "TCP เป็นโปรโตคอลแบบ Connection-oriented เน้นความชัวร์ 100% ข้อมูลต้องถึงครบเรียงลำดับถูกต้อง"
  },
  {
    id: 32,
    question: "ขั้นตอนการจับมือ 3-Way Handshake ของ TCP เรียงลำดับอย่างไร?",
    options: {
      A: "ACK -> SYN -> SYN-ACK",
      B: "SYN -> SYN-ACK -> ACK",
      C: "SYN -> ACK -> FIN",
      D: "FIN -> ACK -> SYN"
    },
    correctAnswer: "B",
    explanation: "ฝั่งเริ่มส่ง SYN (ขอคุยด้วย), ปลายทางตอบ SYN-ACK (ได้เลย พร้อมแล้ว), ต้นทางตอบกลับ ACK (รับทราบ เริ่มส่งข้อมูล)"
  },
  {
    id: 33,
    question: "โปรโตคอล UDP เหมาะสมกับแอปพลิเคชันประเภทใดมากที่สุด?",
    options: {
      A: "การโอนเงินผ่านธนาคาร",
      B: "การส่งอีเมล (Email)",
      C: "วิดีโอคอล หรือ Live Streaming",
      D: "การดาวน์โหลดไฟล์ขนาดใหญ่"
    },
    correctAnswer: "C",
    explanation: "UDP ส่งข้อมูลเร็ว ไม่มีการรอ ACK และไม่ส่งซ้ำ จึงเหมาะกับข้อมูลแบบ Real-time ที่ถ้าหล่นหายบ้างก็ข้ามไปได้เลย (เช่น ภาพกระตุกเล็กน้อย)"
  },
  {
    id: 34,
    question: "Well-Known Port Number สำหรับ HTTP (เว็บปกติ) และ HTTPS (เว็บเข้ารหัส) คือพอร์ตใดตามลำดับ?",
    options: {
      A: "20 และ 21",
      B: "80 และ 443",
      C: "22 และ 23",
      D: "53 และ 67"
    },
    correctAnswer: "B",
    explanation: "เว็บไซต์ทั่วไปใช้พอร์ต 80 (HTTP) และเว็บที่มีแม่กุญแจความปลอดภัยจะใช้พอร์ต 443 (HTTPS)"
  },
  // --- หมวด: Application Layer ---
  {
    id: 35,
    question: "โปรโตคอล FTP ใช้ Port Number คู่ใดในการทำงาน?",
    options: {
      A: "Port 20 (Data) และ 21 (Control)",
      B: "Port 22 (Data) และ 23 (Control)",
      C: "Port 80 (Data) และ 443 (Control)",
      D: "Port 53 (Data) และ 67 (Control)"
    },
    correctAnswer: "A",
    explanation: "FTP แปลกกว่าชาวบ้านเพราะใช้ 2 พอร์ตพร้อมกัน คือ 21 สำหรับล็อกอินและส่งคำสั่ง ส่วน 20 เอาไว้ใช้ขนส่งไฟล์จริง"
  },
  {
    id: 36,
    question: "DNS (Domain Name System) ทำหน้าที่อะไรในเครือข่าย?",
    options: {
      A: "แจก IP ให้เครื่องลูกข่าย",
      B: "เข้ารหัสข้อมูลเว็บไซต์",
      C: "แปลงชื่อโดเมน (เช่น google.com) ให้เป็น IP Address",
      D: "ค้นหา MAC Address ของเราเตอร์"
    },
    correctAnswer: "C",
    explanation: "DNS เปรียบเสมือนสมุดโทรศัพท์ของโลกอินเทอร์เน็ต ที่ช่วยเราไม่ต้องจำตัวเลข IP ยาวๆ"
  },
  {
    id: 37,
    question: "เมื่อเราพิมพ์ URL ในเบราว์เซอร์ เบราว์เซอร์จะส่งข้อความประเภทใดไปหา Web Server เพื่อขอหน้าเว็บ?",
    options: {
      A: "POST Request",
      B: "GET Request",
      C: "PULL Request",
      D: "SYNC Request"
    },
    correctAnswer: "B",
    explanation: "HTTP GET Request เป็นคำสั่งมาตรฐานที่เบราว์เซอร์ใช้เพื่อ 'ขอดึง' ไฟล์ HTML, รูปภาพ จากเซิร์ฟเวอร์มาแสดงผล"
  },
  {
    id: 38,
    question: "โปรโตคอล SMB (Server Message Block) มีไว้ใช้ทำอะไรในเครือข่ายองค์กร?",
    options: {
      A: "แปลชื่อเว็บเป็น IP",
      B: "ส่งอีเมลระหว่างเซิร์ฟเวอร์",
      C: "แชร์โฟลเดอร์และปริ้นเตอร์ในวงแลน (Windows File Sharing)",
      D: "ควบคุมเร้าเตอร์ระยะไกล"
    },
    correctAnswer: "C",
    explanation: "SMB คือโปรโตคอลที่ทำให้เราเปิดไดรฟ์แชร์ของบริษัทหรือแชร์ปริ้นเตอร์ให้เพื่อนร่วมงานได้ โดยสร้าง connection ระยะยาว"
  },
  {
    id: 39,
    question: "Layer ใดใน OSI Model ที่ทำหน้าที่บีบอัดข้อมูลและเข้ารหัสข้อมูล (Encryption)?",
    options: {
      A: "Application Layer",
      B: "Presentation Layer",
      C: "Session Layer",
      D: "Transport Layer"
    },
    correctAnswer: "B",
    explanation: "Presentation Layer (Layer 6) ดูแลเรื่อง Format (เช่นแปลงเป็น JPG), การบีบอัด (Compression) และการเข้ารหัสลับ (Encryption)"
  },
  {
    id: 40,
    question: "Layer ใดใน OSI Model ที่มีหน้าที่รักษาหน้าต่างการเชื่อมต่อ (Dialogs) ระหว่างแอปพลิเคชัน?",
    options: {
      A: "Application Layer",
      B: "Presentation Layer",
      C: "Session Layer",
      D: "Transport Layer"
    },
    correctAnswer: "C",
    explanation: "Session Layer (Layer 5) คอยดูแลการ สร้าง-รักษา-ทำลาย การเชื่อมต่อระหว่างต้นทางและปลายทาง"
  },
  // --- หมวด: General Network Concepts Review ---
  {
    id: 41,
    question: "การทำ NAT (Network Address Translation) มีจุดประสงค์หลักเพื่ออะไร?",
    options: {
      A: "เพิ่มความเร็วอินเทอร์เน็ต",
      B: "แปลง Private IP ของเครื่องในบ้านให้เป็น Public IP เพื่อออกอินเทอร์เน็ต",
      C: "แจก IP ให้มือถืออัตโนมัติ",
      D: "ป้องกันการถูกแฮ็กจากภายใน"
    },
    correctAnswer: "B",
    explanation: "เพราะ Public IP IPv4 มีจำกัด เราจึงต้องใช้ Private IP ในบ้าน (192.168.x.x) แล้วให้ Router ทำ NAT แปลงเป็น Public IP ตัวเดียวออกเน็ต"
  },
  {
    id: 42,
    question: "หากเราเตอร์ได้รับแพ็กเก็ตที่เป้าหมายเป็น IP 10.1.1.5 แล้วหาเส้นทางใน Routing table ไม่เจอเลย และไม่มี Default route ด้วย เราเตอร์จะทำอย่างไร?",
    options: {
      A: "ส่ง Broadcast ไปทุกพอร์ต",
      B: "ส่งกลับไปหาต้นทาง",
      C: "Drop (ทิ้ง) แพ็กเก็ตนั้นทันที",
      D: "เก็บไว้ใน Memory จนกว่าจะหาเจอ"
    },
    correctAnswer: "C",
    explanation: "Router ไม่เคย Broadcast แพ็กเก็ตที่ไม่รู้จัก หากหาทางออกไม่ได้ มันจะทิ้ง (Drop) แพ็กเก็ตนั้นทันที (อาจส่ง ICMP Unreachable บอกต้นทาง)"
  },
  {
    id: 43,
    question: "ถ้าคอมพิวเตอร์ A มี IP เป็น 192.168.1.10 /24 และต้องการคุยกับ 192.168.1.250 /24 คอมฯ A ต้องใช้ Default Gateway หรือไม่?",
    options: {
      A: "ต้องใช้ เพราะ IP เลขลงท้ายห่างกันมาก",
      B: "ไม่ต้องใช้ เพราะอยู่ใน Subnet เดียวกัน",
      C: "ต้องใช้ เสมอในทุกกรณี",
      D: "ขึ้นอยู่กับรุ่นของ Switch"
    },
    correctAnswer: "B",
    explanation: "การคุยกับเครื่องใน Subnet เดียวกัน ข้อมูลจะวิ่งผ่าน Switch ไปตรงๆ เลย (โดยใช้ ARP หา MAC) ไม่ต้องผ่าน Router (Gateway) ครับ"
  },
  {
    id: 44,
    question: "พอร์ตที่ถูกจัดสรรให้แอปพลิเคชันสุ่มใช้งานชั่วคราวฝั่ง Client (Dynamic Ports) อยู่ในช่วงหมายเลขใด?",
    options: {
      A: "0 - 1023",
      B: "1024 - 49151",
      C: "49152 - 65535",
      D: "1 - 80"
    },
    correctAnswer: "C",
    explanation: "Dynamic หรือ Ephemeral Ports คือพอร์ตเบอร์สูง (49152 - 65535) ที่ OS ของเราสุ่มขึ้นมาใช้เป็น Source Port เพื่อเปิดเว็บหรือโหลดแอปชั่วคราว"
  },
  {
    id: 45,
    question: "DHCP Message ที่ Client ส่งเพื่อตอบตกลงรับ IP ที่ Server เสนอให้ เรียกว่าข้อความใด?",
    options: {
      A: "DHCP Discover",
      B: "DHCP Offer",
      C: "DHCP Request",
      D: "DHCP ACK"
    },
    correctAnswer: "C",
    explanation: "D-O-R-A: ขั้นตอนที่ 3 คือ Request เป็นการส่งกลับไปยืนยันกับ Server ว่า 'ตกลง ฉันขอใช้ IP ที่คุณเสนอ(Offer) มาให้นะ'"
  },
  {
    id: 46,
    question: "Port 22 เป็นของบริการใด?",
    options: {
      A: "Telnet",
      B: "SSH",
      C: "FTP",
      D: "SMTP"
    },
    correctAnswer: "B",
    explanation: "SSH (Secure Shell) ใช้พอร์ต 22 เป็นบริการ Remote เข้าไปคอนฟิกอุปกรณ์เครือข่ายที่มีการเข้ารหัสข้อมูลปลอดภัยกว่า Telnet (Port 23)"
  },
  {
    id: 47,
    question: "อุปกรณ์ใดทำงานที่ Layer 1 (Physical) ของ OSI Model และทำหน้าที่ขยายสัญญาณแต่แยก Broadcast/Collision Domain ไม่ได้?",
    options: {
      A: "Router",
      B: "Switch",
      C: "Hub",
      D: "Bridge"
    },
    correctAnswer: "C",
    explanation: "Hub เป็นอุปกรณ์รุ่นเก่าที่ทำงานอยู่แค่ระดับสัญญาณไฟฟ้า (Layer 1) เมื่อรับข้อมูลมา 1 พอร์ต จะสะท้อน(Flood) ออกไปทุกพอร์ตเสมอ"
  },
  {
    id: 48,
    question: "การสื่อสารแบบใดที่ส่งข้อมูลจากต้นทาง 1 เครื่อง ไปยังผู้รับ 'บางกลุ่ม' ในเครือข่ายเท่านั้น?",
    options: {
      A: "Unicast",
      B: "Broadcast",
      C: "Multicast",
      D: "Anycast"
    },
    correctAnswer: "C",
    explanation: "Multicast คือการส่งแบบ 1-to-Many (เฉพาะกลุ่มที่สนใจ) แตกต่างจาก Broadcast ที่บังคับส่งให้ทุกคน (1-to-All) และ Unicast คือส่งหาคนเดียว (1-to-1)"
  },
  {
    id: 49,
    question: "โปรโตคอลใดใช้แปลกชื่อโดเมนระดับบน (Top-Level Domain) เช่น .com หรือ .org ?",
    options: {
      A: "DNS",
      B: "HTTP",
      C: "DHCP",
      D: "NAT"
    },
    correctAnswer: "A",
    explanation: "DNS ทำงานแบบลำดับชั้น (Hierarchy) โดยมีระดับบนสุด (Root), TLD (.com, .org) และ Second-level domain (google, cisco)"
  },
  // --- หมวด: Access Control List (ACL) - อ้างอิงจาก PDF ล้วน ---
  {
    id: 50,
    question: "Standard ACL ควรนำไปวางไว้ที่ใดให้มีประสิทธิภาพที่สุด? (ข้อสอบ PDF 50)",
    options: {
      A: "ใกล้ Source (ต้นทาง)",
      B: "ใกล้ NAT Router",
      C: "ใกล้ Destination (ปลายทาง)",
      D: "วางบน Switch"
    },
    correctAnswer: "C",
    explanation: "Standard ACL กรองได้แค่ Source IP เท่านั้น หากเอาไปวางใกล้ต้นทาง อาจจะไปบล็อกทราฟฟิกอื่นๆ ที่ไม่เกี่ยวข้องด้วย จึงต้องนำไปวาง 'ใกล้ปลายทาง' ให้มากที่สุด"
  },
  {
    id: 51,
    question: "ข้อดีของ Named ACL คืออะไร? (ข้อสอบ PDF 51)",
    options: {
      A: "ใช้ CPU น้อย",
      B: "อ่านง่าย และสามารถแก้ไขเฉพาะบรรทัดได้สะดวก",
      C: "ใช้ได้เฉพาะ IPv6",
      D: "ใช้กับ VLAN เท่านั้น"
    },
    correctAnswer: "B",
    explanation: "Named ACL ยอมให้เราตั้งชื่อแทนตัวเลข (เช่น ip access-list standard BLOCK_LAN) ทำให้สื่อความหมาย และสามารถแทรกหรือลบบรรทัด (ACE) ได้ง่าย"
  },
  {
    id: 52,
    question: "IPv6 ACL ใช้คำสั่งเริ่มต้นในการสร้างคืออะไร? (ข้อสอบ PDF 52)",
    options: {
      A: "ip acl NAME",
      B: "router ipv6-acl",
      C: "access-list ipv6 NAME",
      D: "ipv6 access-list NAME"
    },
    correctAnswer: "D",
    explanation: "ในโลกของ IPv6 จะไม่มี Numbered ACL แล้ว บังคับใช้ Named ACL เสมอ โดยเริ่มด้วยคำสั่ง ipv6 access-list ตามด้วยชื่อ"
  },
  {
    id: 53,
    question: "คำสั่งตรวจสอบว่ามีการประยุกต์ใช้ ACL ไว้บน Interface หรือไม่ คือคำสั่งใด? (ข้อสอบ PDF 53)",
    options: {
      A: "show access-lists",
      B: "show ip interface",
      C: "show running-config",
      D: "ทั้ง B และ C"
    },
    correctAnswer: "D",
    explanation: "show access-lists จะดูแค่กฎ แต่จะไม่รู้ว่าผูกกับพอร์ตไหน ถ้าจะดูว่าผูกกับพอร์ตไหน ต้องดูที่ show running-config หรือ show ip interface"
  },
  {
    id: 54,
    question: "หากมี ACL: 1. deny icmp any any และ 2. permit ip any any ผลลัพธ์คือ? (ข้อสอบ PDF 54)",
    options: {
      A: "Block ทุก traffic",
      B: "Permit ทั้งหมด",
      C: "Block กิจกรรม ping แต่ allow การใช้งานอื่นๆ",
      D: "Permit เฉพาะ ICMP"
    },
    correctAnswer: "C",
    explanation: "ACL อ่านจาก 'บนลงล่าง' ข้อแรกสกัดกั้น ICMP (เช่น ping) ไปแล้ว จากนั้นข้อสองบอกให้อนุญาต IP ทั้งหมดที่เหลือ (เช่น web, ftp) ให้ผ่านได้"
  },
  {
    id: 55,
    question: "Reflexive ACL มีคุณสมบัติเด่นคืออะไร? (ข้อสอบ PDF 55)",
    options: {
      A: "Stateless",
      B: "ใช้กับ VLAN เท่านั้น",
      C: "Stateful/connection-based",
      D: "ใช้ IPv6 เท่านั้น"
    },
    correctAnswer: "C",
    explanation: "Reflexive ACL สามารถ 'จำ' session ได้ (Stateful) โดยจะอนุญาตให้ทราฟฟิกขาขากลับผ่านได้อัตโนมัติก็ต่อเมื่อมีทราฟฟิกขาออกริเริ่มไปก่อนเท่านั้น"
  },
  {
    id: 56,
    question: "Dynamic ACL ต้องอาศัยสิ่งใดเพื่ออนุญาตให้เข้าถึงเครือข่าย? (ข้อสอบ PDF 56)",
    options: {
      A: "NAT",
      B: "OSPF",
      C: "VLAN",
      D: "Authentication เช่น การทำ Telnet login"
    },
    correctAnswer: "D",
    explanation: "Dynamic ACL (หรือ Lock-and-Key ACL) จะอนุญาตการเข้าถึงชั่วคราว ก็ต่อเมื่อผู้ใช้ต้องทำการยืนยันตัวตน (Authentication) ผ่านสำเร็จก่อน"
  },
  {
    id: 57,
    question: "คำสั่ง ACL แบบที่มีคีย์เวิร์ด 'established' ใช้เพื่อจุดประสงค์ใด? (ข้อสอบ PDF 57)",
    options: {
      A: "Block ทุก connection",
      B: "อนุญาต UDP เท่านั้น",
      C: "อนุญาตทราฟฟิก TCP ขากลับ เฉพาะที่เริ่มส่งจากภายในเครือข่ายเท่านั้น",
      D: "Block ICMP"
    },
    correctAnswer: "C",
    explanation: "คีย์เวิร์ด established ใน Extended ACL จะตรวจเช็คบิต ACK/RST ของ TCP ว่ามีการคุยกันมาก่อนหน้านี้หรือไม่ ป้องกันแฮกเกอร์ริเริ่มส่งจากข้างนอกเข้ามา"
  },
  {
    id: 58,
    question: "คำสั่งลบการใช้งาน ACL ออกจาก Interface คือคำสั่งใด? (ข้อสอบ PDF 58)",
    options: {
      A: "clear access-list",
      B: "remove acl",
      C: "no ip access-group",
      D: "delete access-list"
    },
    correctAnswer: "C",
    explanation: "การนำ ACL เข้าไปผูกกับพอร์ตใช้คำสั่ง 'ip access-group [เลข/ชื่อ] [in/out]' ดังนั้นการยกเลิกคือการใส่คำว่า 'no' นำหน้าคำสั่งเดิมครับ"
  },
  {
    id: 59,
    question: "Extended ACL ควรนำไปวางไว้ที่ใดให้มีประสิทธิภาพที่สุด?",
    options: {
      A: "ใกล้ Source (ต้นทาง) ให้มากที่สุด",
      B: "ใกล้ Destination (ปลายทาง) ให้มากที่สุด",
      C: "กึ่งกลางเครือข่าย",
      D: "บน Default Gateway"
    },
    correctAnswer: "A",
    explanation: "เพราะ Extended ACL ระบุได้ทั้ง Source และ Destination เราจึงควรบล็อกมันตั้งแต่เนิ่นๆ (ใกล้ Source) เพื่อไม่ให้เปลืองแบนด์วิดท์ไปฟรีๆ บนเครือข่าย"
  },
  {
    id: 60,
    question: "กฎที่ซ่อนอยู่บรรทัดสุดท้ายของ Access Control List ทุกตัว (หากเราไม่พิมพ์คำสั่ง permit เอาไว้) คืออะไร?",
    options: {
      A: "Implicit Permit All (อนุญาตทั้งหมด)",
      B: "Implicit Deny All (ปฏิเสธทราฟฟิกที่เหลือทั้งหมด)",
      C: "ส่งไปยัง Default Gateway",
      D: "บันทึกลง Syslog"
    },
    correctAnswer: "B",
    explanation: "กฏข้อสำคัญของ ACL! หากไม่มีบรรทัดไหนเลยที่ Match กับข้อมูล Router จะนำไปชนกับกฎบรรทัดสุดท้ายที่มองไม่เห็นคือ 'deny any' และดรอปข้อมูลทิ้งทันที!"
  }
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentCard = flashcardsData[currentIndex];
  const isCorrect = selectedOption === currentCard.correctAnswer;

  const handleOptionClick = (key) => {
    if (showExplanation) return; 
    setSelectedOption(key);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < flashcardsData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(null);
      setShowExplanation(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const progressPercentage = ((currentIndex + 1) / flashcardsData.length) * 100;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-10 px-4 font-sans text-slate-800">
      
      {/* Header & Progress */}
      <div className="w-full max-w-3xl mb-8">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-2">Network Mega Flashcards (60 ข้อ)</h1>
        <p className="text-center text-slate-500 mb-6">ทบทวนเนื้อหาแบบเจาะลึก พร้อมลุยสอบ Final! 🚀</p>
        
        <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
          <span>ข้อที่ {currentIndex + 1} จาก {flashcardsData.length}</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-in-out" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Flashcard Container */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden min-h-[450px] flex flex-col transition-all duration-300">
        
        {/* Question Section */}
        <div className="p-8 pb-6 border-b border-slate-100 flex-grow">
          <h2 className="text-xl font-semibold leading-relaxed text-slate-800 mb-6">
            <span className="text-indigo-500 mr-2 text-2xl font-bold">Q{currentCard.id}:</span> 
            {currentCard.question}
          </h2>

          <div className="space-y-3">
            {Object.entries(currentCard.options).map(([key, value]) => {
              let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center ";
              
              if (!showExplanation) {
                btnClass += "border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer text-slate-600";
              } else {
                btnClass += "cursor-default ";
                if (key === currentCard.correctAnswer) {
                  btnClass += "border-emerald-500 bg-emerald-50 text-emerald-800 font-medium";
                } else if (key === selectedOption && !isCorrect) {
                  btnClass += "border-rose-500 bg-rose-50 text-rose-800";
                } else {
                  btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={key}
                  onClick={() => handleOptionClick(key)}
                  className={btnClass}
                  disabled={showExplanation}
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200 mr-4 font-bold text-slate-500 flex-shrink-0">
                    {key}
                  </span>
                  <span className="flex-grow">{value}</span>
                  
                  {showExplanation && key === currentCard.correctAnswer && (
                    <CheckCircle className="text-emerald-500 ml-2" size={24} />
                  )}
                  {showExplanation && key === selectedOption && !isCorrect && (
                    <XCircle className="text-rose-500 ml-2" size={24} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Answer & Explanation Section */}
        {showExplanation && (
          <div className={`p-6 bg-slate-50 border-t border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500`}>
            <div className="flex items-start">
              <div className="mr-4 mt-1">
                {isCorrect ? (
                  <div className="bg-emerald-100 p-2 rounded-full">
                    <CheckCircle className="text-emerald-600" size={28} />
                  </div>
                ) : (
                  <div className="bg-rose-100 p-2 rounded-full">
                    <XCircle className="text-rose-600" size={28} />
                  </div>
                )}
              </div>
              <div>
                <h3 className={`font-bold text-lg mb-2 ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {isCorrect ? 'ถูกต้องครับ! ยอดเยี่ยมมาก 🎉' : 'อ๊ะ! ยังไม่ถูกนะครับ ไม่เป็นไรมาดูเฉลยกัน 💡'}
                </h3>
                <p className="text-slate-600 leading-relaxed text-[15px]">
                  <span className="font-semibold text-slate-700">คำอธิบาย: </span> 
                  {currentCard.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="w-full max-w-3xl mt-8 flex justify-between items-center px-2">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`flex items-center px-5 py-3 rounded-lg font-medium transition-colors ${
            currentIndex === 0 
              ? 'text-slate-400 bg-slate-200 cursor-not-allowed' 
              : 'text-slate-700 bg-white shadow-md hover:bg-slate-50 hover:text-indigo-600'
          }`}
        >
          <ArrowLeft size={20} className="mr-2" /> ข้อก่อนหน้า
        </button>

        {currentIndex === flashcardsData.length - 1 && showExplanation ? (
           <button
           onClick={handleReset}
           className="flex items-center px-6 py-3 rounded-lg font-medium text-white bg-indigo-600 shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all"
         >
           <RotateCcw size={20} className="mr-2" /> เริ่มทำใหม่ตั้งแต่ต้น
         </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!showExplanation}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
              !showExplanation 
                ? 'text-slate-400 bg-slate-200 cursor-not-allowed opacity-50' 
                : 'text-white bg-indigo-600 shadow-md hover:bg-indigo-700 hover:shadow-lg'
            }`}
          >
            ข้อต่อไป <ArrowRight size={20} className="ml-2" />
          </button>
        )}
      </div>

    </div>
  );
}
