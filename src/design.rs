//! Deterministic scoring kernel shared by the CLI server, Vercel and docs.
//! All inputs are bounded integers. No host imports or mutable global state.
#![cfg_attr(target_arch = "wasm32", no_std)]
#[cfg(target_arch = "wasm32")]
#[panic_handler]
fn panic(_: &core::panic::PanicInfo) -> ! {
    core::arch::wasm32::unreachable()
}

// Level 0 is static, level 5 is an environment-wide change.
#[no_mangle]
pub extern "C" fn ceiling(density: i32, sensitive: i32, reduced: i32, collection: i32) -> i32 {
    if reduced != 0 {
        return 0;
    }
    collection.min(if sensitive != 0 || density == 2 {
        2
    } else if density == 1 {
        3
    } else {
        5
    })
}

#[no_mangle]
pub extern "C" fn direction(
    matches: i32,
    density: i32,
    preferred: i32,
    motion: i32,
    cap: i32,
) -> i32 {
    matches * 16 + 6 - (density - preferred).abs() * 3 - (motion - cap).max(0) * 4
}

// Task fit outweighs stylistic affinity. Repeated high-motion controls are costly.
#[no_mangle]
pub extern "C" fn rank(
    intent: i32,
    affinity: i32,
    motion: i32,
    weight: i32,
    cap: i32,
    repeated: i32,
    companions: i32,
) -> i32 {
    intent * 14 + affinity * 3 + companions * 5
        - (motion - cap).max(0) * 12
        - if repeated != 0 {
            (weight - 4).max(0) * 3 + motion * 2
        } else {
            0
        }
}

#[no_mangle]
pub extern "C" fn allocate(
    requested: i32,
    cap: i32,
    hero_used: i32,
    accents: i32,
    frequent: i32,
) -> i32 {
    let mut max = cap;
    if frequent != 0 {
        max = max.min(2)
    }
    if hero_used != 0 {
        max = max.min(3)
    }
    if accents >= 2 && (requested < 4 || hero_used != 0) {
        max = max.min(2)
    }
    requested.min(max)
}

// 0 neutral, 1 companion, 2 visual competition, 3 redundant controls.
#[no_mangle]
pub extern "C" fn pairing(
    same_section: i32,
    related: i32,
    duplicate: i32,
    weight_a: i32,
    weight_b: i32,
    motion_a: i32,
    motion_b: i32,
) -> i32 {
    if same_section != 0 {
        if duplicate != 0 {
            return 3;
        }
        if (weight_a >= 8 && weight_b >= 8) || (motion_a >= 4 && motion_b >= 4) {
            return 2;
        }
    }
    if related != 0 {
        1
    } else {
        0
    }
}
#[no_mangle]
pub extern "C" fn review(critical: i32, warnings: i32, notes: i32) -> i32 {
    (100 - critical * 30 - warnings * 14 - notes * 5).max(0)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn motion_bounds() {
        for requested in 0..=5 {
            assert_eq!(allocate(requested, ceiling(0, 0, 1, 5), 0, 0, 0), 0);
            assert!(allocate(requested, 5, 1, 2, 0) <= 2);
            assert!(allocate(requested, 5, 0, 0, 1) <= 2);
        }
        assert_eq!(ceiling(2, 0, 0, 5), 2);
        assert_eq!(allocate(5, 5, 0, 0, 0), 5);
    }
    #[test]
    fn context_matters() {
        assert_eq!(pairing(1, 1, 0, 9, 9, 5, 4), 2);
        assert_eq!(pairing(0, 1, 0, 9, 9, 5, 4), 1);
        assert!(rank(5, 2, 1, 2, 2, 1, 0) > rank(0, 10, 4, 9, 2, 1, 1));
        assert_eq!(review(4, 0, 0), 0);
    }
}

// Domain anchors are explicit fits. A brief mentioning two different tasks
// should retain both, even when the surrounding surface is a dashboard.
#[no_mangle]
pub extern "C" fn relevance(
    words: i32,
    domain_terms: i32,
    anchor: i32,
    exact: i32,
    contextual: i32,
) -> i32 {
    let direct = if exact != 0 { 24 } else { 0 };
    if domain_terms == 0 && contextual != 0 {
        return direct + words.min(1);
    }
    direct + words * 2 + domain_terms.min(4) * 3 + anchor * 2
}
#[no_mangle]
pub extern "C" fn duration(level: i32) -> i32 {
    match level {
        1 => 100,
        2 => 180,
        3 => 280,
        4 => 480,
        5 => 680,
        _ => 0,
    }
}
#[no_mangle]
pub extern "C" fn contrast(lighter: f64, darker: f64) -> f64 {
    (lighter + 0.05) / (darker + 0.05)
}
