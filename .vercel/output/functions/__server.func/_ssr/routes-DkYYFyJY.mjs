import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DkYYFyJY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CONTACT = "julianyuliawan@gmail.com";
function Mark({ dark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "mark",
		viewBox: "0 0 40 40",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "1",
				y: "1",
				width: "38",
				height: "38",
				rx: "3",
				fill: dark ? "#22303d" : "#16202b"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M20 9 L31 17 V31 H9 V17 Z",
				stroke: "#f7f2e9",
				strokeWidth: "1.6",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M16 31 V22 H24 V31",
				stroke: "#b1542d",
				strokeWidth: "1.8",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6 17 L20 7 L34 17",
				stroke: "#b1542d",
				strokeWidth: "1.8",
				fill: "none",
				strokeLinejoin: "round"
			})
		]
	});
}
function Home() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const els = Array.from(document.querySelectorAll(".reveal"));
		const io = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				entry.target.classList.add("in");
				io.unobserve(entry.target);
			}
		}, { threshold: .12 });
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	}, []);
	function closeMenu() {
		setMenuOpen(false);
	}
	function sendMessage(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const name = String(data.get("name") || "").trim();
		const email = String(data.get("email") || "").trim();
		const role = String(data.get("role") || "").trim();
		const msg = String(data.get("msg") || "").trim();
		if (!name || !email || !msg) {
			setError("Please add your name, email, and a short message.");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setError("That email doesn't look complete.");
			return;
		}
		setError("");
		const subject = encodeURIComponent(`CSHIC inquiry from ${name}`);
		const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nReaching out as: ${role || "—"}\n\n${msg}`);
		window.location.href = `mailto:${CONTACT}?subject=${subject}&body=${body}`;
		setSent(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "brand",
					"aria-label": "CSHIC home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "CSHIC" }) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `navlinks${menuOpen ? " open" : ""}`,
					id: "navlinks",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#mission",
							onClick: closeMenu,
							children: "Mission"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#approach",
							onClick: closeMenu,
							children: "Our Approach"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#impact",
							onClick: closeMenu,
							children: "Why It Matters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#leadership",
							onClick: closeMenu,
							children: "Leadership"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#partner",
							onClick: closeMenu,
							children: "Partners"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "nav-cta",
							onClick: closeMenu,
							children: "Get Involved"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: `burger${menuOpen ? " open" : ""}`,
					id: "burger",
					"aria-label": menuOpen ? "Close menu" : "Menu",
					"aria-expanded": menuOpen,
					onClick: () => setMenuOpen((v) => !v),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
					]
				})
			] })
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero",
			id: "top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-grid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow anim d1",
							children: "Constitution State Housing Initiative · Connecticut"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "anim d2",
							children: [
								"Building pathways to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "attainable homeownership" }),
								" across Connecticut."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lead anim d3",
							children: "CSHIC is a Connecticut nonprofit dedicated to developing, preserving, and stewarding homes that working families can actually afford to own — strengthening communities one neighborhood at a time."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions anim d4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#contact",
								className: "btn btn-primary",
								children: ["Partner with us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "arrow",
									children: "→"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#approach",
								className: "btn btn-ghost",
								children: "See our approach"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-art anim d5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "key-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "kc-label",
								children: "Our Mission"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Ownership, not just shelter." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We help low- and moderate-income households move from renting to owning — and from owning to building lasting wealth." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "kc-stat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "num",
									children: "100+"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "txt",
									children: "priced-out buyers waiting for every attainably priced home built today."
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "floater",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "dot" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A Connecticut nonstock corporation organized for charitable purposes." })]
					})]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mission",
			id: "mission",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sec-head reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "What guides us"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Connecticut's housing crisis is solvable — with the right partners and principles." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CSHIC exists to expand attainable homeownership for low- and moderate-income households and to strengthen the communities those homes anchor. Four principles shape every project we pursue." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "values reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "value",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "vnum",
									children: "i."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Listen first" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We begin with a neighborhood and its stakeholders — residents, local officials, and lenders — and build solutions that fit, not formulas imposed from outside." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "value",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "vnum",
									children: "ii."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Ownership-focused" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Renting keeps families in place; ownership lets them build equity. We prioritize clear, durable pathways to owning a home." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "value",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "vnum",
									children: "iii."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Built to last" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Efficient, durable, neighborhood-compatible homes paired with affordability protections that endure for decades, not just a sale cycle." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "value",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "vnum",
									children: "iv."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Partnership over conflict" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We favor collaboration with towns and proven developers, using state policy tools thoughtfully rather than as a first resort." })
							]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "approach",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sec-head reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "How we work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A practical, layered approach to getting homes built." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Affordable housing is hard because financing, site control, and municipal approvals all have to line up at once. We bring those pieces together." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "approach-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-card reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ico",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5" })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Smart use of state policy" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We align projects with Connecticut's housing framework — the §8-30g affordable housing appeals procedure and the 2025 Housing Growth Act (HB 8002 / Public Act 25-1) — to help unlock viable sites and meet municipal housing goals." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tag",
									children: "§8-30g · HB 8002"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-card reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ico",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v20M5 7h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h11" })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Responsible, layered financing" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We combine the state and federal programs that make attainable homes possible — sources such as LIHTC, DOH FLEX, HOME, and the Housing Tax Credit Contribution — so projects pencil out without cutting corners on quality." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tag",
									children: "LIHTC · FLEX · HOME · HTCC"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-card reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ico",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM3 21v-2a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2" })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Experienced development partners" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We build alongside proven developers who specialize in attainably priced, transit-oriented homes — pairing nonprofit mission with on-the-ground delivery capacity." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tag",
									children: "Co-development model"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "app-card reveal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ico",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 11l3 3 8-8M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Buyers set up to succeed" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Homes are paired with homebuyer readiness — education and savings pathways — so new owners can secure sustainable mortgages and stay in their homes for the long term." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tag",
									children: "Homeownership readiness"
								})
							]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "impact",
			id: "impact",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "eyebrow",
								children: "Why it matters"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Across Connecticut, families who work here increasingly can't afford to own here." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sub",
								children: "Rising costs have priced a generation of households out of homeownership. Closing that gap takes durable affordable supply — and the patient, mission-driven capital to build it."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stats reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "stat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "num",
									children: ["100", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "+" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lab",
									children: "priced-out buyers waiting for every attainably priced home that gets built."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "stat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "num",
									children: "10,000s"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lab",
									children: "of additional affordable units Connecticut is estimated to need."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "stat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "num",
									children: ["40", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "yr" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lab",
									children: "affordability horizon CSHIC targets, keeping homes attainable for the long run."
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "src",
						children: [
							"Buyer-demand figure adapted from the Joint Center for Housing Studies of Harvard University; statewide shortage estimate per Connecticut housing-need assessments.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.jchs.harvard.edu/",
								target: "_blank",
								rel: "noopener noreferrer",
								children: "jchs.harvard.edu"
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "leadership",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sec-head reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Who we are"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Leadership & advisors." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "CSHIC brings together public-sector entrepreneurship, legislative experience, and land-use expertise to move projects from vision to reality." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "team-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "member reveal",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "avatar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "initials",
									children: "JY"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mbody",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Julian Yuliawan" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "role",
										children: "Founder & CEO"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A public-sector entrepreneur and affordable-housing advocate who founded CSHIC to advance attainable homeownership and community development across Connecticut." })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "member reveal",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "avatar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "initials",
									children: "JA"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mbody",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "James A. Amann" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "role",
										children: "Board of Directors"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Brings deep familiarity with Connecticut's legislative and policy landscape to the board, helping guide CSHIC's strategy and stakeholder engagement." })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "member reveal",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "avatar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "initials",
									children: "RP"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mbody",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Ralph Piselli" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "role",
										children: "Planning & Zoning Advisor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Advises CSHIC on planning, zoning, and land-use strategy — helping navigate municipal approvals and identify viable, community-fitting sites." })
								]
							})]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "partner",
			id: "partner",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sec-head reveal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Building together"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our development partner." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We deliver with experienced builders who share our commitment to attainable, community-rooted homeownership." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "partner-box reveal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "partner-mark",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Cornerstone",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Bridge",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Development Partner" })
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "plabel",
							children: "Development Partner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Cornerstone Bridge Development" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Cornerstone Bridge builds pathways to attainably priced condominiums — thoughtfully designed, durable, transit-rich homes for the \"missing middle.\" Their listen-first model and homebuyer-education programs help residents move into ownership and begin building generational wealth, strengthening communities one home at a time." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://www.cornerstonebridge.com/",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "btn btn-ghost",
							children: ["Visit Cornerstone Bridge ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "arrow",
								children: "→"
							})]
						})
					] })]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "contact",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "contact-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-info reveal",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "eyebrow",
								children: "Get involved"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Help build Connecticut's housing future." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lead",
								children: "Whether you're a municipal leader, landowner, funder, or neighbor who believes families should be able to own a home where they work — we'd like to hear from you."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cinfo-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "ci-ico",
									viewBox: "0 0 24 24",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 4h16v16H4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 6l8 6 8-6" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ci-k",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "ci-v",
									href: `mailto:${CONTACT}`,
									children: CONTACT
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cinfo-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "ci-ico",
									viewBox: "0 0 24 24",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "10",
										r: "2.5"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ci-k",
									children: "Registered office"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ci-v",
									children: "Milford, Connecticut"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cinfo-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "ci-ico",
									viewBox: "0 0 24 24",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 11l3 3 8-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ci-k",
									children: "Status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ci-v",
									children: "CT nonstock corporation · 501(c)(3) in process"
								})] })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cform reveal",
						children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "form-ok",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Your email app should open." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"If it didn't, write us directly at ",
								CONTACT,
								". We typically respond within a few business days."
							] })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: sendMessage,
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "name",
										children: "Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										id: "name",
										name: "name",
										placeholder: "Your name",
										autoComplete: "name"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "email",
										children: "Email"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										id: "email",
										name: "email",
										placeholder: "you@email.com",
										autoComplete: "email"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "role",
										children: "I'm reaching out as a…"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										id: "role",
										name: "role",
										placeholder: "Funder, town official, landowner, neighbor…"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "msg",
										children: "Message"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										id: "msg",
										name: "msg",
										placeholder: "Tell us how you'd like to get involved."
									})]
								}),
								error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "form-error",
									role: "alert",
									children: error
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "btn btn-primary",
									children: ["Send message ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "arrow",
										children: "→"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "note",
									children: "This form opens your email client. We typically respond within a few business days."
								})
							]
						})
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "foot-top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "foot-brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { dark: true }), "CSHIC"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "foot-blurb",
						children: "Constitution State Housing Initiative — building pathways to attainable homeownership and stronger communities across Connecticut."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "foot-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Explore" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#mission",
								children: "Mission"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#approach",
								children: "Our Approach"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#impact",
								children: "Why It Matters"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#leadership",
								children: "Leadership"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "foot-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Connect" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#partner",
								children: "Partners"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								children: "Get involved"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${CONTACT}`,
								children: CONTACT
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.cornerstonebridge.com/",
								target: "_blank",
								rel: "noopener noreferrer",
								children: "Cornerstone Bridge"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "foot-legal",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Constitution State Housing Initiative. Milford, Connecticut."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "badge",
					children: "CT nonstock corporation · 501(c)(3) application in process"
				})]
			})]
		}) })
	] });
}
//#endregion
export { Home as component };
