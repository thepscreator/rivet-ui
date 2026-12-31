// Compile each task to standalone TSX. No demo state is imported by the library.
import { format } from "prettier";
export function tasks(specs, native) {
  const result = new Map(),
    B = native ? "View" : "div",
    T = native ? "Text" : "span",
    event = native ? "onPress" : "onClick";
  const line = (expr, style = "") =>
    `<${T} ${style ? "style={{" + style + "}}" : ""}>{${expr}}</${T}>`;
  const button = (label, fn, disabled = "false") =>
    `<Button disabled={${disabled}} ${event}={()=>{${fn}}}>{${label}}</Button>`;
  const field = (label, key = "v", set = "set", extra = "") =>
    `<Input ${native ? "accessibilityLabel" : "aria-label"}="${label}" placeholder="${label}" value={${key}} ${native ? "onChangeText={" + set + "}" : "onChange={e=>(" + set + ")(e.currentTarget.value)}"} ${extra}/>`;
  const controls = "value={v} onValueChange={set}";
  const progress = (value, label = "Completion") =>
    `<Progress ${native ? "label" : "aria-label"}="${label}" value={${value}}/>`;
  function add(name, task, initial, body, setup = "") {
    if (result.has(name) || !body.includes("<" + name)) throw Error(name);
    const state =
      initial === null ? "" : "const [v,set]=React.useState(" + initial + ");";
    const code = `(){${state}${setup}return <${B} style={{display:"flex",flexDirection:"column",gap:14,width:"100%",maxWidth:390}}>${body}</${B}>}`;
    result.set(name, { task, code });
  }
  const original = (name) =>
    specs.find((s) => s.name === name)[native ? "native" : "web"];
  const bind = (name) =>
    original(name)
      .replace(/ defaultValue(?:=\{[^}]*\}|='[^']*')?/, "")
      .replace("/>", " " + controls + "/>");
  const cycle = (label, n) =>
    button(JSON.stringify(label), "set((v+1)%" + n + ")");

  const act = (name, task, label, fn, output, initial = 0, extra = "") =>
    add(
      name,
      task,
      initial,
      `<${name} label="${label}" onPress={()=>{${fn}}}/>` + output,
      extra,
    );
  const frame = (expr, bg, style = "") =>
    line(
      expr,
      `backgroundColor:${bg},color:"white",padding:18,borderRadius:12,fontSize:18,fontWeight:"600",${style}`,
    );
  const dark = '"#212338"';
  add(
    "Accordion",
    "Check shipping terms before choosing delivery",
    false,
    '<Toggle label="Express delivery" value={v} onValueChange={set}/>' +
      '<Accordion summary="Delivery window">{v?"Express · 1 day · $12":"Standard · 5 days · Free"}</Accordion>',
  );
  add(
    "Alert",
    "Validate a project name inline",
    '""',
    field("Project name") +
      '<Alert variant={v.trim()?"success":"danger"}>{v.trim()?"Ready to create "+v:"Enter a project name"}</Alert>',
  );
  add(
    "Avatar",
    "Build initials from a display name",
    '"Ada Chen"',
    field("Display name") +
      '<Avatar>{v.trim().split(/\\s+/).slice(0,2).map(s=>s.charAt(0)).join("").toUpperCase()||"?"}</Avatar>',
  );
  add(
    "Badge",
    "Mark a draft ready for review",
    false,
    '<Badge variant={v?"success":"neutral"}>{v?"Ready":"Draft"}</Badge>' +
      button('v?"Return to drafts":"Submit for review"', "set(!v)"),
  );
  add(
    "Button",
    "Add a page to a notebook",
    1,
    button('"Add page"', "set(v+1)") +
      line('"▤ ".repeat(v%12||12)+" · Page "+v'),
  );
  add(
    "Card",
    "Compare monthly and annual billing",
    false,
    "<Card>" +
      line('v?"Annual · $96 · Save $24":"Monthly · $10"') +
      "</Card>" +
      button('v?"Pay monthly":"Pay yearly"', "set(!v)"),
  );
  add(
    "Checkbox",
    "Calculate gift wrapping at checkout",
    false,
    (native
      ? '<Checkbox label="Gift wrap" value={v} onValueChange={set}/>'
      : "<label><Checkbox checked={v} onChange={()=>set(!v)}/> Gift wrap</label>") +
      line('"Total $"+(24+(v?4:0))'),
  );
  add(
    "Dialog",
    "Confirm removing a local draft",
    false,
    "{v?" +
      button('"Restore draft"', "set(false)") +
      ":" +
      button(
        '"Delete draft"',
        native ? "open(true)" : "ref.current?.showModal()",
      ) +
      "}" +
      (native
        ? '<Dialog title="Delete draft?" visible={shown} onClose={()=>open(false)}>' +
          button('"Delete"', "open(false);set(true)") +
          "</Dialog>"
        : '<Dialog ref={ref} aria-label="Delete draft?">Delete draft?' +
          button('"Cancel"', "ref.current?.close()") +
          button('"Delete"', "ref.current?.close();set(true)") +
          "</Dialog>"),
    native
      ? "const [shown,open]=React.useState(false);"
      : "const ref=React.useRef<HTMLDialogElement>(null);",
  );
  add(
    "Input",
    "Preview a public profile URL",
    '"Ari Lane"',
    field("Name") +
      line('"people/"+v.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-")'),
  );
  add(
    "Progress",
    "Pack a four item travel kit",
    0,
    progress("25*v") +
      button(
        '["Pack map","Pack flask","Pack torch","Pack tent","Unpack"][v]',
        "set((v+1)%5)",
      ),
  );
  add(
    "Select",
    "Set team permissions",
    0,
    (native
      ? '<Select label="Role" items={["Editor","Viewer"]} value={v} onChange={set}/>'
      : '<Select aria-label="Role" value={v} onChange={e=>set(+e.target.value)}><option value={0}>Editor</option><option value={1}>Viewer</option></Select>') +
      field(
        "Shared note",
        "note",
        "edit",
        native ? "editable={!v}" : "disabled={!!v}",
      ),
    'const [note,edit]=React.useState("Meeting at noon");',
  );
  add(
    "Slider",
    "Scale a reading sample",
    40,
    (native
      ? '<Slider label="Text size" value={v} onValueChange={set}/>'
      : '<Slider aria-label="Text size" value={v} onChange={e=>set(+e.target.value)}/>') +
      line('"Letterpress"', "fontSize:14+v*.26"),
  );
  add(
    "Switch",
    "Mask a balance in privacy mode",
    true,
    (native
      ? '<Switch accessibilityLabel="Privacy" value={v} onValueChange={set}/>'
      : '<Switch aria-label="Privacy" checked={v} onChange={()=>set(!v)}/>') +
      frame('v?"••••••":"$1,840.00"', dark),
  );
  add(
    "Tabs",
    "Navigate a trip itinerary",
    0,
    '<Tabs items={["Today","Tomorrow"]} value={v} onChange={set}/>' +
      line('v?"08:00 · Glacier walk":"16:30 · Ferry to Vík"'),
  );
  add(
    "DuskSwitch",
    "Follow the light as the sun moves",
    false,
    '<DuskSwitch label="Night" value={v} onValueChange={set} onProgressChange={light}/>' +
      line(
        'v?"Night watch":"Day shift"',
        'padding:24,backgroundColor:"rgb("+x+","+x+","+(x+15)+")",color:x<118?"white":"black"',
      ),
    "const [t,light]=React.useState(0);const x=Math.round(240-220*t);",
  );
  add(
    "HorizonDial",
    "Set the length of a shadow",
    38,
    '<HorizonDial label="Sun elevation" valueText={Math.round(v*.9)+"°"} ' +
      controls +
      "/>" +
      line(
        '"▌"+"━".repeat(Math.round(14*(100-v)/100))',
        'fontSize:16,color:"#997442"',
      ),
  );
  add(
    "PrismSwitch",
    "Choose an editing tool",
    0,
    '<PrismSwitch label="Tool" items={["Write","Read","Count"]} ' +
      controls +
      "/>{v===0?" +
      field("Draft", "note", "edit") +
      ":" +
      line('v===1?note:note.length+" characters"') +
      "}",
    'const [note,edit]=React.useState("Small hours");',
  );
  add(
    "AgentBloom",
    "Inspect a three step review",
    0,
    '<AgentBloom status={v===3?"complete":v?"working":"idle"} label="Review" progress={100*v/3} detail={v+" of 3 checks"}/>' +
      button(
        '["Check spelling","Check links","Check credits","Reset"][v]',
        "set((v+1)%4)",
      ),
  );
  function controlled(name, task, initial, expr, style = "") {
    add(name, task, initial, bind(name) + line(expr, style));
  }
  controlled(
    "TextArea",
    "Estimate narration time at 150 words per minute",
    '""',
    'Math.ceil(v.trim().split(/\\s+/).filter(Boolean).length/2.5)+" seconds"',
  );
  controlled(
    "PasswordInput",
    "Flag short sample passwords without echoing them",
    '""',
    'v.length>=12?"Length requirement met":(12-v.length)+" characters left"',
  );
  controlled(
    "SearchInput",
    "Find projects by partial name",
    '""',
    '["Solaris","Tidal pool","Solstice"].filter(x=>x.toLowerCase().includes(v.toLowerCase())).join(" · ")||"No matching projects"',
  );
  controlled(
    "PinInput",
    "Unlock a practice puzzle with 314159",
    '""',
    'v.length<6?"Hint · First six digits of pi":v==="314159"?"Unlocked · π":"Try again"',
  );
  controlled(
    "NumberInput",
    "Quote a team subscription",
    3,
    '"$"+(12*v)+" per month"',
  );
  controlled(
    "RadioGroup",
    "Compare plan storage limits",
    0,
    '["1 GB","50 GB","1 TB"][v]+" storage"',
  );
  controlled(
    "ChipGroup",
    "Narrow a project reading list",
    "[0]",
    '["Color systems","Rust by example","Interview guide"].filter((x,i)=>v.includes(i)).join(" · ")||"Choose a topic"',
  );
  controlled(
    "Rating",
    "Route feedback by satisfaction",
    4,
    'v<4?"What could we improve?":"What did you love?"',
  );
  controlled(
    "ColorPicker",
    "Proof a brand swatch with its hex code",
    '"#168370"',
    "v",
    'borderLeftWidth:36,borderLeftColor:v,padding:12,backgroundColor:v+"22"' +
      (native ? "" : ',borderLeftStyle:"solid"'),
  );
  controlled(
    "Toggle",
    "Emphasize a headline",
    false,
    '"The evening edition"',
    'fontWeight:v?"900":"400",fontSize:24',
  );
  controlled(
    "Pagination",
    "Browse a monthly almanac",
    1,
    '["January","February","March","April","May","June","July","August","September","October","November","December"][v-1]+" · "+new Date(2028,v,0).getDate()+" days"',
  );
  add(
    "Breadcrumbs",
    "Jump between folder levels",
    2,
    '<Breadcrumbs items={["Home","Photos","July"]} onSelect={set}/>' +
      line('["Photos · Notes","June · July","Lake.jpg · Pine.jpg"][v]'),
  );
  controlled(
    "Stepper",
    "Preview onboarding requirements",
    0,
    '["Choose a username","Select a billing period","Confirm your details"][v]',
  );
  controlled(
    "Carousel",
    "Match a tour slide to its keyboard shortcut",
    0,
    '["New workspace · N","Invite · I","Publish · P"][v]',
  );
  add(
    "Menu",
    "Duplicate or archive the top draft",
    1,
    '<Menu label="Drafts" items={["Duplicate","Archive"]} onSelect={i=>set(i?Math.max(0,v-1):v+1)}/>' +
      line('v+" active · "+(v?"Draft "+v:"Inbox empty")'),
  );
  add(
    "ActionBar",
    "Format a live headline",
    1,
    '<ActionBar items={["Normal","Bold","Italic"]} onSelect={set}/>' +
      line(
        '"Typesetting"',
        'fontWeight:v===1?"900":"400",fontStyle:v===2?"italic":"normal",fontSize:24',
      ),
  );
  add(
    "Tooltip",
    "Explain a per seat estimate",
    2,
    '<NumberInput label="Seats" min={1} max={10} ' +
      controls +
      '/><Tooltip label={"Why $"+v*5+"?"} message={v+" seats at $5 each"}/>',
  );
  add(
    "Toast",
    "Acknowledge a saved snapshot",
    0,
    button('"Save snapshot"', "set(v+1)") +
      '{v>0&&<Toast key={v} message={"Saved revision "+v} duration={3000}/>}',
  );
  add(
    "Banner",
    "Dismiss a maintenance notice for this session",
    true,
    '{v?<Banner message="Maintenance at 22:00 UTC" onDismiss={()=>set(false)}/>:' +
      button('"Show notice"', "set(true)") +
      "}",
  );
  add(
    "EmptyState",
    "Create the first board in an empty workspace",
    false,
    '{v?<Card>Untitled board</Card>:<EmptyState title="No boards" message="Start with a blank canvas" action="Create board" onPress={()=>set(true)}/>}',
  );
  for (const [name, task, done] of [
    ["Spinner", "Run a short focus interval", "Interval complete"],
    [
      "Skeleton",
      "Preview a delayed article layout",
      "Field notes · The midnight sun",
    ],
  ])
    add(
      name,
      task,
      false,
      button('"Start preview"', "set(true)", "v") +
        "{v?" +
        (name === "Spinner"
          ? '<Spinner label="Timing 2 seconds"/>'
          : "<Skeleton lines={2}/>") +
        ":" +
        line('finished?"' + done + '":"Ready"') +
        "}",
      "const [finished,finish]=React.useState(false);React.useEffect(()=>{if(v){const id=setTimeout(()=>{finish(true);set(false)},2000);return ()=>clearTimeout(id)}},[v]);",
    );
  add(
    "StatusDot",
    "Signal availability from focus mode",
    true,
    '<StatusDot label={v?"Available":"Focusing"} online={v}/>' +
      button('v?"Start focus":"End focus"', "set(!v)"),
  );
  add(
    "Divider",
    "Separate unread messages from read history",
    true,
    line('"10:40 · Morning brief"') +
      '{v&&<Divider label="Unread"/>}' +
      line('"12:00 · Lunch?"') +
      button('v?"Mark read":"Mark unread"', "set(!v)"),
  );
  add(
    "AvatarGroup",
    "Expand the full attendance list",
    false,
    '<AvatarGroup names={["Ada Lee","Kai Yu","Maya Roy","Sam Fox"]} limit={v?4:2}/>' +
      button('v?"Collapse":"See everyone"', "set(!v)"),
  );
  add(
    "Stat",
    "Compare traffic against last week",
    120,
    '<Stat label="Visits" amount={String(v)} change={v-100}/><NumberInput label="Visits this week" min={0} max={200} ' +
      controls +
      "/>" +
      line('"Last week · 100"'),
  );
  add(
    "ListItem",
    "Edit a profile name in place",
    false,
    '<ListItem title={name||"Guest"} detail="Edit profile" onPress={()=>set(!v)}/>{v&&' +
      field("Name", "name", "edit") +
      "}",
    'const [name,edit]=React.useState("Ari");',
  );
  add(
    "Timeline",
    "Record stages of a print order",
    1,
    '<Timeline items={["Received","Proofed","Printed","Dispatched"].slice(0,v)}/>' +
      button(
        '["","Approve proof","Print","Dispatch","New order"][v]',
        "set(v%4+1)",
      ),
  );
  add(
    "DataTable",
    "Filter a release queue by status",
    false,
    '<DataTable headers={["Project","Status"]} rows={[["Rivet","Live"],["Studio","Draft"]].filter(r=>!v||r[1]==="Draft")}/>' +
      button('v?"All releases":"Drafts only"', "set(!v)"),
  );
  add(
    "CodeBlock",
    "Translate a constant between Rust and TypeScript",
    false,
    '<CodeBlock language={v?"TypeScript":"Rust"} code={v?"const count = 42;":"let count = 42;"}/>' +
      button('v?"Show Rust":"Show TypeScript"', "set(!v)"),
  );
  add(
    "Shortcut",
    "Adapt a search shortcut to the keyboard",
    false,
    '<Shortcut keys={[v?"Ctrl":"⌘","K"]}/>' +
      button('v?"Mac layout":"Windows layout"', "set(!v)"),
  );
  add(
    "Quote",
    "Rotate editorial marginalia",
    0,
    '<Quote text={["Start with a verb.","Cut the first line.","Read it aloud."][v]} author="Editing desk"/>' +
      cycle("Next note", 3),
  );
  add(
    "BarChart",
    "Compare weekday and weekend footfall",
    false,
    '<BarChart data={(v?["Sat","Sun"]:["Thu","Fri"]).map((label,i)=>({label,amount:(v?64:27)+i*12}))}/>' +
      button('v?"Weekdays":"Weekend"', "set(!v)"),
  );
  add(
    "PricingCard",
    "Calculate a plan total for multiple months",
    1,
    '<PricingCard title="Studio" price="$24 / month" features={["5 seats"]} action="Add a month" onPress={()=>set(v+1)}/>' +
      line('v+" months · $"+24*v'),
  );
  add(
    "FeatureCard",
    "Compare included plan features",
    false,
    '<FeatureCard icon={v?"✦":"◇"} title={v?"Studio":"Personal"} detail={v?"Shared drafts and reviews":"Private notebooks"}/>' +
      button('v?"Compare Personal":"Compare Studio"', "set(!v)"),
  );
  controlled(
    "LikeButton",
    "Update a local applause count",
    false,
    '(128+Number(v))+" likes"',
  );
  controlled(
    "BookmarkButton",
    "Add an article to a reading queue",
    false,
    'v?"Saved · The quiet city":"Reading queue empty"',
  );
  add(
    "NotificationBell",
    "Read and clear the latest updates",
    3,
    "<NotificationBell count={v} onPress={()=>set(0)}/>{v===0&&" +
      line('"Read · New reply · Draft saved · Print ready"') +
      "}",
  );
  controlled(
    "FlipCard",
    "Check an answer before continuing",
    false,
    'v?"Remember · Rust generates the library":"Recall the answer before flipping"',
  );
  add(
    "RevealText",
    "Reveal a puzzle clue on demand",
    false,
    button('v?"Hide clue":"Get a hint"', "set(!v)") +
      '{v&&<RevealText text="Look beneath the clock"/>}',
  );
  act(
    "PulseButton",
    "Launch a three second countdown",
    "Start launch",
    "set(v+1)",
    "{v>0&&<Countdown key={v} seconds={3}/>}",
  );
  for (const [name, title, detail, content] of [
    [
      "TiltCard",
      "Spacewalk",
      "Inspect the flight log",
      "EVA 03 · 2h 18m · Hull inspection",
    ],
    [
      "SpotlightCard",
      "Northern lights",
      "Explore the exposure",
      "ISO 1600 · f/2.8 · 8 seconds",
    ],
  ])
    add(
      name,
      detail,
      false,
      "<" +
        name +
        ' title="' +
        title +
        '" detail="' +
        detail +
        '" onPress={()=>set(!v)}/>{v&&<Card>' +
        content +
        "</Card>}",
    );
  add(
    "MagneticButton",
    "Open a newsletter signup field",
    false,
    '<MagneticButton title={v?"Close":"Subscribe"} onPress={()=>set(!v)}/>{v&&' +
      field("Email", "email", "edit") +
      "}",
    'const [email,edit]=React.useState("");',
  );
  for (const [name, task, text] of [
    ["Typewriter", "Rehearse a dialogue line", "Where did the moon go?"],
    ["StaggerText", "Proof the rhythm of a headline", "A city wakes at dawn"],
    ["ScrambleText", "Decode a custom call sign", "STATION NINE"],
  ])
    add(
      name,
      task,
      JSON.stringify(text),
      field("Script") +
        button('"Play line"', "play(v);next(i=>i+1)", "!v.trim()") +
        "<" +
        name +
        " key={take} text={script}/>",
      "const [script,play]=React.useState(v);const [take,next]=React.useState(0);",
    );
  add(
    "NumberTicker",
    "Count a donation toward a goal",
    25,
    '<NumberTicker target={v} prefix="$"/>' +
      progress("v", "Donation goal") +
      button('"Give $5 locally"', "set(v+5)", "v>=100"),
  );
  controlled(
    "RotatingText",
    "Match a project phase to a deliverable",
    0,
    '["Sketch the layout","Implement the view","Check the live URL"][v]',
  );
  add(
    "CommandPalette",
    "Run text transformations",
    '"Hello world"',
    field("Draft") +
      '<CommandPalette items={["Uppercase","Lowercase","Reverse"]} onRun={x=>set(x==="Reverse"?Array.from(v).reverse().join(""):x==="Uppercase"?v.toUpperCase():v.toLowerCase())}/>',
  );
  controlled(
    "TagInput",
    "Compose a hashtag footer",
    '["Motion"]',
    'v.map(x=>"#"+x.replace(/\\s+/g,"")).join(" ")||"No tags"',
  );
  controlled(
    "FilterList",
    "Count matching project phases",
    '""',
    '["Design","Build","Deploy"].some(x=>x.toLowerCase()===v.toLowerCase())?"Exact match":"Type a full phase name"',
  );
  controlled(
    "PasswordMeter",
    "Check a sample against all three password rules",
    '""',
    'v.length>=12&&/\\d/.test(v)&&/[^a-zA-Z0-9\\s]/.test(v)?"Requirements met":"Use a sample only"',
  );
  add(
    "Checklist",
    "Unlock a release after three checks",
    "[0]",
    bind("Checklist") +
      progress("100*v.length/3") +
      button(
        'released?"Released":"Release locally"',
        "finish(true)",
        "v.length!==3||released",
      ),
    "const [released,finish]=React.useState(false);",
  );
  controlled(
    "Poll",
    "Preview the vote total before and after voting",
    '""',
    '(20+Number(!!v))+" votes · "+(v||"No selection")',
  );
  controlled(
    "QuizCard",
    "Give a hint after an incorrect answer",
    '""',
    '!v?"Choose a planet":v==="Saturn"?"Its rings contain ice.":"Think of a gas giant."',
  );
  add(
    "FlashcardDeck",
    "Track geography revision across cards",
    0,
    bind("FlashcardDeck") +
      button(
        'seen.includes(v)?"Learned":"Mark learned"',
        "mark([...seen,v])",
        "seen.includes(v)",
      ) +
      progress("seen.length*50"),
    "const [seen,mark]=React.useState<number[]>([]);",
  );
  controlled(
    "TreeView",
    "Count files in expanded folders",
    "[] as number[]",
    'v.reduce((n,i)=>n+(i===0?2:1),0)+" visible files"',
  );
  add(
    "SortableTable",
    "Rank projects and filter quiet repositories",
    false,
    '<SortableTable headers={["Project","Stars"]} rows={[["Atlas","42"],["Dawn","130"],["Fog","8"]].filter(r=>!v||+r[1]>=20)}/>' +
      button('v?"Include all":"20 stars or more"', "set(!v)"),
  );
  controlled(
    "PagedList",
    "Track the visible slice of a short list",
    0,
    'v?"Showing 3 of 3":"Showing 1–2 of 3"',
  );
  controlled(
    "RangePicker",
    "Filter prints by a dollar price band",
    "[20,75]",
    '[12,32,49,76,92].filter(x=>x>=v[0]&&x<=v[1]).map(x=>"$"+x).join(" · ")||"No prints"',
  );
  controlled(
    "SeekBar",
    "Scrub through chapter captions",
    42,
    '["Opening credits","Scene one","Finale","End"][Math.floor(v/60)]',
  );
  add(
    "Countdown",
    "Reveal a timed challenge answer",
    false,
    line('v?"Answer · 144":"12 × 12"') +
      "{v?" +
      button('"Try again"', "set(false)") +
      ":<Countdown seconds={5} onComplete={()=>set(true)}/>}",
  );
  add(
    "Stopwatch",
    "Measure a practice split in milliseconds",
    0,
    '<Stopwatch label="Sprint" onLap={set}/>' +
      line('v?"Last mark · "+v+" ms":"Record a mark"'),
  );
  add(
    "ConfirmButton",
    "Archive a draft with confirmation",
    false,
    "{v?" +
      button('"Restore draft"', "set(false)") +
      ':<ConfirmButton label="Archive draft" onConfirm={()=>set(true)}/>}',
  );
  add(
    "UndoToast",
    "Recover a removed list item",
    false,
    '{v?<Card>Recovered · Field notes</Card>:<UndoToast message="Field notes removed" onUndo={()=>set(true)}/>}',
  );
  controlled(
    "ReorderList",
    "Promote the top queue to a focus lane",
    '["Inbox","Review","Done"]',
    '"Focus first · "+v[0]',
  );
  controlled(
    "Dock",
    "Switch between project workspaces",
    0,
    '["Canvas · 4 layers","Compiler · 2 targets","Release · 5 checks"][v]',
  );
  add(
    "ExpandableCard",
    "Unfold a travel diary with coordinates",
    false,
    bind("ExpandableCard") + "{v&&" + line('"63.4° N · 19.0° W"') + "}",
  );
  controlled(
    "ReactionBar",
    "Tally reactions to a proposal",
    '""',
    '["🔥","🎉","💡"].map((x,i)=>x+" "+(3+i+Number(x===v))).join("   ")',
  );
  controlled(
    "Keypad",
    "Enter a donation in cents",
    '""',
    '"$"+(Number(v)/100).toFixed(2)',
  );
  add(
    "ChatComposer",
    "Build a local message thread",
    "[] as string[]",
    line('v.join("\\n")||"Local conversation"') +
      "<ChatComposer limit={240} onSend={msg=>set([...v,msg])}/>",
  );
  controlled(
    "NotificationStack",
    "Keep unread count in sync with dismissals",
    '["Build passed","Preview ready"]',
    'v.length?v.length+" unread":"All caught up"',
  );
  controlled(
    "AllocationSlider",
    "Split a $600 budget between saving and spending",
    35,
    '"$"+6*v+" saved · $"+(600-6*v)+" available"',
  );
  function sequence(name, task, label, values, style = "") {
    act(
      name,
      task,
      label,
      "set((v+1)%" + values.length + ")",
      frame(JSON.stringify(values) + "[v]", dark, style),
    );
  }
  sequence("OrbitCard", "Cycle mission waypoints", "Next waypoint", [
    "Launch pad · T−10",
    "Parking orbit · 180 km",
    "Transfer · 380,000 km",
  ]);
  act(
    "Waveform",
    "Inspect sample amplitudes",
    "Next sample",
    "set((v+1)%4)",
    progress("[24,87,56,12][v]", "Peak") +
      line('"Peak · "+[24,87,56,12][v]+"%"'),
  );
  act(
    "ConfettiBurst",
    "Award a milestone badge",
    "Claim medal",
    "set(Math.min(3,v+1))",
    '<Badge>{["Beginner","Bronze","Silver","Gold"][v]}</Badge>',
  );
  act(
    "RadarSweep",
    "Filter nearby devices from a sample scan",
    "Scan sample",
    "set((v+1)%3)",
    line('["No scan yet","Watch · 2 m","Watch · 2 m, Lamp · 5 m"][v]'),
  );
  act(
    "HelixCard",
    "Transcribe a DNA sequence to RNA",
    "Transcribe",
    "set(!v)",
    frame('v?"AUG · GCU · UAC":"ATG · GCT · TAC"', dark, "letterSpacing:2"),
    false,
  );
  act(
    "RippleField",
    "Propagate a signal across local nodes",
    "Send pulse",
    "set((v+1)%5)",
    progress("25*v", "Receivers") + line('"● ".repeat(v)+"○ ".repeat(4-v)'),
  );
  sequence(
    "CardFan",
    "Browse a swatch collection",
    "Next print",
    ["Clay · #C65C31", "Pine · #174D40", "Lake · #1274AE"],
    "borderBottomWidth:8,borderBottomColor:['#C65C31','#174D40','#1274AE'][v]" +
      (native ? "" : ",borderBottomStyle:'solid'"),
  );
  sequence("MeteorShower", "Cycle a meteor calendar", "Next shower", [
    "Perseids · August",
    "Leonids · November",
    "Geminids · December",
  ]);
  act(
    "PixelGrid",
    "Generate a seeded pixel stamp",
    "New stamp",
    "set(v+1)",
    line(
      'Array.from({length:5},(_,y)=>Array.from({length:7},(_,x)=>Math.sin((x+1)*(y+1)+v)>0?"■":"□").join(" ")).join("\\n")',
      native ? "fontSize:20" : 'whiteSpace:"pre",fontSize:20',
    ),
  );
  add(
    "Aperture",
    "Freeze a live caption as a snapshot",
    '"Blue hour"',
    field("Caption") +
      '<Aperture label="Capture" onPress={()=>save(v)}/>' +
      frame('shot||"No snapshot"', dark),
    'const [shot,save]=React.useState("");',
  );
  add(
    "DownloadButton",
    "Export a note as a text file",
    '"Field notes"',
    field("Note") +
      (native
        ? '<DownloadButton label="Share note" onPress={()=>{void Share.share({message:v}).catch(()=>fail(true))}}/>{error&&<Text>Sharing unavailable</Text>}'
        : '<DownloadButton label="Download note" onPress={()=>{const a=document.createElement("a");a.href="data:text/plain;charset=utf-8,"+encodeURIComponent(v);a.download="note.txt";a.click()}}/>'),
    native ? "const [error,fail]=React.useState(false);" : "",
  );
  for (const name of ["UploadButton", "OrigamiUpload"])
    add(
      name,
      name === "UploadButton"
        ? "Stage a file and inspect its size"
        : "Fold a local attachment into a draft",
      '""',
      (native
        ? field("Attachment URI", "uri", "edit") +
          "<" +
          name +
          ' label="Attach URI" disabled={!uri.trim()} onPress={()=>set(uri)}/>'
        : '<input type="file" hidden ref={ref} onChange={e=>{const f=e.target.files?.[0];if(f)set(f.name+" · "+f.size+" bytes")}}/><' +
          name +
          ' label="Choose file" onPress={()=>ref.current?.click()}/>') +
        line('v?"Attached locally · "+v:"Nothing attached"'),
      native
        ? 'const [uri,edit]=React.useState("");'
        : "const ref=React.useRef<HTMLInputElement>(null);",
    );
  for (const name of ["SendButton", "CometSend"])
    add(
      name,
      name === "CometSend"
        ? "Transmit a call sign to a local receiver"
        : "Send a message into a local outbox",
      name === "CometSend" ? '"NOVA"' : '""',
      field("Message") +
        "<" +
        name +
        ' label="Send locally" disabled={!v.trim()} onPress={()=>{send(v.trim());set("")}}/>' +
        line('last?"Last message · "+last:"No transmissions"'),
      'const [last,send]=React.useState("");',
    );
  act(
    "RefreshButton",
    "Refresh a local clock",
    "Read clock",
    "set(new Date().toLocaleTimeString())",
    line('v||"Clock paused"'),
    '""',
  );
  add(
    "TrashButton",
    "Remove and restore a print",
    true,
    '{v?<><Card>Sunset print</Card><TrashButton label="Remove" onPress={()=>set(false)}/></>:<UndoToast message="Print removed" onUndo={()=>set(true)}/>}',
  );
  act(
    "CartButton",
    "Add prints and calculate the cart subtotal",
    "Add print",
    "set(v+1)",
    line('v+(v===1?" print":" prints")+" · $"+v*18'),
  );
  act(
    "SparkButton",
    "Generate a two word studio name",
    "Generate name",
    "set((v+1)%9)",
    frame(
      '["Glass","Amber","Night"][v%3]+" "+["Harbor","Press","Atlas"][Math.floor(v/3)]',
      dark,
    ),
  );
  act(
    "MailButton",
    "Open a sample inbox and mark it read",
    "Inbox",
    "set(!v)",
    "{v&&<Card>Ada · Your proof is ready</Card>}" +
      line('read?"0 unread":"1 unread"'),
    false,
    "const [read,mark]=React.useState(false);React.useEffect(()=>{if(v)mark(true)},[v]);",
  );
  act(
    "ChartButton",
    "Switch analytics between orders and revenue",
    "Toggle metric",
    "set(!v)",
    '<BarChart data={[3,6,5].map((n,i)=>({label:["Mon","Tue","Wed"][i],amount:n*(v?18:1)}))}/>' +
      line('v?"Revenue in USD":"Orders"'),
    false,
  );
  act(
    "SunButton",
    "Invert the reading surface",
    "Toggle light",
    "set(!v)",
    line(
      '"A small pool of light"',
      'backgroundColor:v?"#fff2d1":"#192036",color:v?"#191a22":"white",padding:20',
    ),
    false,
  );
  act(
    "CodeButton",
    "Inspect the source behind a badge",
    "Toggle source",
    "set(!v)",
    '{v?<CodeBlock language="TSX" code="<Badge>Live</Badge>"/>:<Badge>Live</Badge>}',
    false,
  );
  act(
    "SearchButton",
    "Open a searchable local library",
    "Find a book",
    "set(!v)",
    '{v&&<FilterList items={["Dune","Emma","Dracula"]}/>}',
    false,
  );
  function pick(name, task, values, style = "") {
    controlled(name, task, 1, JSON.stringify(values) + "[v]", style);
  }
  function scale(name, task, initial, units, preview, style = "") {
    add(
      name,
      task,
      initial,
      bind(name).replace("/>", " valueText={" + units + "}/>") +
        line(preview, style),
    );
  }
  function reveal(name, task, extra) {
    add(name, task, false, bind(name) + "{v&&" + extra + "}");
  }
  pick("MercuryDock", "Navigate a compact workspace", [
    "Inbox · 2 messages",
    "Files · draft.txt",
    "Notes · Buy film",
  ]);
  scale(
    "GravitySlider",
    "Compute the weight of a 2 kg object",
    46,
    '(v/10).toFixed(1)+" m/s²"',
    '"Force · "+(v*.2).toFixed(1)+" N"',
    "paddingTop:v/2",
  );
  pick("FluidTabs", "Filter a photo roll", [
    "Pine · Coast · Dawn",
    "Pine · Dawn",
    "Coast",
  ]);
  add(
    "CrystalCard",
    "Inspect and catalog a mineral specimen",
    false,
    bind("CrystalCard") +
      '{v&&<Toggle label="Collected" value={kept} onValueChange={keep}/>}' +
      line('kept?"In collection":"Unlisted"'),
    "const [kept,keep]=React.useState(false);",
  );
  scale(
    "WaterLens",
    "Magnify a fine print sample",
    48,
    '(1+v/50).toFixed(1)+"×"',
    '"Ag 0123"',
    "fontSize:14+v*.28",
  );
  add(
    "TideSwitch",
    "Hide notifications during a writing session",
    false,
    bind("TideSwitch") +
      field("Draft", "text", "write") +
      "{!v&&<Badge>2 new comments</Badge>}",
    'const [text,write]=React.useState("");',
  );
  add(
    "PrismMixer",
    "Proof a warm or cool color wash",
    38,
    bind("PrismMixer") +
      frame('v>50?"Ember":"Glacier"', '"rgb("+(34+v)+",68,"+(159-v)+")"'),
  );
  add(
    "GlassHourglass",
    "Time a five second breathing break",
    0,
    '<GlassHourglass label="Exhale" value={v*20} valueText={5-v+" s left"}/>' +
      button('at?"Restart":"Start"', "start(Date.now());set(0)"),
    "const [at,start]=React.useState(0);React.useEffect(()=>{if(!at)return;const id=setInterval(()=>{const s=Math.min(5,Math.floor((Date.now()-at)/1000));set(s);if(s===5)clearInterval(id)},200);return ()=>clearInterval(id)},[at]);",
  );
  add(
    "DewCheckbox",
    "Keep a copy after clearing the editor",
    true,
    bind("DewCheckbox") +
      field("Note", "note", "edit") +
      button('"Clear editor"', "if(v)save(note);edit('')", "!note") +
      line('copy?"Backup · "+copy:"No backup"'),
    'const [note,edit]=React.useState("Notes for tomorrow");const [copy,save]=React.useState("");',
  );
  function lighting(name, task, text, on, off) {
    add(
      name,
      task,
      false,
      bind(name) + frame(JSON.stringify(text), 'v?"' + on + '":"' + off + '"'),
    );
  }
  lighting(
    "LavaLamp",
    "Change the ambient reading light",
    "Listening room",
    "#97383f",
    "#212338",
  );
  reveal(
    "IceVault",
    "Explain access before inviting an editor",
    "<Badge>Invitation required</Badge>",
  );
  scale(
    "PearlStepper",
    "Estimate a bracelet quote",
    4,
    'v+" pcs"',
    '"String + beads · $"+(6+v*3)',
  );
  pick(
    "HaloPicker",
    "Preview a gemstone finish",
    ["Opal · satin", "Amber · gloss", "Jade · matte"],
    'backgroundColor:["#635680","#884512","#136047"][v],color:"white",padding:20,borderRadius:24',
  );
  function gauge(name, task, label, start, max, step, unit, plus, minus) {
    add(
      name,
      task,
      start,
      "<" +
        name +
        ' label="' +
        label +
        '" value={100*v/' +
        max +
        '} valueText={v+" / ' +
        max +
        " " +
        unit +
        '"}/>' +
        button(
          JSON.stringify(plus),
          "set(Math.min(" + max + ",v+" + step + "))",
          "v>=" + max,
        ) +
        button(
          JSON.stringify(minus),
          "set(Math.max(0,v-" + step + "))",
          "v===0",
        ),
    );
  }
  gauge(
    "BottleGauge",
    "Track water in a one litre flask",
    "Water",
    500,
    1000,
    125,
    "ml",
    "Refill",
    "Drink",
  );
  act(
    "BubbleLaunch",
    "Release a wish into a local sky",
    "Release",
    "set((v+1)%8)",
    frame('"◌ ".repeat(v)||"Quiet sky"', dark),
  );
  add(
    "BlackHoleDelete",
    "Discard a draft with a recovery path",
    true,
    '{v?<><Card>Draft · Blue hour</Card><BlackHoleDelete label="Discard draft" onPress={()=>set(false)}/></>:<UndoToast message="Draft discarded" onUndo={()=>set(true)}/>}',
  );
  act(
    "PortalButton",
    "Enter a local title designer",
    "Toggle studio",
    "set(!v)",
    "{v&&" +
      field("Title", "word", "edit") +
      "}{v&&<StaggerText key={word} text={word}/>}",
    false,
    'const [word,edit]=React.useState("Eclipse");',
  );
  add(
    "EclipseLoader",
    "Measure a local batch of 12 labels",
    0,
    '<EclipseLoader label="Labels" value={100*v/12} valueText={v+"/12"}/>' +
      button('v===12?"Clear labels":"Create label"', "set((v+1)%13)") +
      line('Array.from({length:v},(_,i)=>"A"+(i+1)).join("  ")'),
  );
  reveal(
    "PaperUniverse",
    "Open a travel note with its location",
    "<Badge>Prague · Vltava</Badge>",
  );
  scale(
    "TimeTravelSlider",
    "Scrub through a seasonal planting calendar",
    42,
    '["Spring","Summer","Autumn","Winter"][Math.min(3,Math.floor(v/25))]',
    '["Sow peas","Pick tomatoes","Plant garlic","Mulch beds"][Math.min(3,Math.floor(v/25))]',
    'backgroundColor:["#215941","#854433","#754876","#30466a"][Math.min(3,Math.floor(v/25))],color:"white",padding:18',
  );
  scale(
    "FilmReel",
    "Step through a ball animation frame by frame",
    3,
    'v+" / 10"',
    '"●"',
    "paddingLeft:v*20,paddingTop:Math.round(60*(1-Math.sin(v*Math.PI/10))),height:100,fontSize:22",
  );
  lighting(
    "AuroraCurtain",
    "Apply a polar filter to a night caption",
    "Tromsø · 23:48",
    "#166657",
    "#121530",
  );
  reveal(
    "StarlightTicket",
    "Reveal a cinema ticket and seat coordinates",
    frame('"○ ○ ○ ● ○   ·   G14"', dark),
  );
  scale(
    "SunsetScrubber",
    "Grade the daylight in a skyline",
    74,
    'Math.round(6+v*.12)+":00"',
    '"▁▅▇▇▃▅▂▅▆"',
    'fontSize:26,backgroundColor:"rgb("+(32+2*v)+","+(26+v)+",85)",color:"#151629",padding:20',
  );
  controlled(
    "CinemaShutter",
    "Hide attribution during blind judging",
    false,
    'v?"Entry 07":"Entry 07 · Ari Chen"',
  );
  add(
    "LighthouseBeacon",
    "Gate a public channel preview",
    false,
    bind("LighthouseBeacon") +
      "{v&&<Card>Channel preview · Studio radio</Card>}",
  );
  pick("TrainWindow", "Compare rail routes and journey times", [
    "Coast · 2h 20m · $48",
    "Valley · 1h 45m · $35",
    "City · 54m · $24",
  ]);
  scale(
    "HourOfRain",
    "Calculate rainfall collected on a 10 m² roof",
    58,
    'v+" mm"',
    'v*10+" litres before losses"',
  );
  gauge(
    "RocketStage",
    "Rehearse a launch checklist",
    "Launch rehearsal",
    0,
    5,
    1,
    "checks",
    "Pass check",
    "Reopen check",
  );
  gauge(
    "NeuralOrb",
    "Inspect a simulated worker pool",
    "Sample workers",
    2,
    8,
    1,
    "busy",
    "Add job",
    "Finish job",
  );
  pick("AgentSwarm", "Switch roles in a coding workflow", [
    "Plan · Define acceptance criteria",
    "Code · Implement the change",
    "Test · Verify edge cases",
  ]);
  pick("ContextGalaxy", "Choose a context excerpt for a prompt", [
    "Brief · Make it readable",
    "Docs · Use a semantic button",
    "Code · <Button>Save</Button>",
  ]);
  add(
    "TokenGarden",
    "Estimate a prompt budget from character count",
    '""',
    field("Prompt", "v", "set", "maxLength={400}") +
      '<TokenGarden label="Estimate" value={Math.ceil(v.length/4)} valueText={"~"+Math.ceil(v.length/4)+" tokens"}/>' +
      line('"Approximation · 4 characters per token"'),
  );
  add(
    "ReasoningLoom",
    "Track a writing workflow as steps are checked",
    "[] as number[]",
    '<ReasoningLoom items={["Outline","Draft","Review"]} completed={v.length} label="Editorial desk"/>' +
      button(
        '["Finish outline","Finish draft","Approve","Reset"][v.length]',
        "set(v.length===3?[]:[...v,v.length])",
      ),
  );
  gauge(
    "VoiceNebula",
    "Rehearse input levels with sample audio peaks",
    "Sample peak",
    40,
    100,
    10,
    "%",
    "Raise gain",
    "Reduce gain",
  );
  add(
    "MemoryReef",
    "Reuse a preference across local drafts",
    false,
    bind("MemoryReef") +
      '<Toggle label="Compact layout" value={compact} onValueChange={setCompact}/>' +
      button('"New draft"', "newDraft(n=>n+1);if(!v)setCompact(false)") +
      line('"Draft "+draft', "padding:compact?4:24"),
    "const [compact,setCompact]=React.useState(false);const [draft,newDraft]=React.useState(1);",
  );
  add(
    "ConfidenceHalo",
    "Measure agreement across five reviewers",
    "[0,1]",
    '<ConfidenceHalo label="Agreement" value={20*v.length} valueText={v.length+" of 5"}/><ChipGroup items={["A","B","C","D","E"]} ' +
      controls +
      "/>" +
      line('v.length>=4?"Consensus":"Needs review"'),
  );
  add(
    "PromptForge",
    "Build a structured prompt from a topic",
    '"ocean currents"',
    field("Topic") +
      '<PromptForge label="Build prompt" disabled={!v.trim()} onPress={()=>forge("Explain "+v.trim()+" to a beginner. Include one analogy and a practice question.")}/>' +
      line("prompt"),
    'const [prompt,forge]=React.useState("");',
  );
  add(
    "GuardrailGate",
    "Require consent before running a local word count",
    false,
    bind("GuardrailGate") +
      field("Sample", "text", "edit") +
      button(
        '"Count words"',
        "count(text.trim().split(/\\s+/).filter(Boolean).length)",
        "!v",
      ) +
      line('n<0?"Idle":n+" words"'),
    'const [text,edit]=React.useState("Local text");const [n,count]=React.useState(-1);',
  );
  pick("ModelCarousel", "Compare sample model routing policies", [
    "Fast · Short replies",
    "Pro · Extended context",
    "Local · Offline only",
  ]);
  gauge(
    "InferencePulse",
    "Monitor a sample inference queue",
    "Simulated queue",
    4,
    16,
    2,
    "jobs",
    "Enqueue two",
    "Process two",
  );
  gauge(
    "CostOrbit",
    "Plan a model budget in dollars",
    "Planned spend",
    15,
    50,
    5,
    "USD",
    "Reserve $5",
    "Release $5",
  );
  pick("RetrievalRadar", "Limit retrieval to a sample source", [
    "Local · notes.md",
    "Team · design handbook",
    "Web · public documentation",
  ]);
  reveal(
    "CitationStack",
    "Inspect a sample source and supporting excerpt",
    '<Quote text="Ice retreated by early June." author="Sample field report"/>',
  );
  add(
    "ToolChain",
    "Trace a local parse and index pipeline",
    0,
    '<ToolChain label="Local text" items={["Read","Split","Index"]} completed={v}/>' +
      button(
        '["Read text","Split words","Build index","Reset"][v]',
        "set((v+1)%4)",
      ) +
      line(
        '["Ready",text,words.join(" / "),Array.from(new Set(words)).sort().join(", ")][v]',
      ),
    'const text="ink sky ink";const words=text.split(" ");',
  );
  scale(
    "TemperatureFlame",
    "Map sampling temperature to a 0–2 range",
    64,
    "(v/50).toFixed(2)",
    "JSON.stringify({temperature:v/50})",
  );
  pick("EmbeddingMap", "Browse sample semantic neighborhoods", [
    "Ideas · Lantern, light",
    "Facts · Mass, units",
    "Tasks · Review, ship",
  ]);
  add(
    "StreamRibbon",
    "Measure typing throughput in a ten second window",
    '""',
    field(
      "Start typing",
      "v",
      "x=>{if(!start)begin(Date.now());set(x)}",
      native ? "editable={!done}" : "disabled={done}",
    ) +
      '<StreamRibbon label="Typing" value={Math.min(100,v.length)} valueText={done?(v.length/10).toFixed(1)+" chars/s":v.length+" chars"}/>' +
      button('"Reset sample"', "set('');begin(0);finish(false)"),
    "const [start,begin]=React.useState(0);const [done,finish]=React.useState(false);React.useEffect(()=>{if(start){const id=setTimeout(()=>finish(true),10000);return ()=>clearTimeout(id)}},[start]);",
  );
  add(
    "HumanHandoff",
    "Route a local draft to a human review queue",
    true,
    bind("HumanHandoff") +
      button('"Route draft"', "route(v?'Review queue':'Automatic queue')") +
      line("destination"),
    'const [destination,route]=React.useState("Unassigned");',
  );
  pick("ElasticMenu", "Navigate personal dashboard sections", [
    "Today · 3 tasks",
    "Lab · 7 experiments",
    "Profile · Ari",
  ]);
  add(
    "MagneticCheckbox",
    "Snap a marker to ten unit grid lines",
    false,
    bind("MagneticCheckbox") +
      '<NumberInput label="Position" min={0} max={100} value={x} onValueChange={move}/>' +
      line(
        '"◆ "+(v?Math.round(x/10)*10:x)',
        "paddingLeft:(v?Math.round(x/10)*10:x)*1.6",
      ),
    "const [x,move]=React.useState(36);",
  );
  lighting(
    "InkSwitch",
    "Soft proof a print in monochrome",
    "Edition 01 · Ocean",
    "#191919",
    "#2064ad",
  );
  add(
    "GravityGrid",
    "Reflow a gallery between list grid and stack",
    1,
    bind("GravityGrid") +
      "<" +
      B +
      ' style={{display:"flex",flexDirection:v===1?"row":"column",gap:6}}>' +
      ["A", "B", "C"]
        .map((x, i) =>
          line(
            '"' + x + '"',
            'padding:14,backgroundColor:["#733","#357","#374"][' +
              i +
              '],color:"white",marginTop:v===2&&' +
              i +
              ">0?-24:0,marginLeft:v===2?" +
              i +
              "*18:0",
          ),
        )
        .join("") +
      "</" +
      B +
      ">",
  );
  scale(
    "NewtonCounter",
    "Count impacts worth ten points each",
    5,
    'v+" hits"',
    'v*10+" points"',
  );
  scale(
    "SpringScale",
    "Calculate spring force for a 20 N/m spring",
    36,
    'v+" cm"',
    '(v*.2).toFixed(1)+" N"',
  );
  act(
    "DominoRun",
    "Advance a dependent task sequence",
    "Run next stage",
    "set((v+1)%4)",
    '<Timeline items={["Ready","Cut","Fold","Bind"].slice(0,v+1)}/>',
  );
  scale(
    "PendulumTempo",
    "Convert tempo to milliseconds per beat",
    69,
    '(60+v)+" BPM"',
    'Math.round(60000/(60+v))+" ms per beat"',
  );
  add(
    "GyroLock",
    "Lock a photo rotation tool",
    false,
    bind("GyroLock") +
      button('"Rotate 90°"', "turn((angle+90)%360)", "v") +
      line('["↑","→","↓","←"][angle/90]', "fontSize:36"),
    "const [angle,turn]=React.useState(0);",
  );
  gauge(
    "PressureGauge",
    "Adjust sample pump pressure",
    "Pump",
    40,
    100,
    5,
    "kPa",
    "Pump",
    "Vent",
  );
  act(
    "BouncePad",
    "Restart a practice attempt",
    "Try again",
    "set(v+1)",
    '<Stopwatch key={v} label={"Attempt "+(v+1)}/>',
  );
  pick(
    "PetalPicker",
    "Preview flower arrangements by bloom stage",
    ["· · ·", "✧ ✧ ✧", "✿ ✿ ✿"],
    'fontSize:28,color:"#cd5684"',
  );
  lighting(
    "FireflyJar",
    "Illuminate a night reading sample",
    "One more chapter",
    "#80592a",
    "#101427",
  );
  add(
    "VineProgress",
    "Grow a vine as habits are completed",
    "[0]",
    '<VineProgress label="Today" value={v.length*25} valueText={v.length+"/4"}/><Checklist items={["Walk","Read","Water","Journal"]} ' +
      controls +
      "/>",
  );
  reveal(
    "ButterflyFold",
    "Explore the stages of a butterfly",
    '<Timeline items={["Egg","Larva","Pupa","Adult"]}/>',
  );
  act(
    "RipplePond",
    "Count stones skipped across a pond",
    "Skip stone",
    "set(v+1)",
    line('"◎ ".repeat(v%6)+" · "+v+" skips"'),
  );
  scale(
    "WindGrass",
    "Move a paper kite with wind speed",
    56,
    'v+" km/h"',
    '"◇"',
    "fontSize:32,paddingLeft:v*1.8,paddingTop:50-v/2",
  );
  scale(
    "SeedCounter",
    "Plan spacing in a seed row",
    6,
    'v+" seeds"',
    '"• ".repeat(v)+" · "+Math.max(0,v-1)*15+" cm span"',
  );
  scale(
    "CoralFan",
    "Set branching depth in a binary tree",
    68,
    'Math.round(v/10)+" levels"',
    'Math.pow(2,Math.round(v/10))+" leaf nodes"',
  );
  gauge(
    "JellyfishPulse",
    "Preview a sample pulse amplitude",
    "Sample amplitude",
    30,
    100,
    10,
    "%",
    "Amplify",
    "Attenuate",
  );
  add(
    "FeatherSwitch",
    "Hide distracting counters while reading",
    false,
    bind("FeatherSwitch") +
      '{!v&&<Badge>12 replies</Badge>}<Quote text="The path ran down to the sea." author="Field journal"/>',
  );
  for (const [name, task, text] of [
    ["TidalType", "Shape a moving masthead", "TIDAL"],
    ["SplitFlap", "Edit a departure board destination", "TOKYO"],
    ["GravityType", "Drop a title into an opening sequence", "DROP"],
    ["OrbitType", "Proof a circular seal", "ORBIT"],
    ["RibbonType", "Design a welcome banner", "HELLO"],
    ["EchoType", "Rehearse an echoed refrain", "ECHO"],
    ["StencilType", "Proof a stencil stamp", "PRESS"],
    ["ConstellationType", "Spell a night sky call sign", "NOVA"],
  ])
    add(
      name,
      task,
      JSON.stringify(text),
      field("Lettering", "v", "set", "maxLength={16}") +
        "<" +
        name +
        ' label="Replay" text={v} onReplay={()=>save(v)} disabled={!v.trim()}/>' +
        line('last?"Last take · "+last:"Tap the artwork to record a take"'),
      'const [last,save]=React.useState("");',
    );
  pick("HoloDeck", "Read projected dimensions of a parcel", [
    "Top · 24 × 18 cm",
    "Side · 18 × 12 cm",
    "Iso · 24 × 18 × 12 cm",
  ]);
  scale(
    "TunnelZoom",
    "Move toward a vanishing point",
    52,
    '(100-v)+" m away"',
    '"⊙"',
    'fontSize:18+v*.6,textAlign:"center"',
  );
  pick("ParallaxAtlas", "Inspect layers of a coastal map", [
    "Sea · Depth 45 m",
    "Land · Elevation 12 m",
    "Sky · Clouds 900 m",
  ]);
  pick("CubeNavigator", "Choose a surface for a shipping label", [
    "Front · Address",
    "Side · Tracking number",
    "Top · Fragile",
  ]);
  scale(
    "StackElevator",
    "Find a floor in a building directory",
    4,
    'v?"L"+v:"G"',
    '["Lobby","Café","Library","Studio","Lab","Garden","Cinema","Gallery","Lounge","Library annex","Roof"][v]',
  );
  reveal(
    "FoldSpace",
    "Calculate box volume from unfolded dimensions",
    line('24*18*12+" cm³"'),
  );
  if (result.size !== specs.length)
    throw Error(
      "Missing tasks " +
        specs.filter((x) => !result.has(x.name)).map((x) => x.name),
    );
  return result;
}

