// ---------- DATA MODELS ----------

const devices = [
  // LAYER 1 DEVICES
  {
    id: "hub",
    name: "Hub",
    layer: "Layer 1",
    category: "core",
    icon: "H",
    iconLabel: "Multiport hub illustration",
    short: "Legacy multiport repeater that broadcasts all traffic to every connected device.",
    description:
      "A hub is a simple multiport repeater that operates at the Physical Layer. It regenerates electrical signals and sends them out of all other ports. Hubs were common in early Ethernet networks but are now almost entirely replaced by switches.",
    how:
      "When a device transmits, the hub takes the incoming electrical signal and repeats it out of all other ports. There is no understanding of frames, MAC addresses, or traffic direction. Every device on the hub shares a single collision domain and must use half‑duplex access.",
    components: [
      "Backplane bus carrying electrical signals between ports",
      "Multiple RJ45 ports",
      "Power circuitry and simple signal regeneration logic",
      "LED indicators for power and link/activity"
    ],
    usage:
      "Small early Ethernet networks, labs demonstrating collisions, and some very simple low‑cost legacy equipment. Practically obsolete in production networks.",
    advantages: [
      "Very simple and cheap",
      "Shows basic Ethernet signaling for education",
      "No configuration required"
    ],
    limitations: [
      "No MAC learning or intelligent forwarding",
      "All ports share the same collision and broadcast domain",
      "Extremely inefficient and insecure compared with switches",
      "Limited speeds, usually 10 or 100 Mbps"
    ],
    example:
      "A training lab where you demonstrate collisions with multiple PCs connected to a shared 10 Mbps hub.",
    tips:
      "Remember: hubs repeat bits, switches forward frames. On exams, hubs are always Layer 1 with no MAC awareness."
  },
  {
    id: "repeater",
    name: "Repeater",
    layer: "Layer 1",
    category: "core",
    icon: "R",
    iconLabel: "Simple repeater block",
    short: "Boosts and regenerates signals to extend the physical reach of a link.",
    description:
      "A repeater is a Layer 1 device that takes a weak or distorted signal and regenerates it into a clean copy. It effectively extends the maximum cable length by refreshing the signal.",
    how:
      "The repeater receives an incoming bitstream, amplifies and reshapes the signal back to acceptable electrical or optical levels, and then sends it out the other side. It does not look at frames or MAC addresses.",
    components: [
      "Two physical interfaces (in/out)",
      "Signal conditioning and amplification circuitry",
      "Power supply"
    ],
    usage:
      "Used to extend cable runs in older Ethernet or fiber systems and to overcome attenuation on long copper links. Today, often integrated into media converters or repeaters inside wireless access points.",
    advantages: [
      "Extends the reach of a physical medium",
      "Simple operation with no configuration",
      "Can improve signal quality on long runs"
    ],
    limitations: [
      "Does not reduce collisions or segment networks",
      "Cannot filter or prioritize traffic",
      "Still part of the same collision domain"
    ],
    example:
      "An Ethernet repeater placed mid‑span on a long copper run in a warehouse to reach a far corner device.",
    tips:
      "Think of repeaters as pure Physical Layer helpers: they regenerate, but never interpret, data."
  },
  {
    id: "modem",
    name: "Modem",
    layer: "Layer 1",
    category: "core",
    icon: "M",
    iconLabel: "Modem front panel",
    short: "Converts between ISP line signals and digital Ethernet frames.",
    description:
      "A modem (modulator/demodulator) converts digital data from your network into the analog or line‑coded signals used by the ISP over DSL, cable, or other media. Many home gateways combine modem and router in one box.",
    how:
      "On the upstream side, the modem takes Ethernet frames from a router, modulates them into the signaling format required on the WAN (e.g., QAM for cable) and transmits them. On the downstream side, it demodulates ISP signals back into digital frames and passes them to the router.",
    components: [
      "WAN port (coax, DSL pair, fiber ONT interface, etc.)",
      "LAN port(s) for Ethernet",
      "DSP and modulation/demodulation chipset",
      "Power supply and status LEDs"
    ],
    usage:
      "At the edge of residential and small business networks to connect to an ISP. Often provided by the service provider.",
    advantages: [
      "Bridges different physical signaling systems",
      "Often supports diagnostics and line statistics",
      "Required for many consumer internet connections"
    ],
    limitations: [
      "Typically does not provide routing or firewall by itself",
      "Tied to specific service types (e.g., cable vs DSL)",
      "Usually controlled by ISP firmware"
    ],
    example:
      "Cable modem in a home network connecting coax from the wall to the customer’s Wi‑Fi router via Ethernet.",
    tips:
      "On exams, remember: modem is primarily physical/link edge; router is Layer 3 for IP routing."
  },
  {
    id: "media-converter",
    name: "Media Converter",
    layer: "Layer 1",
    category: "core",
    icon: "MC",
    iconLabel: "Copper-to-fiber converter",
    short: "Converts between different physical media, such as copper Ethernet and fiber.",
    description:
      "A media converter connects different Physical Layer types—for example, RJ45 copper Ethernet on one side and fiber optic on the other. It allows you to run fiber where copper distance or interference is a problem.",
    how:
      "The converter receives a bitstream on one interface (e.g., copper RJ45) and simultaneously transmits the same bits on another interface (e.g., fiber SFP). It preserves the frames and MAC addresses exactly as they are.",
    components: [
      "Copper Ethernet port (RJ45)",
      "Fiber interface (fixed fiber or SFP cage)",
      "Signal conversion and timing circuitry",
      "Power and status LEDs"
    ],
    usage:
      "Connecting distant buildings, running backbone links, or adding fiber connectivity to devices that only have copper ports.",
    advantages: [
      "Allows mixing copper and fiber segments",
      "Extends distance without complex configuration",
      "Transparent to higher layers"
    ],
    limitations: [
      "Adds another powered device to manage",
      "Does not provide filtering or security",
      "Single‑purpose; replaced by switches with SFP ports in many designs"
    ],
    example:
      "Using a pair of media converters to connect an office switch to a warehouse switch using fiber over 300 meters.",
    tips:
      "Media converters are a classic Layer 1 tool: they convert media but do not change frame contents."
  },
  {
    id: "csu-dsu",
    name: "CSU/DSU",
    layer: "Layer 1",
    category: "core",
    icon: "C/D",
    iconLabel: "CSU/DSU front view",
    short: "Adapts digital leased lines to router interfaces, historically for T1/E1 links.",
    description:
      "A CSU/DSU (Channel Service Unit/Data Service Unit) terminates a digital leased line and presents a router‑friendly interface. It handles line coding, timing, and physical framing on legacy WAN circuits.",
    how:
      "On the telco side, the CSU/DSU synchronizes to the provider’s clock and framing. On the router side, it presents a synchronous serial or similar interface. It passes bits reliably while managing error conditions and loopback tests.",
    components: [
      "Telco line interface (e.g., RJ48 for T1/E1)",
      "Router‑facing interface (serial or Ethernet)",
      "Clocking and line coding circuitry",
      "Status LEDs and diagnostics controls"
    ],
    usage:
      "Legacy leased lines in enterprise WANs and some lab environments that simulate T1/E1 services.",
    advantages: [
      "Provides clocking and framing for digital circuits",
      "Offers diagnostics and loopback features",
      "Separates telco equipment from customer routers"
    ],
    limitations: [
      "Largely superseded by Ethernet‑based and MPLS services",
      "Specialized and often vendor or telco specific"
    ],
    example:
      "A Corporation used a CSU/DSU to connect its HQ router to a telco T1 line before Ethernet WAN became common.",
    tips:
      "Know CSU/DSU conceptually for certification exams, but expect to see mostly Ethernet or VPN in modern designs."
  },
  {
    id: "transceiver",
    name: "Transceiver (SFP/GBIC)",
    layer: "Layer 1",
    category: "core",
    icon: "TX",
    iconLabel: "SFP transceiver module",
    short: "Pluggable module that handles physical signaling, often for fiber or copper.",
    description:
      "A transceiver (like an SFP, SFP+, or GBIC module) converts electrical signals on a switch or router into the optical or copper signals used on the cable. It is a modular Layer 1 interface.",
    how:
      "The switch ASIC sends bits to the transceiver over an internal interface. The transceiver then drives the correct signal on fiber (light pulses) or copper (electrical voltage changes). On receive, it converts back and passes bits to the switch.",
    components: [
      "Electrical host interface that plugs into the switch",
      "Optical or copper PHY circuitry",
      "Laser/LED (for fiber) or line drivers (for copper)",
      "EEPROM with module info and diagnostics"
    ],
    usage:
      "Used in switches and routers with SFP/SFP+ cages to support multiple media types and speeds.",
    advantages: [
      "Modular and hot‑swappable",
      "Supports various distances and fiber types",
      "Allows mixing media types on the same switch"
    ],
    limitations: [
      "Cost adds up across many ports",
      "Must match speed and type with switch and cable",
      "Vendor compatibility issues can appear"
    ],
    example:
      "Using an SFP transceiver to connect a distribution switch to a core switch over single‑mode fiber across a campus.",
    tips:
      "Transceivers are firmly Layer 1; the switch still does MAC learning and switching at Layer 2."
  },
  {
    id: "patch-panel",
    name: "Patch Panel",
    layer: "Layer 1",
    category: "infra",
    icon: "PP",
    iconLabel: "Patch panel with ports",
    short: "Organizes dozens of cables into labeled ports for easy patching and management.",
    description:
      "A patch panel is a passive Layer 1 device used to terminate and organize multiple network cables, usually in a rack. Each horizontal cable from the building terminates on the back of a panel port; the front is patched to switches.",
    how:
      "Cables from wall jacks or floor boxes are punched down to the back of the panel. Short patch cords connect front ports to switch ports. The panel itself does no switching or amplification—it just passes signals through.",
    components: [
      "Front RJ45 jacks or fiber adapters",
      "Rear punch‑down blocks or connectors",
      "Labeling strips and numbering",
      "Metal frame sized for rack mounting"
    ],
    usage:
      "Telecom rooms, network closets, and data centers wherever many cables converge.",
    advantages: [
      "Keeps cabling organized and labeled",
      "Allows re‑patching without disturbing in‑wall cables",
      "Purely passive and reliable"
    ],
    limitations: [
      "No intelligence; must still connect to switches",
      "Requires careful labeling and documentation"
    ],
    example:
      "A 24‑port patch panel in a small office, where each port goes to a different room and is patched to an access switch.",
    tips:
      "In exam diagrams, patch panels are always Layer 1 infrastructure—never confuse them with switches."
  },
  {
    id: "rack",
    name: "Network Rack Components",
    layer: "Layer 1",
    category: "infra",
    icon: "RK",
    iconLabel: "Rack with equipment",
    short: "Physical structure that holds switches, patch panels, cable managers, and power.",
    description:
      "A network rack is the physical frame that holds patch panels, switches, cable managers, and sometimes routers and servers. It is infrastructure, but strongly associated with the Physical Layer.",
    how:
      "The rack provides standard mounting rails and U‑height slots. Devices bolt into the rack; patch panels and cable managers keep cables tidy. Power strips and PDUs supply electricity to devices.",
    components: [
      "Vertical rails with numbered U positions",
      "Cable management bars and rings",
      "Power distribution units (PDUs)",
      "Shelves and blanking panels"
    ],
    usage:
      "Network closets, small server rooms, data centers, and lab environments.",
    advantages: [
      "Keeps hardware organized and accessible",
      "Improves cooling and airflow",
      "Simplifies maintenance and cabling changes"
    ],
    limitations: [
      "Physical space and cost requirements",
      "Needs proper planning for weight and airflow"
    ],
    example:
      "Lab rack holding a top patch panel, mid‑rack access switch, and cable management bars.",
    tips:
      "Remember that OSI Layer 1 includes more than cables: the entire physical environment matters."
  },

  // LAYER 2 DEVICES
  {
    id: "switch",
    name: "Ethernet Switch",
    layer: "Layer 2",
    category: "core",
    icon: "SW",
    iconLabel: "Switch front with ports",
    short: "Intelligent Layer 2 device that forwards frames based on MAC addresses.",
    description:
      "A switch is the workhorse of modern Ethernet LANs. It operates at the Data Link Layer, using MAC addresses to forward frames only to the correct port instead of broadcasting them to all ports like a hub.",
    how:
      "The switch inspects the source MAC address of incoming frames and records which MAC is reachable on which port. When it later receives a frame destined to that MAC, it forwards it out a single port (or a limited set, in case of multicast/broadcast). Unknown destinations are flooded, and entries age out over time.",
    components: [
      "High‑speed switching ASIC and backplane",
      "Multiple Ethernet ports (copper and/or SFP)",
      "MAC address table (CAM) for learned addresses",
      "Console and management interfaces",
      "Power supply and cooling fans"
    ],
    usage:
      "Everywhere: access switches for end devices, distribution and core switches in large networks, and small unmanaged switches for homes and labs.",
    advantages: [
      "Reduces collisions with dedicated collision domains per port",
      "Supports full‑duplex, VLANs, QoS, and security features",
      "Scales to many ports and high throughput"
    ],
    limitations: [
      "Broadcasts and loops still require control protocols (e.g., STP)",
      "Requires design planning for VLANs and trunking in larger networks"
    ],
    example:
      "A 48‑port gigabit access switch in a classroom, connecting PCs, phones, and access points to the campus network.",
    tips:
      "For CCNA: know how switches build MAC tables, handle unknown unicast, and separate collision domains but not broadcast domains (unless VLANs are used)."
  },
  {
    id: "bridge",
    name: "Bridge",
    layer: "Layer 2",
    category: "core",
    icon: "BR",
    iconLabel: "Two-port bridge",
    short: "Legacy device that connects and filters traffic between two LAN segments.",
    description:
      "A bridge is an early Layer 2 device that connects two or more segments while filtering traffic based on MAC addresses. Modern switches are essentially multiport bridges implemented in hardware.",
    how:
      "The bridge learns which MAC addresses reside on each interface. When a frame arrives, it forwards it only if necessary to reach the destination segment. Local traffic stays local, reducing collisions and unnecessary traffic across segments.",
    components: [
      "Two or more LAN interfaces",
      "Software‑based forwarding logic",
      "MAC address and filtering tables"
    ],
    usage:
      "Legacy networks and some specialized transparent bridging scenarios. Conceptually important but usually replaced by switches.",
    advantages: [
      "Segregates collision domains",
      "Reduces unnecessary traffic between segments"
    ],
    limitations: [
      "Fewer ports and slower than ASIC‑based switches",
      "Limited scaling compared with modern switches"
    ],
    example:
      "Connecting an older coaxial Ethernet segment to a newer twisted‑pair segment while filtering traffic.",
    tips:
      "On exams, think of a switch as a multiport bridge. Many bridging concepts apply directly to switches."
  },
  {
    id: "nic",
    name: "Network Interface Card (NIC)",
    layer: "Layer 2",
    category: "interface",
    icon: "NIC",
    iconLabel: "NIC with RJ45 port",
    short: "Interface inside a host that provides MAC address and physical connectivity to the network.",
    description:
      "A NIC is the interface that connects a computer or device to the network. It performs both Layer 1 and Layer 2 functions, but is most associated with Layer 2 because it owns the MAC address used on the network.",
    how:
      "The NIC takes frames from the OS, encapsulates them with preamble and checksums, and sends bits over the cable or radio. It receives incoming frames, checks CRC, and passes valid frames up the stack. It enforces duplex settings and speed negotiation.",
    components: [
      "Physical connector (RJ45, SFP, or antenna interface)",
      "MAC/PHY chipset",
      "Burned‑in MAC address and configuration EEPROM",
      "Status LEDs for link and activity"
    ],
    usage:
      "Every networked PC, server, printer, or IoT device contains at least one NIC.",
    advantages: [
      "Abstracts physical network details from the OS",
      "Can support advanced offload features and VLAN tagging",
      "Provides unique MAC identifiers"
    ],
    limitations: [
      "Failure or misconfiguration can appear as link issues",
      "Older NICs may not support modern speeds or features"
    ],
    example:
      "A 1 Gbps PCIe NIC in a desktop PC connecting it to the access switch.",
    tips:
      "Remember that MAC addresses logically live on the NIC. Even virtual NICs in VMs follow the same principle."
  },
  {
    id: "access-point",
    name: "Wireless Access Point (AP)",
    layer: "Layer 2",
    category: "wireless",
    icon: "AP",
    iconLabel: "Ceiling access point",
    short: "Provides wireless Layer 2 connectivity and bridges Wi‑Fi clients into the wired LAN.",
    description:
      "A wireless access point is a Layer 2 device that speaks 802.11 on the air side and Ethernet on the wired side. It bridges wireless clients into the wired LAN, often tagging traffic with VLANs.",
    how:
      "The AP uses wireless radios to send and receive 802.11 frames. It maps wireless clients and SSIDs to VLANs, then forwards traffic as Ethernet frames into the wired switch. It may be standalone or controller‑based.",
    components: [
      "Wi‑Fi radio(s) and antennas",
      "Ethernet port (often PoE‑powered)",
      "CPU and firmware for management",
      "Status LEDs"
    ],
    usage:
      "Offices, schools, homes, and public spaces provide wireless connectivity to mobile clients.",
    advantages: [
      "Removes the need for Ethernet cabling to every wireless client",
      "Supports roaming and multiple SSIDs",
      "Often supports PoE for simple installation"
    ],
    limitations: [
      "Shared wireless medium with limited throughput per user",
      "More susceptible to interference and signal issues"
    ],
    example:
      "Ceiling‑mounted AP connected by PoE to an access switch, providing campus Wi‑Fi.",
    tips:
      "Do not confuse a pure AP with a wireless router. The AP focuses on bridging at Layer 2."
  },
  {
    id: "l2-managed-switch",
    name: "Managed Layer 2 Switch",
    layer: "Layer 2",
    category: "core",
    icon: "L2",
    iconLabel: "Managed switch with VLANs",
    short: "Enterprise switch with VLANs, STP, QoS, and security features at Layer 2.",
    description:
      "A managed Layer 2 switch provides full Layer 2 features including VLANs, Spanning Tree, port security, QoS, and monitoring. It is configurable via CLI or web UI.",
    how:
      "The switch forwards frames based on MAC addresses and VLAN tags. Admins configure port modes (access, trunk), VLAN membership, STP parameters, and other policies. The control plane runs protocols while the ASIC handles forwarding.",
    components: [
      "Enterprise‑grade switching ASICs",
      "Management CPU and memory",
      "Console and network management ports",
      "Redundant PSUs on higher‑end models"
    ],
    usage:
      "Enterprise access, distribution, and sometimes small core roles in campus networks.",
    advantages: [
      "Fine‑grained control over Layer 2 behavior",
      "Supports segmentation with VLANs",
      "Provides monitoring and security controls"
    ],
    limitations: [
      "More complex to configure than unmanaged switches",
      "Higher cost and learning curve"
    ],
    example:
      "A stack of managed access switches serving classroom and office VLANs, uplinked to a distribution layer.",
    tips:
      "Expect many CCNA questions about VLANs, trunks, and STP on managed switches."
  },
  {
    id: "unmanaged-switch",
    name: "Unmanaged Switch",
    layer: "Layer 2",
    category: "core",
    icon: "UM",
    iconLabel: "Small desktop switch",
    short: "Plug‑and‑play switch that forwards frames but offers no configuration options.",
    description:
      "An unmanaged switch forwards Ethernet frames based on MAC addresses but has no management interface. It is commonly used in small or home offices.",
    how:
      "The internal logic learns MAC addresses and forwards frames exactly like a basic managed switch, but without VLANs or advanced features. All ports share the same broadcast domain.",
    components: [
      "Small switching ASIC",
      "A handful of RJ45 ports",
      "Power input (often external adapter)",
      "Simple LED indicators"
    ],
    usage:
      "Home networks, temporary labs, small offices without complex segmentation needs.",
    advantages: [
      "Very easy to deploy and inexpensive",
      "No configuration required",
      "Still benefits from per‑port collision domains"
    ],
    limitations: [
      "No VLANs, QoS, or security configuration",
      "Difficult to troubleshoot without management visibility"
    ],
    example:
      "An 8‑port unmanaged gigabit switch on a desk connecting a few PCs and a printer.",
    tips:
      "On exam questions, unmanaged switches are good for basic connectivity but cannot implement VLAN‑based designs."
  },

  // Cisco-related devices (Layer 2 focus)
  {
    id: "cisco-unmanaged",
    name: "Cisco Unmanaged Switch",
    layer: "Layer 2",
    category: "cisco",
    icon: "CU",
    iconLabel: "Cisco small business switch",
    short: "Simple Cisco switch aimed at small business and home offices.",
    description:
      "Cisco offers simple, plug‑and‑play unmanaged switches for small networks. They use the same general switching principles but lack the full enterprise feature set.",
    how:
      "They forward frames using MAC learning, but have no CLI or web UI for VLANs or security policies. They are ideal where simplicity is more important than segmentation.",
    components: [
      "Fixed number of RJ45 ports",
      "Basic switching ASIC",
      "External power adapter",
      "Status LEDs"
    ],
    usage:
      "Small businesses, branch offices, home labs where budgets and complexity are low.",
    advantages: [
      "Vendor reliability in a simplified form factor",
      "Easy to drop in with existing gear"
    ],
    limitations: [
      "No advanced management or VLAN configuration",
      "Limited scalability and monitoring"
    ],
    example:
      "A Cisco 8‑port unmanaged switch under a reception desk feeding a few PCs and phones.",
    tips:
      "Know that even unmanaged Cisco switches still operate at Layer 2 with MAC learning."
  },
  {
    id: "cisco-managed",
    name: "Cisco Managed Access Switch",
    layer: "Layer 2",
    category: "cisco",
    icon: "CA",
    iconLabel: "Cisco access layer switch",
    short: "Configurable Layer 2 switch with VLANs, STP, QoS, and basic security.",
    description:
      "Cisco managed access switches provide full Layer 2 feature sets for edge ports—supporting VLANs, 802.1X, QoS, PoE, and monitoring. They connect end devices to the campus network.",
    how:
      "Network engineers configure ports as access or trunk, assign VLANs, enable STP, and apply security such as port security and DHCP snooping. The switch ASIC handles high‑speed frame forwarding.",
    components: [
      "Fixed access ports (Fast/Gigabit/Multigig)",
      "Uplink ports (often SFP/SFP+)",
      "Management CPU and flash storage",
      "Optional PoE/PoE+ power circuits"
    ],
    usage:
      "Enterprise access layers in offices, schools, and hospitals.",
    advantages: [
      "Centralized management via CLI or controllers",
      "Supports enterprise security and QoS policies",
      "Scales to large numbers of ports"
    ],
    limitations: [
      "Requires skilled configuration and design",
      "More expensive than unmanaged switches"
    ],
    example:
      "Cisco Catalyst access switches in a school wiring closet, powering IP phones and APs via PoE.",
    tips:
      "Think of access switches as the first Layer 2 hop for end devices before traffic flows to distribution or core layers."
  },
  {
    id: "catalyst",
    name: "Cisco Catalyst Switch",
    layer: "Layer 2",
    category: "cisco",
    icon: "CT",
    iconLabel: "Cisco Catalyst series",
    short: "Enterprise‑class family of Layer 2/3 switches used in many campus networks.",
    description:
      "Cisco Catalyst is a flagship switch family covering access, distribution, and core roles. Many models offer Layer 2 switching plus Layer 3 routing features.",
    how:
      "Catalyst switches use powerful ASICs and dedicated control planes. They support VLANs, routing protocols, QoS, security features, and high‑availability mechanisms like stacking and redundant power.",
    components: [
      "High‑performance switching and routing ASICs",
      "Multiple uplink and stacking ports",
      "Redundant fans and PSUs (on larger models)",
      "Rich management capabilities (CLI, SNMP, APIs)"
    ],
    usage:
      "Enterprise campuses, universities, and large organizations where reliability and features are critical.",
    advantages: [
      "Very robust feature set and ecosystem support",
      "Scales from small edge switches to large chassis platforms",
      "Excellent monitoring and automation integration"
    ],
    limitations: [
      "Premium cost and licensing models",
      "Complex feature set can be overwhelming for beginners"
    ],
    example:
      "A pair of Catalyst switches at the distribution layer aggregating multiple access closets in a campus.",
    tips:
      "For CCNA, focus on Catalyst role types (access, distribution, core), VLANs, trunks, STP, and basic routing on these platforms."
  },
  {
    id: "cisco-poe",
    name: "Cisco PoE Switch",
    layer: "Layer 2",
    category: "cisco",
    icon: "PoE",
    iconLabel: "PoE-enabled switch",
    short: "Supplies power and data over Ethernet to devices like APs and IP phones.",
    description:
      "Cisco PoE switches inject power onto Ethernet cables, allowing devices like access points, IP phones, and cameras to receive both power and data over a single cable.",
    how:
      "The switch negotiates PoE using standards such as 802.3af/at/bt, then provides controlled power to connected devices. At the same time, it performs normal Layer 2 switching for frames on those ports.",
    components: [
      "PoE power budget and supply circuits",
      "PoE controllers per port",
      "Standard switching ASICs",
      "Management to monitor PoE usage"
    ],
    usage:
      "Campus networks, office floors, and any environment with many powered endpoints away from wall power.",
    advantages: [
      "Simplifies cabling and installation of APs and phones",
      "Allows central power management and UPS protection",
      "Supports remote reboot of powered devices"
    ],
    limitations: [
      "Power budget must be carefully planned",
      "Higher power models are more expensive"
    ],
    example:
      "Cisco PoE switch powering dozens of VoIP phones and Wi‑Fi APs across a floor.",
    tips:
      "Remember that PoE is still primarily a Layer 1 power feature applied to a Layer 2 switching port."
  },
  {
    id: "cisco-distribution",
    name: "Cisco Distribution Layer Switch",
    layer: "Layer 2",
    category: "cisco",
    icon: "DL",
    iconLabel: "Distribution layer switch",
    short: "Aggregates access switches and often performs inter‑VLAN routing.",
    description:
      "Distribution layer switches aggregate traffic from access switches and provide policy enforcement, inter‑VLAN routing, and redundancy before sending traffic to the core or data center.",
    how:
      "They use high‑bandwidth uplinks (often fiber) from access switches, maintain large forwarding tables, and run routing protocols. While they do Layer 2 switching, they are also heavy users of Layer 3 features.",
    components: [
      "High‑speed uplinks and stacking capabilities",
      "Redundant PSUs and supervisor modules (on chassis models)",
      "Advanced routing and policy engines"
    ],
    usage:
      "Medium to large campus networks between access and core layers.",
    advantages: [
      "Provides clean separation of access and core roles",
      "Central point for inter‑VLAN routing and policy",
      "Supports high‑availability designs"
    ],
    limitations: [
      "Cost and design complexity",
      "Overkill for very small networks"
    ],
    example:
      "Two distribution switches in a collapsed core design that also act as core for a small campus.",
    tips:
      "Know the three‑tier model: access, distribution, core—and that many Cisco campuses use it as a design reference."
  },

  // Cable & connector entries (treated as 'devices' for explorer)
  {
    id: "utp",
    name: "UTP Cable (Unshielded Twisted Pair)",
    layer: "Layer 1",
    category: "cable",
    icon: "Cu",
    iconLabel: "Copper twisted pair",
    short: "Most common copper cable type for Ethernet, made of twisted pairs without shielding.",
    description:
      "UTP is a copper cable with pairs of insulated conductors twisted together. It is used for Ethernet up to 100 meters and comes in categories like Cat5e, Cat6, and Cat6a.",
    how:
      "Signals are transmitted as voltage changes on each pair. Twisting helps cancel out electromagnetic interference without needing a shield.",
    components: [
      "4 pairs of copper conductors",
      "Color‑coded insulation around each wire",
      "Outer plastic jacket"
    ],
    usage:
      "LAN cabling in homes, offices, and data centers for most Ethernet links.",
    advantages: [
      "Low cost and easy to terminate",
      "Flexible and widely supported",
      "Good for up to 1–10 Gbps depending on category"
    ],
    limitations: [
      "Limited distance (typically 100 m)",
      "More susceptible to EMI than shielded or fiber",
      "Requires good installation practices"
    ],
    example:
      "Cat6 UTP from patch panel to wall outlets in a classroom.",
    tips:
      "For exam questions, remember 100‑meter limit and common categories (Cat5e, Cat6, Cat6a)."
  },
  {
    id: "stp",
    name: "STP Cable (Shielded Twisted Pair)",
    layer: "Layer 1",
    category: "cable",
    icon: "S",
    iconLabel: "Shielded cable",
    short: "Twisted pair with shielding to reduce interference in noisy environments.",
    description:
      "STP is similar to UTP but adds shielding (per pair or overall) to protect against electromagnetic interference. It is used in industrial or high‑EMI areas.",
    how:
      "A metallic shield around pairs or the entire bundle reflects and absorbs external noise, improving signal integrity. Proper grounding is important.",
    components: [
      "Twisted copper pairs",
      "Foil or braided shielding",
      "Drain wire for grounding",
      "Outer jacket"
    ],
    usage:
      "Factories, near heavy machinery, or high‑interference locations where UTP might struggle.",
    advantages: [
      "Better noise immunity than UTP",
      "Can support higher speeds or longer runs in noisy areas"
    ],
    limitations: [
      "More expensive and less flexible",
      "Requires careful grounding",
      "Bulkier cables and connectors"
    ],
    example:
      "Shielded Ethernet between control cabinets in an industrial plant.",
    tips:
      "When you see EMI concerns in a scenario, think STP or fiber instead of basic UTP."
  },
  {
    id: "coax",
    name: "Coaxial Cable",
    layer: "Layer 1",
    category: "cable",
    icon: "CX",
    iconLabel: "Coaxial cable",
    short: "Legacy Ethernet and broadband cable with a central conductor and shield.",
    description:
      "Coaxial cable has a central conductor, dielectric insulator, shield, and outer jacket. It was used for early Ethernet and is still used for cable TV and some broadband connections.",
    how:
      "Signals propagate along the central conductor with a surrounding shield that reduces radiation and interference.",
    components: [
      "Central copper conductor",
      "Dielectric insulator",
      "Metallic shield (foil/braid)",
      "Outer protective jacket"
    ],
    usage:
      "Cable TV, cable internet to modems, and some RF‑based systems.",
    advantages: [
      "Good shielding and bandwidth",
      "Supports longer runs than many unshielded cables"
    ],
    limitations: [
      "Less flexible for structured cabling than twisted pair",
      "Ethernet over coax is largely obsolete"
    ],
    example:
      "Coax from wall outlet to a cable modem in a home.",
    tips:
      "On diagrams, coax is often associated with cable modems and older Ethernet (10BASE2/10BASE5)."
  },
  {
    id: "fiber",
    name: "Fiber Optic Cable",
    layer: "Layer 1",
    category: "cable",
    icon: "Fi",
    iconLabel: "Fiber pair",
    short: "Transmits data as light for high‑speed, long‑distance links.",
    description:
      "Fiber optic cable uses glass or plastic fibers to carry light pulses. It is ideal for high‑bandwidth and long‑distance backbone links.",
    how:
      "Lasers or LEDs send light pulses representing bits down the fiber core. Reflections keep light contained in the core for long distances.",
    components: [
      "Core and cladding (glass or plastic)",
      "Buffer coating and strength members",
      "Outer jacket",
      "Connectors like LC, SC, or ST"
    ],
    usage:
      "Building‑to‑building links, data center spines, ISP backbones, and long‑distance circuits.",
    advantages: [
      "Very high bandwidth and long distance",
      "Immune to electromagnetic interference",
      "More secure against tapping than copper"
    ],
    limitations: [
      "More expensive and fragile than copper",
      "Requires specialized termination and tools"
    ],
    example:
      "Single‑mode fiber uplink from an access switch to a distribution switch across campus.",
    tips:
      "For exams: remember that fiber is preferred for long distance and high speed; copper is still common for short access runs."
  },
  {
    id: "rj45",
    name: "RJ45 Connector",
    layer: "Layer 1",
    category: "connector",
    icon: "RJ",
    iconLabel: "RJ45 plug",
    short: "8‑position modular plug used for most copper Ethernet connections.",
    description:
      "RJ45 is the standard connector for twisted‑pair Ethernet cables. It has 8 positions and 8 contacts (8P8C).",
    how:
      "Wires from a twisted‑pair cable are arranged in a specific color code and crimped into the connector, which then plugs into ports on switches, NICs, and patch panels.",
    components: [
      "Plastic housing with latch",
      "Eight metal contacts",
      "Strain relief and guide for wire pairs"
    ],
    usage:
      "All standard copper Ethernet links between devices, patch panels, and wall outlets.",
    advantages: [
      "Widely standardized and inexpensive",
      "Simple plug‑in operation"
    ],
    limitations: [
      "Can break if stressed or repeatedly bent",
      "Requires proper crimping technique"
    ],
    example:
      "RJ45 plugs terminating Cat6 patch cables used between a switch and devices.",
    tips:
      "RJ45 connects to UTP/STP cables; fiber connectors like LC/SC connect to fiber cables instead."
  },
  {
    id: "lc",
    name: "LC Fiber Connector",
    layer: "Layer 1",
    category: "connector",
    icon: "LC",
    iconLabel: "LC duplex pair",
    short: "Small form‑factor fiber connector commonly used with SFP modules.",
    description:
      "LC is a small fiber connector with a latch mechanism. Duplex LC is very common on patch cables for SFP‑based switch ports.",
    how:
      "Two LC connectors (one transmit, one receive) snap into a duplex clip. They align fiber cores precisely to minimize loss.",
    components: [
      "Ferrule that holds fiber core",
      "Plastic housing with latch",
      "Duplex clip (for TX/RX pair)"
    ],
    usage:
      "Fiber patch cords between switches and patch panels or between media converters and switches.",
    advantages: [
      "Compact size allows high port density",
      "Secure latching mechanism"
    ],
    limitations: [
      "More delicate than RJ45",
      "Requires careful cleaning and handling"
    ],
    example:
      "LC‑LC multimode fiber patch cables connecting access switches to a fiber patch panel.",
    tips:
      "Recognize LC as the typical connector on SFP ports in many exam diagrams."
  },
  {
    id: "patch-cable",
    name: "Patch Cable",
    layer: "Layer 1",
    category: "cable",
    icon: "PC",
    iconLabel: "Short patch leads",
    short: "Short factory‑made cables used to connect patch panels to switches or devices.",
    description:
      "Patch cables are short, flexible cables with connectors on both ends. They are used for connections at the rack or desk, not for long in‑wall runs.",
    how:
      "They simply carry signals between a port and another port, usually RJ45‑to‑RJ45 or LC‑to‑LC, without modification.",
    components: [
      "Short length of UTP/STP or fiber",
      "Pre‑terminated connectors",
      "Strain‑relief boots"
    ],
    usage:
      "Patching between patch panel and switch, connecting devices to wall jacks, or linking lab equipment.",
    advantages: [
      "Easy to replace and rearrange",
      "Factory‑terminated for reliability",
      "Available in various colors for organization"
    ],
    limitations: [
      "Too short for horizontal runs",
      "Excess lengths can cause messy racks if unmanaged"
    ],
    example:
      "Color‑coded patch cables from a patch panel to a Cisco access switch.",
    tips:
      "In a structured cabling system, patch cables connect structured cabling (in‑wall) to active devices."
  }
];

