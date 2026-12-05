import { FamilySlug, ResearchSeriesSlug } from '../types/thinknet';

export interface VisualAsset {
  src: string;
  alt: string;
  caption: string;
}

export const visualAssets = {
  heroLab: {
    src: '/src/assets/images/thinknet_hero_lab_1795512507262.jpg',
    alt: 'ThinkNet AI research and compute laboratory with obsidian server racks and blue optical routing',
    caption: 'ThinkNet Compute & Experimentation Environment',
  },
  liioOptics: {
    src: '/src/assets/images/liio_observatory_optics_1795512511189.jpg',
    alt: 'Multi-layer optical tensor interferometer representing LIIO internal model inspection',
    caption: 'LIIO — Internal Computational Inspection Architecture',
  },
  safetyTrust: {
    src: '/src/assets/images/safety_trust_shield_1795790545591.jpg',
    alt: 'Layered translucent containment lattice representing ThinkNet AI Safety, Alignment, Security and Trust',
    caption: 'AI Safety, Alignment, Security & Trust Containment Lattice',
  },
  multimodalMie: {
    src: '/src/assets/images/multimodal_mie_fusion_1795790546258.jpg',
    alt: 'Optical prism and geometric waveform tensor chamber representing MMTE and MIE convergence',
    caption: 'MMTE + MIE — Multimodal Multilingual Intelligence Convergence',
  },
  enterpriseMesh: {
    src: '/src/assets/images/enterprise_applied_mesh_1795790547362.jpg',
    alt: 'Modular enterprise compute topology connected to industrial, medical, and scientific domain manifolds',
    caption: 'Enterprise, Niche Industry & Applied AI Architecture',
  },
  researchSeries: {
    mythor: {
      src: '/src/assets/images/series_mythor_1795948746832.jpg',
      alt: 'Sapphire and glass polyhedral research core inside precision cyan-calibrated instrument rings representing MYTHOR',
      caption: 'MYTHOR — Frontier Intelligence & Beyond-Human Capability Research',
    },
    companionverse: {
      src: '/src/assets/images/series_companionverse_1795948747619.jpg',
      alt: 'Interlocking optical quartz rings bridged by cobalt filaments representing COMPANIONVERSE human assistance intelligence',
      caption: 'COMPANIONVERSE — General-Purpose Intelligence & Human Assistance',
    },
    zero2system: {
      src: '/src/assets/images/series_zero2system_1795948747277.jpg',
      alt: 'Layered bare-metal computing planes ascending from silicon arrays to neural waveguides representing ZERO2SYSTEM',
      caption: 'ZERO2SYSTEM — From-Scratch Software & Infrastructure Engineering',
    },
    scaleforge: {
      src: '/src/assets/images/series_scaleforge_1795948748024.jpg',
      alt: 'Geodesic global network sphere ringed by synchronized orbital compute shards representing SCALEFORGE',
      caption: 'SCALEFORGE — System Design at Planetary Scale',
    },
    siliconforge: {
      src: '/src/assets/images/series_siliconforge_1795948748583.jpg',
      alt: 'Iridescent semiconductor microprocessor die paired with machined CAD hardware assembly representing SILICONFORGE',
      caption: 'SILICONFORGE — CAD, EDA & Semiconductor Design',
    },
  } satisfies Record<ResearchSeriesSlug, VisualAsset>,
  families: {
    'intelligence-research': {
      src: '/src/assets/images/family_intelligence_graph_1795512508374.jpg',
      alt: 'Mathematical topology lattice and sapphire polyhedra representing Family 01 Intelligence and Research',
      caption: 'Family 01 — Intelligence & Research Topology',
    },
    'real-world-engineering': {
      src: '/src/assets/images/family_robotics_cad_1795512508989.jpg',
      alt: 'Precision articulated robotic manipulator and wireframe CAD digital twin representing Family 02',
      caption: 'Family 02 — Real-World Engineering & Digital Twin',
    },
    'low-level-engineering': {
      src: '/src/assets/images/family_silicon_kernel_1795512508592.jpg',
      alt: 'Silicon GPU die and anodized heatsink cross-section representing Family 03 Low-Level Model Engineering',
      caption: 'Family 03 — Silicon Execution & Kernel Machinery',
    },
    'agentic-generative': {
      src: '/src/assets/images/family_agentic_system_1795512509305.jpg',
      alt: 'Radial interconnected autonomous instrument nodes representing Family 04 Agentic and Generative AI',
      caption: 'Family 04 — Coordinated Agentic & Generative Architecture',
    },
    'multimodal-training': {
      src: '/src/assets/images/multimodal_mie_fusion_1795790546258.jpg',
      alt: 'Optical prism and volumetric voxel waveguides representing Family 05 Multimodal Training Environment',
      caption: 'Family 05 — MMTE Multimodal Training Environment',
    },
    'multilingual-intelligence': {
      src: '/src/assets/images/family_intelligence_graph_1795512508374.jpg',
      alt: 'Cross-lingual topology lattice representing Family 06 Multilingual Intelligence Environment',
      caption: 'Family 06 — MIE Multilingual Intelligence Environment',
    },
  } satisfies Record<FamilySlug, VisualAsset>,
  domains: {
    'dom-text-language': {
      src: '/src/assets/images/domain_text_language_1795792427745.jpg',
      alt: 'Translucent optical token glass plates etched with cyan attention pathways representing Text and Language AI',
      caption: 'Domain 01 — Text & Language AI',
    },
    'dom-vision-image': {
      src: '/src/assets/images/domain_vision_optics_1795792407439.jpg',
      alt: 'Precision computer vision optical lens assembly and CMOS sensor with cyan laser calibration grid',
      caption: 'Domain 02 — Computer Vision & Image AI',
    },
    'dom-video-film': {
      src: '/src/assets/images/domain_video_temporal_1795792408158.jpg',
      alt: 'Sequential glass temporal film frames aligned along an electric cyan optical trajectory beam',
      caption: 'Domain 03 — Video & Film AI',
    },
    'dom-world-spatial': {
      src: '/src/assets/images/domain_world_spatial_1795792408199.jpg',
      alt: 'Volumetric 3D topographic LiDAR wireframe terrain suspended above a precision black instrument bench',
      caption: 'Domain 04 — World Models & Spatial AI',
    },
    'dom-generative-agentic': {
      src: '/src/assets/images/family_agentic_system_1795512509305.jpg',
      alt: 'Interconnected autonomous tool-use and multi-agent coordination nodes',
      caption: 'Domain 05 — Generative & Agentic AI',
    },
    'dom-3d-animation': {
      src: '/src/assets/images/domain_3d_animation_1795792407850.jpg',
      alt: 'Articulated carbon-fiber and wireframe kinematic 3D mesh sculpture with glowing cyan rigging joints',
      caption: 'Domain 06 — 3D & Animation AI',
    },
    'dom-movie-vfx': {
      src: '/src/assets/images/domain_vfx_production_1795792409250.jpg',
      alt: 'Virtual production cinema camera rig on a motorized track facing a curved cyan LED light array',
      caption: 'Domain 07 — Movie, VFX & Digital Production',
    },
    'dom-game-ai': {
      src: '/src/assets/images/domain_game_simulation_1795792427438.jpg',
      alt: 'Interactive dark obsidian game simulation labyrinth with procedural cyan agent navigation paths',
      caption: 'Domain 08 — Game AI',
    },
    'dom-audio-speech': {
      src: '/src/assets/images/domain_audio_speech_1795792409829.jpg',
      alt: 'Anechoic acoustic transducer chamber with concentric glass wave resonator rings',
      caption: 'Domain 09 — Audio & Speech AI',
    },
    'dom-real-world-applied': {
      src: '/src/assets/images/enterprise_applied_mesh_1795790547362.jpg',
      alt: 'Modular enterprise and applied AI infrastructure manifold serving scientific and industrial domains',
      caption: 'Domain 10 — Real-World Problems & Applied AI',
    },
  } as Record<string, VisualAsset>,
};
