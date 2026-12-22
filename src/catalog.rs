//! Platform-independent definitions. The compiler emits prop contracts, state
//! bindings, examples and exports for both React targets from these records.
use std::{fmt::Write, fs};
pub struct Spec {
    name: &'static str,
    group: &'static str,
    description: &'static str,
    props: &'static str,
    initial: &'static str,
    example: &'static str,
}
macro_rules! catalog {
    ($($id:ident, $group:literal, $desc:literal, $props:literal, $initial:literal, $example:literal;)*)=>{
        const SPECS:&[Spec]=&[$(Spec{name:stringify!($id),group:$group,description:$desc,props:$props,initial:$initial,example:$example},)*];
    }
}
catalog! {
 TextArea,"Forms","Write longer messages with a live character count.","label:string; limit?:number","string","label='Notes' limit={240}";
 PasswordInput,"Forms","Reveal or hide a password without changing its value.","label:string","string","label='Password'";
 SearchInput,"Forms","Search as you type and clear the query in one action.","label:string","string","label='Search projects'";
 PinInput,"Forms","Enter a numeric code with a fixed length.","label:string; length?:number","string","label='Verification code' length={6}";
 NumberInput,"Forms","Adjust a quantity within a range.","label:string; min?:number; max?:number","number","label='Seats' defaultValue={3} min={1} max={20}";
 RadioGroup,"Forms","Select one option from a visible list.","items:readonly string[]","number","items={['Personal','Team','Business']}";
 ChipGroup,"Forms","Select multiple filters independently.","items:readonly string[]","number[]","items={['Design','Code','Research']} defaultValue={[0]}";
 Rating,"Forms","Rate an experience from one to five stars.","label:string","number","label='Experience' defaultValue={4}";
 ColorPicker,"Forms","Choose a color from a palette of swatches.","colors:readonly string[]","string","colors={['#cc400d','#d88510','#168370','#4850b8','#9b4887']} defaultValue='#168370'";
 Toggle,"Forms","Toggle a command and show its pressed state.","label:string","boolean","label='Bold'";
 Pagination,"Navigation","Move between numbered pages.","total:number","number","total={12} defaultValue={1}";
 Breadcrumbs,"Navigation","Navigate back through a hierarchy.","items:readonly string[]; onSelect:(index:number)=>void","","items={['Home','Projects','Rivet']} onSelect={i=>console.log(i)}";
 Stepper,"Navigation","Track progress through a series of steps.","items:readonly string[]","number","items={['Account','Plan','Review']} defaultValue={1}";
 Carousel,"Navigation","Browse content one item at a time.","items:readonly string[]","number","items={['Build your workspace','Invite collaborators','Publish a project']}";
 Menu,"Navigation","Open a list of contextual actions.","label:string; items:readonly string[]; onSelect:(index:number)=>void","","label='Actions' items={['Duplicate','Archive']} onSelect={i=>console.log(i)}";
 ActionBar,"Navigation","Group related actions in one compact toolbar.","items:readonly string[]; onSelect:(index:number)=>void","","items={['Edit','Share','Save']} onSelect={i=>console.log(i)}";
 Tooltip,"Feedback","Reveal a short explanation on focus, hover or tap.","label:string; message:string","","label='What is a seat?' message='One seat per team member.'";
 Toast,"Feedback","Show a temporary message with an optional dismiss callback.","message:string; duration?:number; onDismiss?:()=>void","","message='Project saved' duration={8000}";
 Banner,"Feedback","Show a dismissible announcement.","message:string; onDismiss?:()=>void","","message='Version 0.2 is ready to install.'";
 EmptyState,"Feedback","Explain an empty view and offer a next step.","title:string; message:string; action:string; onPress:()=>void","","title='No projects yet' message='Create a project to get started.' action='Create project' onPress={()=>console.log('Create')}";
 Spinner,"Feedback","Indicate an operation with unknown duration.","label:string","","label='Saving changes'";
 Skeleton,"Feedback","Reserve space while content loads.","lines?:number","","lines={3}";
 StatusDot,"Feedback","Pair a presence indicator with a readable status.","label:string; online:boolean","","label='Available' online";
 Divider,"Layout","Separate content with a labeled rule.","label?:string","","label='or continue with'";
 AvatarGroup,"Data","Display initials with an overflow count.","names:readonly string[]; limit?:number","","names={['Ada Lee','Kai Yu','Maya Roy','Sam Fox']} limit={3}";
 Stat,"Data","Highlight a metric and its change.","label:string; amount:string; change?:number","","label='Monthly visits' amount='24,890' change={12.8}";
 ListItem,"Data","Combine a title, supporting text and a trailing action.","title:string; detail:string; onPress:()=>void","","title='Account settings' detail='Edit your profile' onPress={()=>console.log('Edit')}";
 Timeline,"Data","Show events in chronological order.","items:readonly string[]","","items={['Project created','Review complete','Released']}";
 DataTable,"Data","Compare records in a compact table.","headers:readonly string[]; rows:readonly (readonly string[])[]","","headers={['Project','Status']} rows={[['Rivet','Live'],['Studio','Draft']]}";
 CodeBlock,"Data","Display selectable monospaced code.","code:string; language?:string","","language='Rust' code='let count = 42;'";
 Shortcut,"Data","Show the keys in a keyboard shortcut.","keys:readonly string[]","","keys={['⌘','Shift','K']}";
 Quote,"Data","Highlight a quotation and its attribution.","text:string; author:string","","text='Start with the smallest useful thing.' author='Design notes'";
 BarChart,"Data","Compare labeled values with proportional bars.","data:readonly {label:string; amount:number}[]","","data={[{label:'Mon',amount:28},{label:'Tue',amount:46},{label:'Wed',amount:34}]}";
 PricingCard,"Layout","Present a plan with its price, benefits and action.","title:string; price:string; features:readonly string[]; action:string; onPress:()=>void","","title='Studio' price='$24 / month' features={['Unlimited projects','Five seats']} action='Choose Studio' onPress={()=>console.log('Studio')}";
 FeatureCard,"Layout","Highlight a feature with an icon and a description.","icon:string; title:string; detail:string","","icon='✦' title='Shared drafts' detail='Review changes together before launch.'";
 LikeButton,"Motion","Animate a heart when a favorite changes.","label:string","boolean","label='Like'";
 BookmarkButton,"Motion","Mark an item to revisit with a spring animation.","label:string","boolean","label='Save'";
 NotificationBell,"Motion","Ring a notification bell and clear the unread count.","count:number; onPress:()=>void","","count={3} onPress={()=>console.log('Inbox')}";
 FlipCard,"Motion","Turn a card over to reveal its reverse side.","front:string; back:string","boolean","front='What is Rivet?' back='A Rust-powered UI library.'";
 RevealText,"Motion","Reveal text with a short entrance animation.","text:string","","text='Build something remarkable.'";
 PulseButton,"Motion","Draw attention to a call to action on hover or press.","label:string; onPress:()=>void","","label='Launch project' onPress={()=>console.log('Launch')}";
}
pub fn compile() -> std::io::Result<()> {
    let template = include_str!("components.tsx");
    let mut src = String::new();
    let mut metadata = String::new();
    for spec in SPECS {
        let Spec {
            name,
            group,
            description,
            props,
            initial,
            example,
        } = spec;
        let state = match *initial {
            "" => String::new(),
            ty => format!(" & Control<{ty}>"),
        };
        writeln!(src, "export type {name}Props = {{{props}}}{state};").unwrap();
        writeln!(metadata, "{name}\t{group}\t{description}\t{example}").unwrap();
    }
    for target in ["web", "mobile"] {
        let mut output = format!("// Generated by cargo run\n'use client';\n{src}\n");
        for line in template.lines() {
            if let Some(name) = line.trim().strip_prefix("// state ") {
                let spec = SPECS
                    .iter()
                    .find(|s| s.name == name)
                    .expect("unknown component");

                let initial = match spec.initial {
                    "string" => "''",
                    "number" => "0",
                    "number[]" => "[]",
                    "boolean" => "false",
                    "" => continue,
                    _ => unreachable!(),
                };
                writeln!(
                    output,
                    "const [value,set]=useControl<{}>(p,{initial});",
                    spec.initial
                )
                .unwrap();
            } else {
                writeln!(output, "{}", line.replace("@platform", target)).unwrap();
            }
        }
        fs::write(format!("ui/{target}-components.tsx"), output)?;
    }
    fs::write("ui/catalog.tsv", metadata)
}
#[test]
fn unique_specs() {
    let names: std::collections::HashSet<_> = SPECS.iter().map(|s| s.name).collect();
    assert_eq!(names.len(), SPECS.len());
    assert!(names.len() + rivet_ui::COMPONENTS.len() >= 50);
    for name in names {
        assert!(include_str!("components.tsx").contains(&format!("// state {name}\n")))
    }
}