// Comparison descriptors for interactive compare
const interactiveComparisons = {
  "Hub vs Switch": {
    a: "Hub",
    b: "Ethernet Switch",
    aspects: [
      ["Layer", "1 – Physical", "2 – Data Link"],
      ["Forwarding", "Broadcasts to all ports", "Unicast to learned MAC port"],
      ["Collision Domains", "One shared domain", "One per port"],
      ["Modern Use", "Legacy / lab only", "Standard for modern LANs"]
    ]
  },
  "Switch vs Bridge": {
    a: "Bridge",
    b: "Ethernet Switch",
    aspects: [
      ["Layer", "2 – Data Link", "2 – Data Link"],
      ["Ports", "Few, usually 2–4", "Many ports (8–48+)"],
      ["Implementation", "Software‑based", "ASIC hardware‑based"],
      ["Role", "Legacy segmentation", "Main LAN device"]
    ]
  },
  "Modem vs Router": {
    a: "Modem",
    b: "Router",
    aspects: [
      ["Layer", "1/2 focus", "3 focus"],
      ["Job", "Convert line signals", "Route IP between networks"],
      ["LAN Features", "None or very basic", "DHCP, NAT, firewall, VLANs"]
    ]
  },
  "UTP vs Fiber": {
    a: "UTP Cable (Unshielded Twisted Pair)",
    b: "Fiber Optic Cable",
    aspects: [
      ["Medium", "Copper pairs", "Glass/plastic core"],
      ["Distance", "Up to 100 m typical", "Hundreds of meters to many km"],
      ["EMI", "Susceptible", "Immune"]
    ]
  }
};

