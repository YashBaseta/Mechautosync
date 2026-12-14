export const NAV_LINKS = [
  { id: 'erp-solutions', label: 'CUSTOM ERP' },
  { id: 'about', label: 'ABOUT' },
  { id: 'services', label: 'SERVICES' },
  { id: 'cad', label: 'CAD AUTOMATION' },
  { id: 'digital', label: 'ERP & WEB APPS' },
  { id: 'samples', label: 'DEMO OUTPUTS' },
  { id: 'faq', label: 'FAQ' },
];

export const TICKER_ITEMS = [
  'SOLIDWORKS & SOLID EDGE AUTOMATION',
  'AUTO PDF / STEP / DXF FILE EXPORT',
  'AUTO BOM GENERATION & COMPARISON',
  'ERP BOM VS 3D CAD PART CODE CHECK',
  'CUSTOM WEB & ENTERPRISE APPLICATIONS',
  'NDA-PROTECTED REMOTE & ON-SITE SUPPORT',
];

export const CAPABILITIES = [
  {
    no: '01 /',
    title: 'Auto PDF, STEP & DXF Batch Exports',
    serviceValue: 'CAD automation (PDF / STEP / DXF / BOM)',
    description:
      'Stop opening drawings and 3D models one by one. Automatically export PDF drawings, STEP 3D files, and laser-ready DXF/DWG flat patterns across complete assemblies with standardized file names, revisions, and release packages.',
  },
  {
    no: '02 /',
    title: 'Auto BOM Generation & BOM Comparison',
    serviceValue: 'BOM generation & BOM comparison',
    description:
      'Generate structured single-level or multi-level BOMs directly from Solid Edge, SOLIDWORKS, or AutoCAD into Excel (with weight, material, and cut size). Instantly compare revisions, drawing vs. 3D BOMs, or customer BOMs to spot every change.',
  },
  {
    no: '03 /',
    title: 'ERP BOM vs. 3D CAD Part Code Comparison',
    serviceValue: 'ERP BOM vs 3D CAD code comparison',
    description:
      'Automatically compare all ERP BOM part codes, item descriptions, units, and quantities with your 3D CAD assembly within minimum time—catching missing ERP codes, wrong quantities, and revision mismatches before manufacturing.',
  },
  {
    no: '04 /',
    title: 'Custom Web Apps, ERP MIS & Mechanical Design',
    serviceValue: 'Custom web & enterprise application',
    description:
      'Customized browser-based enterprise web applications built to your workflow (order tracking, inventory/BOM portals, approval & MIS dashboards), read-only ERP SQL/API reporting, plus custom CAD tools and 2D/3D mechanical design.',
  },
];

export const CAD_PLATFORMS = [
  'SOLIDWORKS',
  'Siemens Solid Edge',
  'AutoCAD',
  'Sheet Metal & Assemblies',
  'Custom Customer Workflows',
];

export const SUPPORTED_FORMATS_MATRIX = [
  {
    category: 'CAD INPUT FORMATS',
    items: [
      'SOLIDWORKS (.SLDPRT / .SLDASM / .SLDDRW)',
      'Siemens Solid Edge (.PAR / .PSM / .ASM / .DFT)',
      'AutoCAD (.DWG / .DXF)',
      'Neutral 3D (.STEP / .IGES / .X_T)',
    ],
  },
  {
    category: 'AUTOMATED OUTPUTS',
    items: [
      'PDF Drawing Packages & Merged PDFs',
      'STEP / IGES / Parasolid 3D Releases',
      'Clean Laser-Cut DXF Flat Patterns',
      'Formatted Excel / CSV BOMs & Diff Reports',
    ],
  },
  {
    category: 'ERP & WEB INTEGRATIONS',
    items: [
      'Read-Only SQL Views & Stored Queries',
      'ODBC & Approved REST APIs',
      'Excel / CSV ERP Master Imports',
      'Browser-Based Web Portals & Dashboards',
    ],
  },
];

