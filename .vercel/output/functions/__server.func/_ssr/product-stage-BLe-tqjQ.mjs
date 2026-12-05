import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { C as RepeatWrapping, D as Vector2, E as TubeGeometry, O as Vector3, S as Quaternion, _ as MeshPhysicalMaterial, a as useThree, d as Color, i as useFrame, l as CanvasTexture, m as MathUtils, n as OrbitControls, p as LatheGeometry, r as Canvas, s as PMREMGenerator, t as ContactShadows, u as CatmullRomCurve3, w as SRGBColorSpace, x as QuadraticBezierCurve3 } from "../_libs/@react-three/drei+[...].mjs";
import { n as useStudio, r as getFinish } from "./routes-Bvt5FSYi.mjs";
import { t as RoomEnvironment } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-stage-BLe-tqjQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STUDIO_FALLBACK = "#241f1c";
var armCurve = new QuadraticBezierCurve3(new Vector3(0, .22, 0), new Vector3(.5, 1.48, -.06), new Vector3(.02, 1.14, .3));
var armGeom = new TubeGeometry(armCurve, 96, .03, 20, false);
var mount = armCurve.getPoint(1);
var neck = armCurve.getPoint(0);
var shadeAim = armCurve.getTangent(1).clone().negate().normalize();
var shadeQuat = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), shadeAim);
var lipWorld = new Vector3(0, -.66, 0).applyQuaternion(shadeQuat).add(mount);
var baseGeo = new LatheGeometry([
	new Vector2(.001, 0),
	new Vector2(.58, .012),
	new Vector2(.86, .04),
	new Vector2(.94, .082),
	new Vector2(.86, .12),
	new Vector2(.5, .152),
	new Vector2(.22, .184),
	new Vector2(.11, .212)
], 80);
var shadeGeo = new LatheGeometry([
	new Vector2(.001, .04),
	new Vector2(.05, 0),
	new Vector2(.09, -.06),
	new Vector2(.18, -.16),
	new Vector2(.32, -.3),
	new Vector2(.45, -.46),
	new Vector2(.53, -.58),
	new Vector2(.55, -.66),
	new Vector2(.49, -.71),
	new Vector2(.45, -.72)
], 88);
var cordGeom = new TubeGeometry(new CatmullRomCurve3([
	new Vector3(.02, .028, -.72),
	new Vector3(.22, .016, -1.05),
	new Vector3(.06, .012, -1.42),
	new Vector3(-.28, .01, -1.78)
]), 48, .011, 8, false);
function studioColor() {
	if (typeof document === "undefined") return STUDIO_FALLBACK;
	return getComputedStyle(document.documentElement).getPropertyValue("--color-studio").trim() || STUDIO_FALLBACK;
}
function paintTexture(size, paint, colorSpace) {
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("canvas");
	paint(ctx, size);
	const texture = new CanvasTexture(canvas);
	texture.wrapS = RepeatWrapping;
	texture.wrapT = RepeatWrapping;
	texture.colorSpace = colorSpace;
	texture.anisotropy = 8;
	return texture;
}
function makeMaps(id) {
	const speck = id === "obsidian" ? .22 : .12;
	const base = paintTexture(256, (ctx, size) => {
		ctx.fillStyle = "#f4f1ea";
		ctx.fillRect(0, 0, size, size);
		for (let i = 0; i < 2200; i += 1) {
			const tone = 150 + Math.random() * 80;
			ctx.fillStyle = `rgba(${tone}, ${tone - 10}, ${tone - 22}, ${Math.random() * speck})`;
			ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1);
		}
		ctx.strokeStyle = "rgba(90, 70, 50, 0.08)";
		ctx.lineWidth = 2;
		for (let i = 0; i < 5; i += 1) {
			ctx.beginPath();
			ctx.moveTo(Math.random() * size, 0);
			ctx.bezierCurveTo(Math.random() * size, size * .35, Math.random() * size, size * .65, Math.random() * size, size);
			ctx.stroke();
		}
	}, SRGBColorSpace);
	base.repeat.set(1.4, 1);
	const shade = paintTexture(256, (ctx, size) => {
		ctx.fillStyle = "#f3f1ec";
		ctx.fillRect(0, 0, size, size);
		for (let i = 0; i < 1400; i += 1) {
			ctx.fillStyle = `rgba(50, 42, 34, ${Math.random() * .06})`;
			ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
		}
	}, SRGBColorSpace);
	shade.repeat.set(2, 1);
	const rough = paintTexture(256, (ctx, size) => {
		ctx.fillStyle = "#bdbdbd";
		ctx.fillRect(0, 0, size, size);
		for (let x = 0; x < size; x += 2) {
			const tone = 120 + Math.floor(Math.random() * 110);
			ctx.fillStyle = `rgb(${tone}, ${tone}, ${tone})`;
			ctx.fillRect(x, 0, 1, size);
		}
	}, "");
	rough.repeat.set(8, 1);
	return {
		base,
		shade,
		rough
	};
}
function makeFloor(color) {
	return paintTexture(1024, (ctx, size) => {
		ctx.fillStyle = color;
		ctx.fillRect(0, 0, size, size);
		const glow = ctx.createRadialGradient(size / 2, size / 2, 18, size / 2, size / 2, size * .2);
		glow.addColorStop(0, "rgba(138, 126, 112, 0.55)");
		glow.addColorStop(.55, "rgba(70, 62, 54, 0.22)");
		glow.addColorStop(1, "rgba(36, 31, 28, 0)");
		ctx.fillStyle = glow;
		ctx.fillRect(0, 0, size, size);
	}, SRGBColorSpace);
}
function mixWarmth(amount) {
	return `#${new Color("#d5e3f8").lerp(new Color("#ffc49a"), MathUtils.clamp(amount, 0, 1)).getHexString()}`;
}
function RoomEnv() {
	const gl = useThree((state) => state.gl);
	const scene = useThree((state) => state.scene);
	(0, import_react.useEffect)(() => {
		const pmrem = new PMREMGenerator(gl);
		const room = new RoomEnvironment();
		const target = pmrem.fromScene(room, .04);
		scene.environment = target.texture;
		scene.environmentIntensity = .78;
		room.dispose();
		pmrem.dispose();
		return () => {
			scene.environment = null;
			target.texture.dispose();
			target.dispose();
		};
	}, [gl, scene]);
	return null;
}
function Lights() {
	const key = useStudio((state) => state.key);
	const fill = useStudio((state) => state.fill);
	const rim = useStudio((state) => state.rim);
	const warmth = useStudio((state) => state.warmth);
	const keyColor = mixWarmth(warmth);
	const fillColor = mixWarmth(warmth * .75);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", {
			color: "#f3eadf",
			groundColor: "#2c261f",
			intensity: .32
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .05 }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				2.8,
				4.8,
				2.5
			],
			intensity: key,
			color: keyColor,
			castShadow: true,
			"shadow-mapSize": [1024, 1024],
			"shadow-bias": -18e-5,
			"shadow-normalBias": .03,
			"shadow-camera-near": .4,
			"shadow-camera-far": 16,
			"shadow-camera-left": -3.2,
			"shadow-camera-right": 3.2,
			"shadow-camera-top": 3.2,
			"shadow-camera-bottom": -3.2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				-3.1,
				2.1,
				1.6
			],
			intensity: fill,
			color: fillColor
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				-2.2,
				3.1,
				-2.8
			],
			intensity: rim,
			color: "#d5e2f6"
		})
	] });
}
function Floor() {
	const map = (0, import_react.useMemo)(() => makeFloor(studioColor()), []);
	(0, import_react.useEffect)(() => () => map.dispose(), [map]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		position: [
			0,
			0,
			0
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [9, 72] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			map,
			roughness: .96,
			metalness: 0
		})]
	});
}
function Lamp() {
	const finishId = useStudio((state) => state.finishId);
	const lampOn = useStudio((state) => state.lampOn);
	const finish = getFinish(finishId);
	const maps = (0, import_react.useMemo)(() => makeMaps(finishId), [finishId]);
	const bulbMat = (0, import_react.useRef)(null);
	const lipMat = (0, import_react.useRef)(null);
	const poolMat = (0, import_react.useRef)(null);
	const lampLight = (0, import_react.useRef)(null);
	const metalMat = (0, import_react.useMemo)(() => {
		return new MeshPhysicalMaterial({
			color: finish.metal.color,
			metalness: finish.metal.metalness,
			roughness: finish.metal.roughness,
			roughnessMap: maps.rough,
			envMapIntensity: 1.05,
			clearcoat: .22,
			clearcoatRoughness: .35
		});
	}, [finish, maps]);
	(0, import_react.useEffect)(() => {
		return () => {
			maps.base.dispose();
			maps.shade.dispose();
			maps.rough.dispose();
		};
	}, [maps]);
	(0, import_react.useEffect)(() => {
		return () => {
			metalMat.dispose();
		};
	}, [metalMat]);
	useFrame(({ clock }) => {
		const on = useStudio.getState().lampOn;
		const pulse = on ? .9 + Math.sin(clock.elapsedTime * 1.7) * .05 : 0;
		if (bulbMat.current) bulbMat.current.emissiveIntensity = pulse * 2.6;
		if (lipMat.current) lipMat.current.emissiveIntensity = on ? 1.35 + Math.sin(clock.elapsedTime * 1.7) * .12 : .02;
		if (lampLight.current) lampLight.current.intensity = pulse * 18;
		if (poolMat.current) poolMat.current.opacity = on ? .22 : 0;
	});
	const setCursor = (event, cursor) => {
		const target = event.nativeEvent.target;
		if (target instanceof HTMLElement) target.style.cursor = cursor;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			.012,
			0
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				geometry: baseGeo,
				castShadow: true,
				receiveShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
					map: maps.base,
					color: finish.base.color,
					roughness: finish.base.roughness,
					metalness: finish.base.metalness,
					envMapIntensity: .4
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					.118,
					0
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				material: metalMat,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
					.58,
					.006,
					10,
					80
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					.26,
					.178,
					.38
				],
				castShadow: true,
				onPointerDown: (event) => {
					event.stopPropagation();
					event.nativeEvent.stopImmediatePropagation();
				},
				onClick: (event) => {
					event.stopPropagation();
					useStudio.getState().toggleLamp();
				},
				onPointerOver: (event) => {
					event.stopPropagation();
					setCursor(event, "pointer");
				},
				onPointerOut: (event) => setCursor(event, ""),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.032,
					24,
					16
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: lampOn ? finish.glow : "#1a1714",
					emissive: finish.glow,
					emissiveIntensity: lampOn ? .7 : 0,
					roughness: .42
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					neck.x,
					neck.y,
					neck.z
				],
				material: metalMat,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.048,
					24,
					16
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				geometry: armGeom,
				material: metalMat,
				castShadow: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					mount.x,
					mount.y,
					mount.z
				],
				material: metalMat,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.04,
					24,
					16
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				geometry: cordGeom,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#3a342e",
					roughness: .9,
					metalness: 0
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
				position: [
					mount.x,
					mount.y,
					mount.z
				],
				quaternion: shadeQuat,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
						geometry: shadeGeo,
						castShadow: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
							map: finish.shade.transmission > .2 ? void 0 : maps.shade,
							color: finish.shade.color,
							roughness: finish.shade.roughness,
							metalness: finish.shade.metalness,
							transmission: finish.shade.transmission,
							thickness: finish.shade.thickness,
							ior: 1.5,
							clearcoat: finish.shade.clearcoat,
							clearcoatRoughness: .22,
							envMapIntensity: 1,
							attenuationColor: finish.glow,
							attenuationDistance: finish.shade.transmission > 0 ? .55 : 100,
							transparent: finish.shade.transmission > 0,
							emissive: finish.glow,
							emissiveIntensity: lampOn && finish.shade.transmission < .2 ? .06 : 0,
							side: 2
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
						position: [
							0,
							.055,
							0
						],
						material: metalMat,
						castShadow: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
							.038,
							24,
							16
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
						position: [
							0,
							-.02,
							0
						],
						material: metalMat,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
							.055,
							.06,
							.07,
							24
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						position: [
							0,
							-.24,
							0
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
							.07,
							28,
							18
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							ref: bulbMat,
							color: finish.glow,
							emissive: finish.glow,
							emissiveIntensity: lampOn ? 2.4 : 0
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
						ref: lampLight,
						position: [
							0,
							-.22,
							0
						],
						color: finish.glow,
						intensity: lampOn ? 16 : 0,
						distance: 3.2,
						decay: 2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
						position: [
							0,
							-.68,
							0
						],
						rotation: [
							Math.PI / 2,
							0,
							0
						],
						material: metalMat,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
							.5,
							.012,
							12,
							64
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						position: [
							0,
							-.66,
							0
						],
						rotation: [
							Math.PI / 2,
							0,
							0
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
							.44,
							.01,
							10,
							64
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							ref: lipMat,
							color: finish.glow,
							emissive: finish.glow,
							emissiveIntensity: lampOn ? 1.4 : .02
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				position: [
					lipWorld.x,
					.004,
					lipWorld.z
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.7, 48] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					ref: poolMat,
					color: finish.glow,
					transparent: true,
					opacity: lampOn ? .22 : 0,
					depthWrite: false,
					blending: 2
				})]
			})
		]
	});
}
function CameraRig() {
	const ref = (0, import_react.useRef)(null);
	const autoRotate = useStudio((state) => state.autoRotate);
	const resetToken = useStudio((state) => state.resetToken);
	const zoomToken = useStudio((state) => state.zoomToken);
	(0, import_react.useLayoutEffect)(() => {
		let frames = 0;
		let id = 0;
		const tick = () => {
			const controls = ref.current;
			if (controls) {
				controls.saveState();
				return;
			}
			if (frames < 30) {
				frames += 1;
				id = requestAnimationFrame(tick);
			}
		};
		id = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(id);
	}, []);
	(0, import_react.useEffect)(() => {
		if (resetToken === 0) return;
		ref.current?.reset();
	}, [resetToken]);
	(0, import_react.useEffect)(() => {
		if (zoomToken === 0) return;
		const controls = ref.current;
		if (!controls) return;
		const dir = useStudio.getState().zoomDir;
		const camera = controls.object;
		const offset = camera.position.clone().sub(controls.target);
		const next = MathUtils.clamp(offset.length() * (dir > 0 ? .78 : 1.28), controls.minDistance, controls.maxDistance);
		offset.setLength(next);
		camera.position.copy(controls.target).add(offset);
		controls.update();
	}, [zoomToken]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
		ref,
		enablePan: false,
		enableDamping: true,
		dampingFactor: .08,
		rotateSpeed: .72,
		zoomSpeed: .68,
		autoRotate,
		autoRotateSpeed: .6,
		minDistance: 2.05,
		maxDistance: 5.6,
		minPolarAngle: .4,
		maxPolarAngle: Math.PI / 2 - .05,
		target: [
			0,
			.72,
			.08
		]
	});
}
function ProductStage() {
	const background = (0, import_react.useMemo)(() => studioColor(), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			shadows: true,
			dpr: [1, 1.6],
			camera: {
				position: [
					1.78,
					1.08,
					2.48
				],
				fov: 32,
				near: .08,
				far: 40
			},
			gl: {
				antialias: true,
				alpha: false,
				powerPreference: "high-performance",
				stencil: false
			},
			onCreated: ({ gl }) => {
				gl.toneMapping = 4;
				gl.toneMappingExposure = 1.05;
				gl.shadowMap.type = 2;
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
					attach: "background",
					args: [background]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoomEnv, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lights, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lamp, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floor, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactShadows, {
					position: [
						0,
						.006,
						0
					],
					opacity: .38,
					scale: 8,
					blur: 2.4,
					far: 1.8,
					resolution: 512,
					color: "#120e0b",
					frames: 1
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraRig, {})
			]
		})
	});
}
//#endregion
export { ProductStage };
