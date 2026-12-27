//! Precompute motion geometry once at package build time. Coordinates are centers
//! in logical pixels. Frames are [rest, excursion, rest], with stagger in percent.
use std::f64::consts::TAU;
use std::fmt::Write;
type Layer = [i32; 12];
#[derive(Default)]
struct Drawing(Vec<Layer>);
impl Drawing {
    // x, y, width, height, angle, radius, palette, dx, dy, turn, scale%, delay%
    fn add(
        &mut self,
        x: i32,
        y: i32,
        w: i32,
        h: i32,
        angle: i32,
        radius: i32,
        color: i32,
        motion: [i32; 5],
    ) {
        let [dx, dy, turn, scale, delay] = motion;
        self.0
            .push([x, y, w, h, angle, radius, color, dx, dy, turn, scale, delay]);
    }
    fn dot(&mut self, x: i32, y: i32, d: i32, c: i32, m: [i32; 5]) {
        self.add(x, y, d, d, 0, d, c, m)
    }
    fn line(&mut self, a: (i32, i32), b: (i32, i32), c: i32, m: [i32; 5]) {
        let (x, y) = ((b.0 - a.0) as f64, (b.1 - a.1) as f64);
        self.add(
            (a.0 + b.0) / 2,
            (a.1 + b.1) / 2,
            x.hypot(y).round() as i32 + 1,
            2,
            y.atan2(x).to_degrees().round() as i32,
            1,
            c,
            m,
        );
    }
    fn path(&mut self, p: &[(i32, i32)], m: [i32; 5]) {
        for pair in p.windows(2) {
            self.line(pair[0], pair[1], 0, m)
        }
    }
}
fn polar(i: i32, n: i32, r: i32) -> (i32, i32) {
    let a = TAU * i as f64 / n as f64;
    (
        (a.cos() * r as f64).round() as i32,
        (a.sin() * r as f64).round() as i32,
    )
}
const SCENES: &[(&str, &str, &str)] = &[
    (
        "OrbitCard",
        "Mission control",
        "Three tilted orbital paths and moving satellites.",
    ),
    (
        "Waveform",
        "Voice preview",
        "A sound wave with staggered peaks.",
    ),
    (
        "ConfettiBurst",
        "Celebrate",
        "Scatter colored paper from a central spark.",
    ),
    (
        "RadarSweep",
        "Find devices",
        "Scan concentric range rings for nearby targets.",
    ),
    (
        "HelixCard",
        "Sequence",
        "Two strands twist around a common axis.",
    ),
    (
        "RippleField",
        "Send a signal",
        "Radiate progressively larger ripples.",
    ),
    (
        "CardFan",
        "Browse collection",
        "Spread a hand of overlapping cards.",
    ),
    (
        "MeteorShower",
        "Night sky",
        "Send a shower of light across a star field.",
    ),
    (
        "PixelGrid",
        "Explore pixels",
        "Pulse a matrix of tiles from the center.",
    ),
    (
        "Aperture",
        "Capture",
        "Open the rotating blades of a camera iris.",
    ),
];
const ICONS: &[(&str, &str, &str)] = &[
    ("DownloadButton", "Download", "Drop an arrow into a tray."),
    ("UploadButton", "Upload", "Lift an arrow from a tray."),
    ("SendButton", "Send", "Launch a folded paper plane."),
    ("RefreshButton", "Refresh", "Spin a circular arrow."),
    ("TrashButton", "Remove", "Lift a lid and shake the bin."),
    (
        "CartButton",
        "Add to cart",
        "Bounce the basket above its wheels.",
    ),
    ("SparkButton", "Generate", "Twinkle a cluster of stars."),
    ("MailButton", "Inbox", "Unfold the envelope flap."),
    ("ChartButton", "Analytics", "Raise columns in sequence."),
    ("SunButton", "Light mode", "Expand the rays around a sun."),
    ("CodeButton", "Source", "Separate brackets around a slash."),
    ("SearchButton", "Search", "Magnify a search lens."),
];
const STILL: [i32; 5] = [0, 0, 0, 100, 0];
fn scene(name: &str) -> Drawing {
    let mut d = Drawing::default();
    match name {
        "OrbitCard" => {
            for i in -1..=1 {
                d.add(
                    110,
                    52,
                    134,
                    43,
                    i * 36,
                    80,
                    -(i + 3),
                    [0, 0, 42, 108, (i + 1) * 8],
                );
            }
            for i in 0..4 {
                let (x, y) = polar(i * 2 + 1, 8, 64);
                d.dot(
                    110 + x,
                    52 + y / 2,
                    8,
                    1 + i % 3,
                    [-x - y, -y / 2 + x / 2, 0, 125, i * 6],
                );
            }
            d.dot(110, 52, 23, 1, [0, 0, 0, 73, 12]);
        }
        "Waveform" => {
            for i in 0..31 {
                let h = 8
                    + ((i as f64 * 0.52).sin().abs() * (78 - (15i32 - i).abs() * 4) as f64) as i32;
                d.add(
                    20 + 6 * i,
                    52,
                    4,
                    h,
                    0,
                    3,
                    1 + i / 11,
                    [0, 0, 0, if h < 21 { 180 } else { 36 }, i],
                );
            }
        }
        "ConfettiBurst" => {
            for i in 0..30 {
                let (x, y) = polar(i * 7, 30, 15 + (i * 13) % 27);
                d.add(
                    110 + x,
                    52 + y / 2,
                    4,
                    9,
                    i * 37,
                    1,
                    1 + i % 4,
                    [x, y / 2, 170 + i, 135, i % 15],
                );
            }
        }
        "RadarSweep" => {
            for i in 1..=4 {
                d.dot(110, 52, 22 * i, -3, [0, 0, 0, 112, i * 5]);
            }
            d.add(110, 52, 98, 1, 0, 0, 3, [0, 0, 170, 100, 0]);
            for (x, y, i) in [(87, 35, 1), (132, 62, 2), (123, 24, 3)] {
                d.dot(x, y, 6, i, [0, 0, 0, 185, i * 8]);
            }
        }
        "HelixCard" => {
            for i in 0..19 {
                let y = (30.0 * (i as f64 * 0.48).sin()).round() as i32;
                for s in [-1, 1] {
                    d.dot(
                        20 + 10 * i,
                        52 + s * y,
                        7,
                        s + 2,
                        [0, -2 * s * y, 0, 135, i * 2],
                    );
                }
            }
        }
        "RippleField" => {
            for i in 0..9 {
                d.dot(
                    110,
                    52,
                    12 + i * 10,
                    -(i % 3 + 1),
                    [0, 0, 0, if i < 4 { 165 } else { 110 }, i * 4],
                );
            }
        }
        "CardFan" => {
            for i in -2..=2 {
                d.add(
                    110 + 20 * i,
                    47 + i * i * 3,
                    49,
                    66,
                    i * 10,
                    6,
                    -(i + 4),
                    [i * 10, -5, i * 9, 104, (i + 2) * 6],
                );
            }
        }
        "MeteorShower" => {
            for i in 0..18 {
                let x = 14 + i * 11;
                let y = 14 + (i * 23) % 74;
                d.dot(x, y, 2 + i % 3, 4, STILL);
                if i % 2 == 0 {
                    d.add(x, y, 32, 2, -37, 1, 1 + i % 3, [-48, 36, 0, 155, i * 2]);
                }
            }
        }
        "PixelGrid" => {
            for y in -2..=2 {
                for x in -4..=4 {
                    let r: i32 = x * x + y * y;
                    d.add(
                        110 + x * 18,
                        52 + y * 18,
                        13,
                        13,
                        0,
                        3,
                        1 + (r / 4).min(3),
                        [0, 0, 90, 45, r * 2],
                    );
                }
            }
        }
        "Aperture" => {
            for i in 0..12 {
                let (x, y) = polar(i, 12, 24);
                d.add(
                    110 + x,
                    52 + y,
                    42,
                    8,
                    30 * i + 50,
                    4,
                    1 + i / 4,
                    [x / 2, y / 2, 46, 82, i * 2],
                );
            }
        }
        _ => unreachable!(),
    }
    d
}
fn icon(name: &str) -> Drawing {
    let mut d = Drawing::default();
    match name {
        "DownloadButton" | "UploadButton" => {
            let s = if name == "DownloadButton" { 1 } else { -1 };
            let m = [0, s * 4, 0, 100, 0];
            d.path(&[(3, 16), (3, 21), (21, 21), (21, 16)], STILL);
            d.line((12, 3), (12, 15), 0, m);
            d.path(&[(7, 9 + s), (12, 9 + s * 6), (17, 9 + s)], m);
        }
        "SendButton" => {
            let m = [3, -3, 0, 100, 0];
            d.path(&[(2, 10), (22, 2), (14, 22), (11, 13), (2, 10)], m);
            d.line((11, 13), (22, 2), 0, m);
        }
        "RefreshButton" => {
            d.dot(12, 12, 17, -1, [0, 0, 180, 78, 0]);
            d.path(&[(16, 8), (21, 8), (21, 3)], [1, 1, 0, 100, 10]);
        }
        "TrashButton" => {
            d.path(&[(5, 8), (7, 21), (17, 21), (19, 8)], [1, 0, 0, 100, 15]);
            d.line((3, 6), (21, 6), 0, [1, -4, 15, 100, 0]);
            d.line((9, 3), (15, 3), 0, [1, -3, 15, 100, 0]);
        }
        "CartButton" => {
            d.path(
                &[(2, 4), (5, 4), (8, 16), (18, 16), (21, 8), (6, 8)],
                [0, -3, 0, 100, 0],
            );
            for x in [9, 17] {
                d.dot(x, 20, 4, 0, [2, 0, 0, 90, 10]);
            }
        }
        "SparkButton" => {
            for (x, y, r, t) in [(9, 13, 7, 0), (19, 5, 3, 18), (19, 19, 2, 30)] {
                for a in [0, 90] {
                    d.add(x, y, 2 * r, 2, a, 1, 0, [0, 0, 90, 125, t]);
                }
            }
        }
        "MailButton" => {
            d.add(12, 13, 20, 14, 0, 3, -1, STILL);
            d.line((3, 7), (12, 14), 0, [0, -6, -72, 100, 0]);
            d.line((12, 14), (21, 7), 0, [0, -6, 72, 100, 0]);
        }
        "ChartButton" => {
            for i in 0..3 {
                d.add(
                    5 + i * 7,
                    16 - i * 2,
                    4,
                    8 + i * 4,
                    0,
                    2,
                    0,
                    [0, -2, 0, 140, i * 13],
                );
            }
        }
        "SunButton" => {
            d.dot(12, 12, 10, -1, [0, 0, 0, 82, 10]);
            for i in 0..8 {
                let (x, y) = polar(i, 8, 9);
                let (a, b) = polar(i, 8, 2);
                d.add(12 + x, 12 + y, 4, 2, 45 * i, 1, 0, [a, b, 0, 112, i * 3]);
            }
        }
        "CodeButton" => {
            for i in [-1, 1] {
                d.path(
                    &[(12 + i * 5, 7), (12 + i * 10, 12), (12 + i * 5, 17)],
                    [i * 2, 0, 0, 100, 0],
                )
            }
            d.line((10, 21), (14, 3), 0, [0, 0, 18, 95, 15]);
        }
        "SearchButton" => {
            d.dot(10, 10, 14, -1, [1, 1, 0, 133, 0]);
            d.line((15, 15), (21, 21), 0, [2, 2, 0, 100, 0]);
        }
        _ => unreachable!(),
    }
    d
}
pub fn emit(source: &mut String, metadata: &mut String) {
    for (list, group, large) in [(SCENES, "Scenes", true), (ICONS, "Icons", false)] {
        for &(name, label, description) in list {
            let layers = if large { scene(name) } else { icon(name) };
            writeln!(source,"const {name}Layers={:?} as const;\nexport type {name}Props = {{label:string;onPress:()=>void;disabled?:boolean;accent?:string}};\nexport function {name}(p:{name}Props){{return <Artwork {{...p}} layers={{{name}Layers}} large={{{large}}}/>}}",layers.0).unwrap();
            writeln!(metadata,"{name}\t{group}\t{description}\tlabel='{label}' onPress={{()=>console.log('{label}')}}").unwrap();
        }
    }
}
#[test]
fn geometry_is_bounded() {
    for (list, large) in [(SCENES, true), (ICONS, false)] {
        for &(name, _, _) in list {
            let d = if large { scene(name) } else { icon(name) };
            assert!((2..=48).contains(&d.0.len()));
            for l in d.0 {
                assert!(l[2] > 0 && l[3] > 0 && l[10] > 0 && l[11] < 50, "{name}");
            }
        }
    }
}
#[cfg(test)]
pub fn count() -> usize {
    SCENES.len() + ICONS.len()
}