export const CAD_AUTOMATION_AREAS = [
  {
    label: 'Auto PDF / STEP / DXF',
    detail:
      'Select an assembly or folder and automatically save 2D drawings as PDF/DWG, 3D parts and sub-assemblies as STEP/IGES, and sheet-metal flat patterns as clean laser-ready DXF—with automatic PartNumber_Rev naming and organized release folders.',
  },
  {
    label: 'Auto BOM generation',
    detail:
      'Automatically extract complete assembly BOMs from SOLIDWORKS or Solid Edge into your company Excel format—including Part Number, Description, Material, Finish, Weight, Sheet-Metal Cut Size, Qty, and Make/Buy category.',
  },
  {
    label: 'BOM comparison',
    detail:
      'Compare Revision A vs. Revision B, 3D Assembly BOM vs. Drawing Table, or Vendor BOM vs. Design BOM side-by-side—highlighting Added, Deleted, Quantity Changed, and Modified items automatically.',
  },
  {
    label: 'Title block & properties',
    detail:
      'Batch update drawing title blocks, revision tables, drawn/approved names, project codes, and custom properties across hundreds of CAD files in minutes without manually opening each sheet.',
  },
  {
    label: 'Release & rule checks',
    detail:
      'Run automated pre-release checks for missing material assignments, blank custom properties, duplicate or similar part geometry, broken drawing links, and company file-naming standards—plus one-click drawing release bundling.',
  },
  {
    label: 'Custom client tools',
    detail:
      'Have a repetitive CAD task unique to your company? Share your manual steps—such as spreadsheet-driven model updates, standard hardware utilities, or batch PDF merging—and we build a customized one-click tool tailored to your CAD setup.',
  },
];

export const CAD_DETAILED_MODULES = [
  {
    code: 'MODULE 01',
    title: 'Automatic PDF, STEP & DXF Export',
    summary:
      'Batch convert entire machine assemblies, sheet-metal flat patterns, and drawing sets into production-ready files without manual "Save As".',
    inputs: '3D Assembly / Drawing folder (.SLDASM, .SLDDRW, .ASM, .DFT, .DWG)',
    outputs: 'Named PDF drawings, STEP/IGES 3D models, clean laser-cut DXF flat patterns & ZIP release sets',
  },
  {
    code: 'MODULE 02',
    title: 'Automatic BOM Generation',
    summary:
      'Pull accurate multi-level or parts-only Bills of Materials directly from 3D CAD properties into your Excel template.',
    inputs: '3D Assembly tree & custom properties (Part No, Material, Spec, Weight, Cut Size)',
    outputs: 'Formatted Excel/CSV BOM grouped by Make, Bought-out, Sheet Metal & Fasteners',
  },
  {
    code: 'MODULE 03',
    title: 'BOM Comparison & Revision Diff',
    summary:
      'Stop checking long Excel BOMs line by line. Automatically detect every change between two revisions or two BOM files.',
    inputs: 'Old vs. New BOM, Drawing BOM vs. 3D Model BOM, or Customer BOM sheet',
    outputs: 'Color-coded difference report: Added, Removed, Qty Changed & Description Changed',
  },
  {
    code: 'MODULE 04',
    title: 'Title Block & Custom Property Batch Editor',
    summary:
      'Update project numbers, revision notes, approvals, material specs, and part descriptions across 100+ files in one run.',
    inputs: 'Target CAD folder or Excel master property sheet',
    outputs: 'Updated 3D models & 2D drawing title blocks with zero missed sheets',
  },
  {
    code: 'MODULE 05',
    title: 'Design Rule, Weight & Duplicate Checks',
    summary:
      'Catch engineering mistakes before releasing drawings to purchase or fabrication, and stop recreating existing parts.',
    inputs: 'Company CAD naming rules, standard property checklist & existing part folder',
    outputs: 'Pre-release error checklist, weight/material summary & similar-part match report',
  },
  {
    code: 'MODULE 06',
    title: 'Customized CAD Automation (As Per Request)',
    summary:
      'Built from mechanical design engineering experience—any repetitive CAD step you do daily can be automated for your team.',
    inputs: 'Your current manual CAD workflow, sample files & desired output format',
    outputs: 'Dedicated one-click utility tailored to your SOLIDWORKS, Solid Edge, or AutoCAD',
  },
];

export const ERP_STACK_TAGS = [
  'ERP BOM vs 3D CAD Compare',
  'Custom Web Applications',
  'Read-Only SQL / API / ODBC',
  'Excel / CSV Automation',
  'MIS & Power BI Ready',
];

