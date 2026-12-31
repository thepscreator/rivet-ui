//! Compile the illustrated controls into named imports so a single control
//! never pulls in a table containing every illustration.
use std::fmt::Write;
pub fn emit(src: &mut String, metadata: &mut String) {
    let mut group = "";
    let mut names = std::collections::HashSet::new();
    src.push_str("import { Instrument } from './@platform-instrument.js';\n");
    for line in include_str!("collection.tsv").lines() {
        let fields = line.split('\t').collect::<Vec<_>>();
        let [name, kind, label, sample, description] = fields.as_slice() else {
            assert_eq!(fields.len(), 1);
            group = line;
            continue;
        };
        assert!(names.insert(*name));
        let mut attrs = format!("label={label:?}");
        let (props, ty, initial) = match *kind {
            "pick" | "flow" => {
                let items = sample.split('|').collect::<Vec<_>>();
                assert_eq!(items.len(), 3);
                write!(attrs, " items={{{items:?}}}").unwrap();
                if *kind == "flow" {
                    attrs.push_str(" completed={2}");
                    (
                        "items:readonly [string,string,string];completed:number",
                        "",
                        "0",
                    )
                } else {
                    attrs.push_str(" defaultValue={1}");
                    ("items:readonly [string,string,string]", "number", "0")
                }
            }
            "meter" | "level" => {
                write!(attrs, " value={{{sample}}}").unwrap();
                ("value:number", "", "0")
            }
            "toggle" | "check" => {
                if *sample == "1" {
                    attrs.push_str(" defaultValue");
                }
                ("", "boolean", "false")
            }
            "step" | "slide" => {
                write!(attrs, " defaultValue={{{sample}}}").unwrap();
                ("", "number", "0")
            }
            "action" => {
                write!(attrs, " onPress={{()=>console.log({sample:?})}}").unwrap();
                ("onPress:()=>void;disabled?:boolean", "", "0")
            }
            "type" => {
                write!(attrs, " text={sample:?}").unwrap();
                ("text:string;disabled?:boolean;onReplay?:()=>void", "", "0")
            }
            "reveal" => {
                write!(attrs, " detail={sample:?}").unwrap();
                ("detail:string", "boolean", "false")
            }
            _ => panic!("unknown instrument {kind}"),
        };
        let props = match *kind {
            "slide" | "step" | "meter" | "level" => format!("{props};valueText?:string")
                .trim_start_matches(';')
                .to_owned(),
            _ => props.to_owned(),
        };
        writeln!(metadata, "{name}\t{group}\t{description}\t{attrs}").unwrap();
        let control = if ty.is_empty() {
            String::new()
        } else {
            format!(" & Control<{ty}>")
        };
        let state = if ty.is_empty() {
            String::new()
        } else {
            format!("const [value,set]=useControl<{ty}>(p,{initial});")
        };
        let bind = if ty.is_empty() {
            ""
        } else if ty == "boolean" {
            "value={+value} change={n=>set(!!n)}"
        } else {
            "value={value} change={set}"
        };
        writeln!(src,"import {{ paint{name} }} from './illustrations.js';
export type {name}Props={{label:string;{props}}}{control};
export function {name}(p:{name}Props){{{state}return <Instrument {{...p}} {bind} kind='{kind}' paint={{paint{name}}}/>}}").unwrap();
    }
    assert_eq!(names.len(), 86);
}
#[test]
fn collection_contracts() {
    emit(&mut String::new(), &mut String::new())
}