// Quiz questions
const quizQuestions = [
  {
    id: "q1",
    question: "Which device operates purely at Layer 1 and does NOT understand MAC addresses?",
    options: [
      { value: "hub", label: "Hub" },
      { value: "switch", label: "Switch" },
      { value: "router", label: "Router" },
      { value: "nic", label: "Network Interface Card (NIC)" }
    ],
    correct: "hub",
    explanation: "Hubs repeat signals and never inspect frames or MAC addresses."
  },
  {
    id: "q2",
    question: "Which device uses a MAC address table to forward frames?",
    options: [
      { value: "repeater", label: "Repeater" },
      { value: "bridge", label: "Bridge / Switch" },
      { value: "patch", label: "Patch Panel" },
      { value: "modem", label: "Modem" }
    ],
    correct: "bridge",
    explanation: "Bridges and switches both maintain MAC tables at Layer 2."
  },
  {
    id: "q3",
    question: "Which cable type is best suited for very long distances and high bandwidth?",
    options: [
      { value: "utp", label: "UTP copper cable" },
      { value: "stp", label: "STP copper cable" },
      { value: "coax", label: "Coaxial cable" },
      { value: "fiber", label: "Fiber optic cable" }
    ],
    correct: "fiber",
    explanation: "Fiber optic cable supports long distances and high bandwidth with minimal loss."
  },
  {
    id: "q4",
    question: "What is a key difference between a hub and a switch?",
    options: [
      { value: "speed", label: "Hubs always run at 10 Gbps, switches do not." },
      { value: "mac", label: "Switches use MAC addresses; hubs repeat all signals to all ports." },
      { value: "layer", label: "Hubs operate at Layer 3; switches at Layer 2." },
      { value: "wireless", label: "Hubs provide wireless access; switches do not." }
    ],
    correct: "mac",
    explanation: "Switches are MAC‑aware Layer 2 devices; hubs are MAC‑ignorant Layer 1 repeaters."
  },
  {
    id: "q5",
    question: "Which connector is most commonly used for copper Ethernet?",
    options: [
      { value: "rj45", label: "RJ45" },
      { value: "lc", label: "LC" },
      { value: "sc", label: "SC" },
      { value: "bnc", label: "BNC" }
    ],
    correct: "rj45",
    explanation: "RJ45 (8P8C) is the standard connector for twisted‑pair Ethernet."
  }
];