export const ERP_FLOW_STEPS = [
  { num: '01', title: 'READ INPUTS', sub: '3D CAD + ERP data' },
  { num: '02', title: 'MATCH CODES', sub: 'Part codes & qty' },
  { num: '03', title: 'AUTOMATE', sub: 'Web app & MIS rules' },
  { num: '04', title: 'DELIVER', sub: 'Browser portal / Excel' },
];

export const ERP_USE_CASES = [
  'ERP BOM vs 3D CAD compare',
  'Custom web enterprise portals',
  'Inventory & shortage tracking',
  'Purchase & production MIS',
];

export const ERP_TOOLS = [
  {
    code: 'TOOL 01 / ERP ↔ 3D CAD COMPARISON',
    title: 'ERP BOM vs. 3D CAD Part Code Comparison',
    icon: 'swap',
    description:
      'Automatically compare all ERP BOM part codes, item descriptions, units, and quantities against your 3D CAD assembly BOM within minimum time—eliminating manual line-by-line checking.',
    dataRequired: '3D CAD assembly / drawing BOM · ERP BOM structure · ERP item code master',
    whatYouGet: 'Matched & mismatched part codes · missing ERP/CAD items · qty variance sheet',
    footerTag: '3D CAD + ERP CODE CHECK',
    serviceValue: 'ERP BOM vs 3D CAD code comparison',
  },
  {
    code: 'TOOL 02 / CUSTOM WEB APPLICATIONS',
    title: 'Customized Web & Enterprise Systems',
    icon: 'globe',
    description:
      'Browser-based internal web apps and enterprise management portals built strictly around your customer requirement—for order tracking, BOM/item search, workflow approvals, and live operational dashboards.',
    dataRequired: 'Your workflow rules · user roles · Excel/ERP data sources · reporting needs',
    whatYouGet: 'Custom browser-based app · multi-user login · live search, forms & Excel/PDF exports',
    footerTag: 'CUSTOM WEB SYSTEM',
    serviceValue: 'Custom web & enterprise application',
  },
  {
    code: 'TOOL 03 / MATERIAL CONTROL',
    title: 'Material Shortage & Inventory Analyzer',
    icon: 'grid',
    description:
      'Know which production orders are at risk because of missing materials, and identify slow-moving or dead stock by combining stock, BOM demand, consumption, and open purchase orders.',
    dataRequired: 'Item master · BOM · stock · allocations · open POs · production orders',
    whatYouGet: 'Shortage quantity · affected orders · slow/dead stock list · purchase action sheet',
    footerTag: 'INVENTORY + PRODUCTION',
    serviceValue: 'ERP SQL / API data & MIS automation',
  },
  {
    code: 'TOOL 04 / PURCHASE & DELIVERY CONTROL',
    title: 'Pending PO & Order Delivery Risk Tracker',
    icon: 'clock',
    description:
      'Track overdue supplier deliveries alongside customer sales orders at risk of missing promised dates—linking purchase follow-up, production status, and dispatch readiness.',
    dataRequired: 'PO lines · supplier master · sales orders · production & dispatch status',
    whatYouGet: 'Overdue PO list · supplier follow-up sheet · at-risk customer orders & escalation view',
    footerTag: 'PURCHASE + DELIVERY CONTROL',
    serviceValue: 'ERP SQL / API data & MIS automation',
  },
];

