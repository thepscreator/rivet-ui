//! Shared component definitions and HTML renderer. No runtime dependencies.
use std::fmt::Write;

#[derive(Debug, Copy, Clone, PartialEq)]
pub enum Kind {
    Plain,
    Button,
    Field(&'static str),
    Disclosure,
    Toggle,
    Meter,
    Choice,
    TabList,
    Modal,
}
pub struct Component {
    pub name: &'static str,
    pub tag: &'static str,
    pub kind: Kind,
    pub variants: &'static [&'static str],
    pub sized: bool,
}
pub const SIZES: [&str; 3] = ["small", "medium", "large"];
pub const DIMENSIONS: [u8; 3] = [32, 40, 48];
pub const ACCENT: &str = "#d4420c";
macro_rules! component {
    ($name:ident,$tag:literal,$kind:expr,$sized:literal,$($variant:literal),*)=>{
        pub const $name:Component=Component{name:stringify!($name),tag:$tag,kind:$kind,variants:&[$($variant),*],sized:$sized};
    }
}
use Kind::*;
component!(
    BUTTON,
    "button",
    Button,
    true,
    "primary",
    "secondary",
    "outline",
    "ghost",
    "danger"
);
component!(BADGE, "span", Plain, false, "neutral", "success", "warning", "danger");
component!(ALERT, "div", Plain, false, "neutral", "success", "warning", "danger");
component!(AVATAR, "span", Plain, true,);
component!(CARD, "div", Plain, false,);
component!(INPUT, "input", Field("text"), true,);
component!(CHECKBOX, "input", Field("checkbox"), false,);
component!(SWITCH, "input", Toggle, false,);
component!(SLIDER, "input", Field("range"), false,);
component!(SELECT, "select", Choice, true,);
component!(PROGRESS, "progress", Meter, false,);
component!(ACCORDION, "details", Disclosure, false,);
component!(DIALOG, "dialog", Modal, false,);
component!(TABS, "div", TabList, false,);
pub const COMPONENTS: &[Component] = &[
    ACCORDION, ALERT, AVATAR, BADGE, BUTTON, CARD, CHECKBOX, DIALOG, INPUT, PROGRESS, SELECT,
    SLIDER, SWITCH, TABS,
];

#[derive(Default)]
pub struct Props<'a> {
    pub text: &'a str,
    pub label: &'a str,
    pub variant: &'a str,
    pub size: &'a str,
    pub disabled: bool,
    pub loading: bool,
    pub checked: bool,
    pub value: u8,
    pub options: &'a [&'a str],
}
fn escape(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}
impl Component {
    pub fn class(&self) -> String {
        format!("rv-{}", self.name.to_lowercase())
    }
    pub fn attributes(&self) -> String {
        match self.kind {
            Button => "type=\"button\"".into(),
            Field(t) => format!("type=\"{t}\""),
            Toggle => "type=\"checkbox\" role=\"switch\"".into(),
            Meter => "max=\"100\"".into(),
            _ if self.name == "ALERT" => "role=\"status\"".into(),
            _ => String::new(),
        }
    }
    /// Render escaped, static HTML. Interactive tabs use ordinary fragment links.
    pub fn render(&self, p: Props<'_>) -> String {
        let mut class = self.class();
        if self.sized {
            class.push_str(&format!(
                " rv-{}",
                if SIZES.contains(&p.size) {
                    p.size
                } else {
                    "medium"
                }
            ));
        }
        if let Some(default) = self.variants.first() {
            class.push_str(&format!(
                " rv-{}",
                if self.variants.contains(&p.variant) {
                    p.variant
                } else {
                    default
                }
            ));
        }
        let mut out = format!("<{} class=\"{}\" {}", self.tag, class, self.attributes());
        let label = escape(p.label);
        let text = escape(p.text);
        if !label.is_empty() {
            write!(out, " aria-label=\"{label}\"").unwrap()
        }
        let busy = p.loading && self.kind == Button;
        if busy {
            out.push_str(" aria-busy=\"true\"")
        }
        if busy || (p.disabled && matches!(self.kind, Button | Field(_) | Choice | Toggle)) {
            out.push_str(" disabled")
        }
        match self.kind {
            Toggle | Field("checkbox") if p.checked => out.push_str(" checked"),
            Meter | Field("range") => write!(out, " value=\"{}\"", p.value.min(100)).unwrap(),
            Field("text") => write!(out, " value=\"{text}\"").unwrap(),
            _ => {}
        }
        out.push('>');
        if self.tag == "input" {
            return out;
        }
        match self.kind {
            Disclosure => write!(out, "<summary>{label}</summary><div>{text}</div>").unwrap(),
            Choice | TabList => {
                for (i, item) in p.options.iter().enumerate() {
                    let item = escape(item);
                    if self.kind == Choice {
                        write!(
                            out,
                            "<option{}>{item}</option>",
                            if i == p.value as usize {
                                " selected"
                            } else {
                                ""
                            }
                        )
                        .unwrap()
                    } else {
                        write!(
                            out,
                            "<a href=\"#tab-{i}\" aria-current=\"{}\">{item}</a>",
                            i == p.value as usize
                        )
                        .unwrap()
                    }
                }
            }
            _ => out.push_str(&text),
        }
        write!(out, "</{}>", self.tag).unwrap();
        out
    }
}
/// Return the same stylesheet distributed in the React package.
/// Serve once as a static asset, rather than embedding it per component.
pub fn stylesheet() -> String {
    let mut css = format!(":root{{--rv-accent:{ACCENT}}}\n");
    for (size, height) in SIZES.iter().zip(DIMENSIONS) {
        writeln!(
            css,
            ".rv-{size}{{--rv-h:{height}px;--rv-f:{}px;--rv-p:{}px}}",
            height / 8 + 9,
            height / 2 - 4
        )
        .unwrap();
    }
    css + include_str!("styles.css") + include_str!("optics.css") + include_str!("prints.css")
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn catalog_styles() {
        let css = stylesheet();
        for c in COMPONENTS {
            assert!(css.contains(&format!(".{}", c.class())));
            assert!(c.render(Props::default()).contains(&c.class()));
        }
    }
    #[test]
    fn escaped_options() {
        let html = SELECT.render(Props {
            options: &["A", "<B>"],
            value: 1,
            ..Default::default()
        });
        assert!(html.contains("<option selected>&lt;B&gt;</option>"));
    }
    #[test]
    fn safe_props() {
        let html = BUTTON.render(Props {
            text: "<b>&",
            loading: true,
            variant: "bad\" onclick",
            ..Default::default()
        });
        assert!(
            html.contains("rv-medium rv-primary")
                && html.contains("disabled")
                && html.contains("&lt;b&gt;&amp;")
                && !html.contains("onclick")
        );
    }
    #[test]
    fn bounded_meter() {
        assert!(PROGRESS
            .render(Props {
                value: 255,
                ..Default::default()
            })
            .contains("value=\"100\""))
    }
    #[test]
    fn accessible_toggle() {
        assert!(SWITCH
            .render(Props {
                checked: true,
                label: "A\"B",
                ..Default::default()
            })
            .contains("role=\"switch\" aria-label=\"A&quot;B\" checked"))
    }
}

#[cfg(test)]
#[path = "design.rs"]
mod design;