// Glossary entries
const glossaryEntries = [
  {
    term: "Bit",
    definition: "The smallest unit of digital information, represented as 0 or 1. At Layer 1, bits become voltage or light levels."
  },
  {
    term: "Frame",
    definition: "A Layer 2 data unit containing source and destination MAC addresses, payload, and error‑checking fields."
  },
  {
    term: "MAC Address",
    definition: "A 48‑bit hardware address assigned to network interfaces, used by switches to forward frames."
  },
  {
    term: "Port",
    definition: "A physical interface on a device where cables connect, such as an RJ45 or SFP port on a switch."
  },
  {
    term: "Throughput",
    definition: "The actual rate of successful data transfer over a link, typically measured in bits per second."
  },
  {
    term: "Collision Domain",
    definition: "A network segment where frames can collide when devices transmit at the same time. Each switch port forms its own collision domain."
  },
  {
    term: "Broadcast Domain",
    definition: "A set of devices that receive each other's broadcast frames. Routers separate broadcast domains; switches do not unless VLANs are used."
  },
  {
    term: "VLAN",
    definition: "Virtual LAN that logically segments a Layer 2 network into multiple broadcast domains on the same physical switch."
  },
  {
    term: "Duplex",
    definition: "Refers to one‑way (half‑duplex) or simultaneous two‑way (full‑duplex) communication on a link."
  },
  {
    term: "Fiber Optic",
    definition: "Transmission medium that uses light in glass or plastic fibers for high‑speed, long‑distance communication."
  },
  {
    term: "Uplink",
    definition: "A port or connection that links one switch to another switch or higher‑layer device, often at higher speed."
  },
  {
    term: "PoE",
    definition: "Power over Ethernet, where switches supply power and data over the same twisted‑pair cable."
  },
  {
    term: "NIC",
    definition: "Network Interface Card; the component that connects a host device to the network at Layer 1/2."
  }
].sort((a, b) => a.term.localeCompare(b.term));