export const DEMO_OUTPUT_TABS = [
  {
    id: 'cad-export',
    label: '01 / Auto Export & BOM',
    title: 'Sample Auto CAD Export + Extracted Excel BOM',
    subtitle: 'Illustrative demo output generated from a sample conveyor frame assembly',
    columns: ['Part Code', 'Description', 'Material', 'Qty', 'Auto Exports', 'Status'],
    rows: [
      ['SRM-101-R2', 'Main Side Frame LH', 'MS IS2062 (6mm)', '2', 'PDF · STEP · DXF', 'EXPORTED'],
      ['PLT-204-R1', 'Drive Motor Mounting Plate', 'SS 304 (8mm)', '1', 'PDF · STEP · DXF', 'EXPORTED'],
      ['SHF-308-R0', 'Idler Roller Shaft Ø35', 'EN8', '4', 'PDF · STEP', 'EXPORTED'],
      ['STD-BRG-04', 'Pillow Block Bearing UCP206', 'Bought-Out', '8', 'BOM Row Only', 'MATCHED'],
    ],
    footnote: 'Files named automatically as PartCode_Rev.ext in organized PDF / STEP / DXF folders.',
  },
  {
    id: 'bom-compare',
    label: '02 / BOM Comparison',
    title: 'Sample BOM Comparison Report (Rev A vs. Rev B)',
    subtitle: 'Illustrative demo diff detecting changes between two assembly revisions',
    columns: ['Part Code', 'Item Description', 'Rev A Qty', 'Rev B Qty', 'Change Type', 'Action'],
    rows: [
      ['SRM-101-R2', 'Main Side Frame LH', '2', '2', 'REV UPDATED', 'Re-issue DXF/PDF'],
      ['GUS-118-R0', 'Corner Stiffener Rib (4mm)', '0', '6', 'ADDED', 'Create ERP Item'],
      ['PLT-204-R1', 'Drive Motor Mounting Plate', '2', '1', 'QTY CHANGED (-1)', 'Update PO Qty'],
      ['COV-090-R0', 'Legacy Chain Guard', '1', '0', 'REMOVED', 'Hold Fabrication'],
    ],
    footnote: 'Eliminates line-by-line Excel checking across large multi-level machine BOMs.',
  },
  {
    id: 'erp-cad',
    label: '03 / ERP vs. 3D CAD Check',
    title: 'Sample ERP BOM vs. 3D CAD Part Code Verification',
    subtitle: 'Illustrative demo audit comparing ERP BOM codes against 3D assembly structure',
    columns: ['Part Code', '3D CAD Qty', 'ERP BOM Qty', 'Unit', 'Check Result', 'Next Step'],
    rows: [
      ['SRM-101-R2', '2', '2', 'NOS', 'MATCHED', 'Ready for Release'],
      ['GUS-118-R0', '6', '—', 'NOS', 'MISSING IN ERP', 'Add Code in ERP'],
      ['PLT-204-R1', '1', '2', 'NOS', 'QTY MISMATCH', 'Correct ERP BOM'],
      ['FST-M10-30', '—', '24', 'NOS', 'EXTRA IN ERP', 'Verify Hardware'],
    ],
    footnote: 'Compares all ERP item codes, units, and quantities against 3D CAD in minimum time.',
  },
  {
    id: 'web-app',
    label: '04 / Custom Web Portal',
    title: 'Sample Browser-Based Enterprise Tracking Web App',
    subtitle: 'Illustrative demo view of a custom multi-user browser portal built to workflow',
    columns: ['Work Order', 'Machine / Assembly', 'CAD Release', 'ERP BOM Check', 'Stage', 'Owner'],
    rows: [
      ['WO-2041', 'Infeed Belt Conveyor 3.2m', 'PDF/STEP/DXF Ready', '100% Matched', 'IN FABRICATION', 'Design Team'],
      ['WO-2042', 'Carton Packer Sub-Frame', 'Rev B Updated', '2 Code Mismatches', 'PENDING CHECK', 'Purchase / Engg'],
      ['WO-2043', 'SS Hopper & Chute Unit', 'DXF Flat Exported', '100% Matched', 'LASER CUTTING', 'Production'],
      ['WO-2044', 'Rotary Indexing Table', 'In Progress', 'Pending CAD Export', '3D MODELLING', 'Mechanical Engg'],
    ],
    footnote: 'Accessible from any company browser with role-based logins, search filters & Excel export.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    code: 'OPTION 01 / START SMALL',
    title: 'Pilot / Single-Task Trial',
    description:
      'Pick one repetitive bottleneck—such as batch PDF/STEP/DXF export for one machine or comparing one assembly BOM against your ERP—and verify the time saved before scaling.',
  },
  {
    code: 'OPTION 02 / ONE-TIME BUILD',
    title: 'Custom CAD Tool or Web App',
    description:
      'Scope a dedicated CAD macro, BOM comparison tool, or customized browser-based web portal built to your exact templates, naming rules, and approval workflow.',
  },
  {
    code: 'OPTION 03 / ONGOING SUPPORT',
    title: 'Continuous Automation Partner',
    description:
      'Ongoing updates whenever your CAD version upgrades, drawing title blocks change, new ERP fields are added, or new mechanical design / reporting needs arise.',
  },
];