export async function compileTasks(specs, native, entry, records) {
  const all = tasks(specs, native);
  const target = native ? "native" : "web";
  const helpers = native
    ? 'import {Text,View,Share} from "react-native";'
    : '"use client";';
  const demos = [];
  for (const [i, { name }] of specs.entries()) {
    const { task, code } = all.get(name);
    const imports = specs
      .map((x) => x.name)
      .filter((x) => new RegExp("<" + x + "[ />]").test(code));
    const snippet = await format(
      (native
        ? "import {Text,View" +
          (code.includes("Share.share") ? ",Share" : "") +
          '} from "react-native";'
        : helpers) +
        'import React from "react";import {' +
        imports.join(",") +
        '} from "' +
        entry +
        '";export default function Example' +
        code,
      { parser: "typescript" },
    );
    records[i].task = task;
    records[i][target].recipe = snippet;
    records[i][target].recipeImport =
      "import { " + name + 'Task } from "' + entry + '/recipes";';
    demos.push("export function " + name + "Task" + code);
  }
  const module =
    helpers +
    'import React from "react";import {' +
    specs.map((x) => x.name).join(",") +
    '} from "./' +
    (native ? "native" : "index") +
    '.js";' +
    demos.join("\n");
  const preview =
    'import * as tasks from "' +
    entry +
    '/recipes";export const recipes={' +
    specs.map((x) => x.name + ":tasks." + x.name + "Task").join(",") +
    "}";
  return { module, preview };
}