// ---------- UTILITY FUNCTIONS ----------

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function clearChildren(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
}

// ---------- DEVICE CARD RENDERING ----------

function renderDeviceCards() {
  const layer1Grid = document.getElementById("layer1DeviceGrid");
  const layer2Grid = document.getElementById("layer2DeviceGrid");
  const ciscoGrid = document.getElementById("ciscoDeviceGrid");
  const cableGrid = document.getElementById("cableGrid");

  clearChildren(layer1Grid);
  clearChildren(layer2Grid);
  clearChildren(ciscoGrid);
  clearChildren(cableGrid);

  devices.forEach((device) => {
    const card = createDeviceCard(device);

    if (device.category === "cisco") {
      ciscoGrid.appendChild(card.cloneNode(true));
    }

    if (device.layer === "Layer 1" && device.category !== "cisco") {
      layer1Grid.appendChild(card.cloneNode(true));
    }

    if (device.layer === "Layer 2" && device.category !== "cisco") {
      layer2Grid.appendChild(card.cloneNode(true));
    }

    if (device.category === "cable" || device.category === "connector") {
      cableGrid.appendChild(card.cloneNode(true));
    }
  });

  document.querySelectorAll(".device-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-device-id");
      const dev = devices.find((d) => d.id === id);
      if (dev) openDeviceModal(dev);
    });
  });
}