export const INDUSTRIES = [
  'Machine building & SPM',
  'Packaging machinery',
  'Conveyor & material handling',
  'Sheet metal & fabrication',
  'Industrial automation',
  'Process equipment',
  'Manufacturing & job shops',
  'Product engineering teams',
];

export const APPROACH_STEPS = [
  {
    code: '01 / UNDERSTAND',
    title: 'Map the manual bottleneck',
    description: 'Review your repetitive CAD exports, BOM checks, ERP reports, or web app needs.',
  },
  {
    code: '02 / ASSESS',
    title: 'Check CAD, ERP & user workflow',
    description: 'Verify CAD versions, part properties, read-only ERP access, and role requirements.',
  },
  {
    code: '03 / BUILD',
    title: 'Customize to your exact rules',
    description: 'Develop the exact automation or web system around your templates, codes, and workflow.',
  },
  {
    code: '04 / DELIVER',
    title: 'Test & deploy with your team',
    description: 'Validate on real assemblies, ERP records, or browser workflows with clear usage steps.',
  },
];

export const FAQS = [
  {
    q: 'What does MECHAUTOSYNC provide?',
    a: 'MECHAUTOSYNC delivers Custom ERP Development built around your operations, Existing ERP Customization & Automation (new modules, SQL/API/CAD integration, and automated workflows), CAD workflow automation (SOLIDWORKS, Siemens Solid Edge, AutoCAD), ERP BOM vs. 3D CAD part-code comparison, and custom browser-based enterprise web applications.',
  },
  {
    q: 'Can you customize or extend our existing ERP without replacing it?',
    a: 'Yes. If you already use ERP software that lacks production tracking, custom dashboards, approval flows, or CAD/Excel integration, we build tailored extension modules, automated reports, email alerts, and safe read-only SQL/API connectors around your existing system.',
  },
  {
    q: 'Which CAD software and tasks can you automate?',
    a: 'We work with SOLIDWORKS, Siemens Solid Edge, AutoCAD, and compatible CAD platforms. Common automations include one-click PDF, STEP, and DXF saving (including sheet-metal flat patterns), automatic BOM generation into Excel, BOM revision comparison, batch title-block and custom property updates, release checks, and custom tools built around your company workflow.',
  },
  {
    q: 'How do you protect confidential CAD drawings and ERP data?',
    a: 'As a mechanical design engineer, confidentiality is built into how we work. Your 3D models, 2D manufacturing drawings, BOMs, and ERP structures remain strictly private, and we are ready to sign an NDA before reviewing project files or sample data.',
  },
  {
    q: 'Do you also build customized web browsing applications?',
    a: 'Yes. Alongside CAD and ERP automation, we develop customized browser-based web applications and internal enterprise portals tailored to your business workflow—such as order tracking, BOM and item lookup portals, production/purchase status dashboards, approval workflows, and Excel/PDF export tools accessible right from a web browser.',
  },
  {
    q: 'How does ERP BOM vs. 3D CAD comparison save time?',
    a: 'Instead of an engineer or purchase coordinator manually checking hundreds of part codes in Excel, our automated comparison cross-checks all ERP BOM part codes, item descriptions, units, and quantities against your 3D CAD assembly within minimum time—immediately listing missing codes, quantity mismatches, and unapproved changes.',
  },
  {
    q: 'Do you support remote clients outside Ahmedabad?',
    a: 'Yes. While we are based in Ahmedabad, Gujarat (India), we provide remote CAD automation, ERP data integration, custom web application development, and engineering support for clients across India and worldwide.',
  },
  {
    q: 'Is ERP data integration safe for our live ERP database?',
    a: 'Yes. We use authorised read-only SQL views, approved APIs, or ODBC connections (or exported ERP BOM/item sheets if preferred) to compare data and generate MIS dashboards without altering live ERP records.',
  },
];