function createDeviceCard(device) {
  const card = createElement("article", "device-card");
  card.setAttribute("data-device-id", device.id);
  card.setAttribute("data-layer", device.layer);
  card.setAttribute("data-category", device.category);
  card.setAttribute("data-name", device.name.toLowerCase());

  const header = createElement("div", "device-card-header");
  const title = createElement("div", "device-title", device.name);
  const layerBadge = createElement(
    "span",
    "badge " + (device.layer === "Layer 1" ? "badge-layer1" : "badge-layer2"),
    device.layer
  );

  header.appendChild(title);
  header.appendChild(layerBadge);

  const iconArea = createElement("div", "device-icon-area");
  const icon = createElement("div", "device-icon", device.icon || "D");
  icon.setAttribute("aria-label", device.iconLabel || "");
  const layerTag = createElement(
    "div",
    "device-layer-tag",
    device.layer + " • " + friendlyCategory(device.category)
  );
  iconArea.appendChild(icon);
  iconArea.appendChild(layerTag);

  const summary = createElement("p", "device-summary", device.short);
  const metaRow = createElement("div", "device-meta-row");
  const layerMeta = createElement("span", null);
  const dot = createElement("span", "meta-dot " + (device.layer === "Layer 1" ? "blue" : "purple"));
  layerMeta.appendChild(dot);
  layerMeta.append(" " + device.layer);

  const usesMeta = createElement("span", null);
  const dot2 = createElement("span", "meta-dot green");
  usesMeta.appendChild(dot2);
  usesMeta.append(" " + friendlyCategory(device.category));

  metaRow.appendChild(layerMeta);
  metaRow.appendChild(usesMeta);

  const hoverHint = createElement("div", "device-hover", "Click to open detailed view");

  card.appendChild(header);
  card.appendChild(iconArea);
  card.appendChild(summary);
  card.appendChild(metaRow);
  card.appendChild(hoverHint);

  return card;
}