export const CUSTOM_ERP_MODULES = [
  {
    code: '01',
    icon: 'factory',
    title: 'Production Management',
    items: [
      'Production planning and scheduling',
      'Work order management',
      'Job tracking',
      'Machine utilization',
      'Production status monitoring',
      'Rejection and scrap tracking',
    ],
  },
  {
    code: '02',
    icon: 'boxes',
    title: 'Inventory Management',
    items: [
      'Raw material management',
      'Stock in / stock out',
      'Minimum stock alerts',
      'Material tracking',
      'Warehouse management',
      'Material consumption reports',
    ],
  },
  {
    code: '03',
    icon: 'shopping',
    title: 'Purchase Management',
    items: [
      'Purchase requisitions',
      'Purchase order generation',
      'Supplier management',
      'Purchase tracking',
      'Pending purchase reports',
    ],
  },
  {
    code: '04',
    icon: 'users',
    title: 'Sales & Customer Management',
    items: [
      'Customer database',
      'Sales order management',
      'Quotation generation',
      'Order tracking',
      'Delivery management',
      'Customer history',
    ],
  },
  {
    code: '05',
    icon: 'wrench',
    title: 'Job Work & Vendor Management',
    items: [
      'Job work orders',
      'Vendor allocation',
      'Material issue and receipt',
      'Job status tracking',
      'Vendor performance reports',
    ],
  },
  {
    code: '06',
    icon: 'receipt',
    title: 'Accounts & Business Reports',
    items: [
      'Invoice management',
      'Payment tracking',
      'Customer outstanding reports',
      'Job-wise costing',
      'Profit and loss reports',
    ],
  },
  {
    code: '07',
    icon: 'chart',
    title: 'Management Dashboard',
    items: [
      'Business performance',
      'Pending orders',
      'Production overview',
      'Inventory status',
      'Purchase status',
      'Management reports',
    ],
  },
];

export const ERP_CUSTOMIZATION_CAPABILITIES = [
  {
    code: '01',
    icon: 'puzzle',
    title: 'Custom ERP Modules',
    items: [
      'Develop additional modules according to requirements.',
      'Add new features to existing ERP.',
      'Customize business workflows.',
      'Add approval systems.',
      'Create customer-specific functionalities.',
    ],
  },
  {
    code: '02',
    icon: 'barChart',
    title: 'ERP Dashboard & Reporting',
    items: [
      'Custom management dashboards.',
      'Production reports.',
      'Inventory reports.',
      'Purchase pending reports.',
      'Order delivery reports.',
      'Customized Excel and PDF reports.',
    ],
  },
  {
    code: '03',
    icon: 'database',
    title: 'ERP Data Integration',
    items: [
      'SQL database integration.',
      'API integration.',
      'Excel integration.',
      'CAD software integration.',
      'External application integration.',
      'Automated data synchronization.',
    ],
  },
  {
    code: '04',
    icon: 'workflow',
    title: 'ERP Workflow Automation',
    items: [
      'Automatic report generation.',
      'Automatic email notifications.',
      'Approval workflow automation.',
      'Data extraction and processing.',
      'Repetitive task automation.',
      'Automated alerts and reminders.',
    ],
  },
  {
    code: '05',
    icon: 'gauge',
    title: 'ERP Performance & Data Analysis',
    items: [
      'Bulk data extraction.',
      'Material shortage analysis.',
      'Slow-moving inventory analysis.',
      'Pending purchase analysis.',
      'Customer order tracking.',
      'Customized business intelligence reports.',
    ],
  },
];

export const ERP_PROCESS_STEPS = [
  {
    code: '01',
    title: 'Understand Existing Business Workflow',
    description:
      'Review your shop-floor, purchase, inventory, accounts, and approval steps to map how your team actually operates.',
  },
  {
    code: '02',
    title: 'Identify Missing Features & Requirements',
    description:
      'Pinpoint bottlenecks, manual Excel workarounds, reporting gaps, and exact custom ERP modules needed.',
  },
  {
    code: '03',
    title: 'Develop, Customize & Integrate',
    description:
      'Build tailored ERP modules, dashboards, SQL/API connectors, and automated workflows around your rules.',
  },
  {
    code: '04',
    title: 'Testing, Implementation & Support',
    description:
      'Validate against live operational data, onboard your staff smoothly, and provide ongoing enhancement support.',
  },
];

export const ENQUIRY_SERVICE_OPTIONS = [
  'Custom ERP Development',
  'Existing ERP Customization & Automation',
  'CAD automation (PDF / STEP / DXF / BOM)',
  'BOM generation & BOM comparison',
  'ERP BOM vs 3D CAD code comparison',
  'Custom web & enterprise application',
  'Custom CAD tool / macro request',
  'ERP SQL / API data & MIS automation',
  'Mechanical design & reverse engineering',
  'Not sure yet – discuss my challenge',
];