function friendlyCategory(cat) {
  const map = {
    core: "Core device",
    cable: "Cable / media",
    connector: "Connector",
    cisco: "Cisco switch",
    wireless: "Wireless",
    interface: "Interface / NIC",
    infra: "Rack / infra"
  };
  return map[cat] || cat;
}

// ---------- SEARCH & FILTERING ----------

function applyFilters() {
  const searchInput = document.getElementById("deviceSearch");
  const layerSelect = document.getElementById("layerSelect");
  const categorySelect = document.getElementById("categorySelect");

  const searchTerm = searchInput.value.trim().toLowerCase();
  const layerVal = layerSelect.value;
  const catVal = categorySelect.value;

  document.querySelectorAll(".device-card").forEach((card) => {
    const name = card.getAttribute("data-name");
    const layer = card.getAttribute("data-layer");
    const category = card.getAttribute("data-category");

    let visible = true;

    if (searchTerm && !name.includes(searchTerm)) {
      visible = false;
    }
    if (layerVal !== "all" && layer !== layerVal) {
      visible = false;
    }
    if (catVal !== "all" && category !== catVal) {
      visible = false;
    }

    card.style.display = visible ? "" : "none";
  });
}

function setupSearchAndFilters() {
  const searchInput = document.getElementById("deviceSearch");
  const clearBtn = document.getElementById("searchClearBtn");
  const layerSelect = document.getElementById("layerSelect");
  const categorySelect = document.getElementById("categorySelect");

  searchInput.addEventListener("input", applyFilters);
  layerSelect.addEventListener("change", applyFilters);
  categorySelect.addEventListener("change", applyFilters);

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    applyFilters();
  });

  document.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.reset) {
        layerSelect.value = "all";
        categorySelect.value = "all";
      } else if (btn.dataset.layerFilter) {
        layerSelect.value = btn.dataset.layerFilter;
      }
      applyFilters();
    });
  });

  document.querySelectorAll(".pill-filter").forEach((pill) => {
    pill.addEventListener("click", () => {
      const scrollTarget = pill.dataset.scroll;
      const layerFilter = pill.dataset.layerFilter;
      const categoryFilter = pill.dataset.categoryFilter;

      if (layerFilter) {
        layerSelect.value = layerFilter === "all" ? "all" : layerFilter;
      }
      if (categoryFilter) {
        categorySelect.value = categoryFilter;
      }
      applyFilters();

      if (scrollTarget) {
        const section = document.querySelector(scrollTarget);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
}

// ---------- MODAL ----------

function openDeviceModal(device) {
  const modal = document.getElementById("deviceModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  document.getElementById("modalTitle").textContent = device.name;
  const layerBadge = document.getElementById("modalLayerBadge");
  layerBadge.textContent = device.layer;
  layerBadge.className =
    "badge " + (device.layer === "Layer 1" ? "badge-layer1" : "badge-layer2");

  document.getElementById("modalSubtitle").textContent = device.short;
  document.getElementById("modalDescription").textContent = device.description || "";
  document.getElementById("modalHow").textContent = device.how || "";

  const compList = document.getElementById("modalComponents");
  clearChildren(compList);
  (device.components || []).forEach((c) => {
    const li = document.createElement("li");
    li.textContent = c;
    compList.appendChild(li);
  });

  document.getElementById("modalUsage").textContent = device.usage || "";

  const advList = document.getElementById("modalAdvantages");
  clearChildren(advList);
  (device.advantages || []).forEach((a) => {
    const li = document.createElement("li");
    li.textContent = a;
    advList.appendChild(li);
  });

  const limList = document.getElementById("modalLimitations");
  clearChildren(limList);
  (device.limitations || []).forEach((l) => {
    const li = document.createElement("li");
    li.textContent = l;
    limList.appendChild(li);
  });

  document.getElementById("modalExample").textContent = device.example || "";
  document.getElementById("modalTips").textContent = device.tips || "";

  const icon = document.getElementById("modalIcon");
  const imgLabel = document.getElementById("modalImageLabel");
  icon.style.display = "inline-flex";
  icon.textContent = device.icon || device.name[0];
  const existingImg = document.querySelector(".modal-image-placeholder img");
  if (existingImg) existingImg.style.display = "none";
  imgLabel.textContent =
    device.iconLabel || "Representative device illustration";

  const meta = document.getElementById("modalMeta");
  clearChildren(meta);

  const p1 = createElement(
    "p",
    null,
    "Category: " + friendlyCategory(device.category) + " • " + device.layer
  );
  const p2 = createElement(
    "p",
    null,
    device.layer === "Layer 1"
      ? "Layer 1 focus: signals, media, and physical connectivity. No MAC learning."
      : "Layer 2 focus: frames, MAC addresses, VLANs, and local delivery."
  );
  const searchLink = document.createElement("a");
  const query = encodeURIComponent(device.name + " networking device");
  searchLink.href = "https://www.google.com/search?q=" + query;
  searchLink.target = "_blank";
  searchLink.rel = "noopener noreferrer";
  searchLink.textContent = "Open web search for this device in a new tab";
  searchLink.style.display = "inline-block";
  searchLink.style.fontSize = "12px";
  searchLink.style.marginBottom = "4px";

  meta.appendChild(searchLink);
  meta.appendChild(p1);
  meta.appendChild(p2);

  const related = document.getElementById("modalRelated");
  clearChildren(related);

  const relHeader = createElement("h4", null, "Related devices");
  const relList = document.createElement("ul");
  const siblings = devices.filter(
    (d) => d.id !== device.id && (d.layer === device.layer || d.category === device.category)
  );
  siblings.slice(0, 4).forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s.name;
    relList.appendChild(li);
  });
  if (siblings.length > 0) {
    related.appendChild(relHeader);
    related.appendChild(relList);
  }
}

function closeDeviceModal() {
  const modal = document.getElementById("deviceModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function setupModal() {
  const modal = document.getElementById("deviceModal");

  modal.addEventListener("click", (e) => {
    if (e.target.dataset.closeModal === "true") {
      closeDeviceModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDeviceModal();
    }
  });
}

// ---------- INTERACTIVE COMPARISON ----------

function setupInteractiveCompare() {
  const compareA = document.getElementById("compareA");
  const compareB = document.getElementById("compareB");
  const runBtn = document.getElementById("runCompareBtn");
  const result = document.getElementById("compareResult");

  const deviceNames = [
    "Hub",
    "Ethernet Switch",
    "Bridge",
    "Modem",
    "UTP Cable (Unshielded Twisted Pair)",
    "Fiber Optic Cable"
  ];

  deviceNames.forEach((name) => {
    const optA = document.createElement("option");
    optA.value = name;
    optA.textContent = name;
    compareA.appendChild(optA);

    const optB = document.createElement("option");
    optB.value = name;
    optB.textContent = name;
    compareB.appendChild(optB);
  });

  compareA.selectedIndex = 0;
  compareB.selectedIndex = 1;

  runBtn.addEventListener("click", () => {
    const a = compareA.value;
    const b = compareB.value;
    if (a === b) {
      result.innerHTML =
        "<p>Please select two different devices to compare.</p>";
      return;
    }

    const key1 = `${a} vs ${b}`;
    const key2 = `${b} vs ${a}`;
    const comp = interactiveComparisons[key1] || interactiveComparisons[key2];

    if (!comp) {
      result.innerHTML =
        "<p>No detailed comparison is defined for this pair. Try Hub vs Switch or UTP vs Fiber.</p>";
      return;
    }

    const rowsHtml = comp.aspects
      .map(
        ([aspect, valA, valB]) =>
          `<tr><td>${aspect}</td><td>${valA}</td><td>${valB}</td></tr>`
      )
      .join("");

    result.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>${comp.a}</th>
            <th>${comp.b}</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    `;
  });
}

// ---------- QUIZ ----------

function renderQuiz() {
  const quizContainer = document.getElementById("quizQuestions");
  clearChildren(quizContainer);

  quizQuestions.forEach((q, index) => {
    const qDiv = createElement("div", "quiz-question");
    const qTitle = createElement(
      "h3",
      null,
      `Q${index + 1}. ${q.question}`
    );
    qDiv.appendChild(qTitle);

    const optionsDiv = createElement("div", "quiz-options");
    q.options.forEach((opt) => {
      const label = createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = q.id;
      input.value = opt.value;
      const span = document.createElement("span");
      span.textContent = opt.label;
      label.appendChild(input);
      label.appendChild(span);
      optionsDiv.appendChild(label);
    });

    qDiv.appendChild(optionsDiv);
    quizContainer.appendChild(qDiv);
  });
}

function setupQuiz() {
  renderQuiz();
  const submitBtn = document.getElementById("submitQuizBtn");
  const resultDiv = document.getElementById("quizResult");

  submitBtn.addEventListener("click", () => {
    let score = 0;
    let total = quizQuestions.length;
    const feedback = [];

    quizQuestions.forEach((q) => {
      const selected = document.querySelector(`input[name="${q.id}"]:checked`);
      if (selected && selected.value === q.correct) {
        score++;
        feedback.push(`✔ ${q.question}`);
      } else {
        feedback.push(`✘ ${q.question} – ${q.explanation}`);
      }
    });

    resultDiv.innerHTML = `
      <p>You scored <strong>${score} / ${total}</strong>.</p>
      <ul>${feedback.map((f) => `<li>${f}</li>`).join("")}</ul>
    `;
  });
}

// ---------- GLOSSARY ----------

function renderGlossary() {
  const list = document.getElementById("glossaryList");
  clearChildren(list);

  glossaryEntries.forEach((entry) => {
    const dt = createElement("dt", null, entry.term);
    dt.setAttribute("data-term", entry.term.toLowerCase());
    const dd = createElement("dd", null, entry.definition);
    dd.setAttribute("data-term", entry.term.toLowerCase());
    list.appendChild(dt);
    list.appendChild(dd);
  });
}

function setupGlossarySearch() {
  const input = document.getElementById("glossarySearch");
  input.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    const entries = document.querySelectorAll("#glossaryList dt, #glossaryList dd");

    if (!term) {
      entries.forEach((el) => {
        el.style.display = "";
      });
      return;
    }

    const matchedTerms = glossaryEntries
      .filter((g) => g.term.toLowerCase().includes(term))
      .map((g) => g.term.toLowerCase());

    entries.forEach((el) => {
      const t = el.getAttribute("data-term");
      el.style.display = matchedTerms.includes(t) ? "" : "none";
    });
  });
}

// ---------- LAYER TABS ----------

function setupLayerTabs() {
  const tabs = document.querySelectorAll(".layer-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.target;
      if (!targetId) return;

      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// ---------- INIT ----------

document.addEventListener("DOMContentLoaded", () => {
  renderDeviceCards();
  setupSearchAndFilters();
  setupModal();
  setupInteractiveCompare();
  setupQuiz();
  renderGlossary();
  setupGlossarySearch();
  setupLayerTabs();
});

