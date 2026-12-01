// 모든 모델 데이터 (index.html, model.html 공용)
// id는 URL에 쓰임: model.html?id=virtuosonet
const data = [
        {
            id: "virtuosonet",
            name: "VirtuosoNet",
            desc: "VirtuosoNet employs a hierarchical approach that first predicts tempo and dynamics at the measure level, then refines them at the note level to render musical expressions consistently over long-term sections.",
            tags: ["hierarchical", "multiscale", "expression"],
            tracks: [
                { n: "Beethoven: 32 Variations in C minor, WoO 80", url: "https://ren-con2025-audition-page.vercel.app/assets/virtuosonet/30_RenCon_e5825da0-beb0-4fed-b568-8ecfbdb59ab0/virtuosonet_beethoven.wav" },
                { n: "Mozart-Volodos: Turkish March", url: "https://ren-con2025-audition-page.vercel.app/assets/virtuosonet/30_RenCon_e5825da0-beb0-4fed-b568-8ecfbdb59ab0/virtuosonet_mozart-volodos.wav" },
                { n: "Rachmaninoff: Romance", url: "https://ren-con2025-audition-page.vercel.app/assets/virtuosonet/30_RenCon_e5825da0-beb0-4fed-b568-8ecfbdb59ab0/virtuosonet_rachmaninoff.wav" }
            ]
        },
        {
            id: "contin-u",
            name: "Contin-U",
            desc: "Contin-U adapts a unified cross-modal Transformer approach that engages the input score to image and leverages the model's direct image-to-audio synthesis pathway, generating expressive audio without requiring intermediate symbolic performance.",
            tags: ["cross-modal", "image-to-audio", "unified"],
            tracks: [
                { n: "Beethoven: 32 Variations in C minor, WoO 80 - Theme and the first 5 variations", url: "https://ren-con2025-audition-page.vercel.app/assets/Contin-U/audio_renderings/32_Variations_in_C_minor_WoO_80_First_5.wav" },
                { n: "Handel: Capriccio in G minor, HWV 483", url: "https://ren-con2025-audition-page.vercel.app/assets/Contin-U/audio_renderings/CAPRICCIO_en_sol_mineur_HWV_483_-_Handel.wav" },
                { n: "Scriabin: Etude in B Major, Op.8 No.4", url: "https://ren-con2025-audition-page.vercel.app/assets/Contin-U/audio_renderings/12_Etudes_Op.8__Alexander_Scriabin_Alexander_Scriabin_Etude_in_B_Major_Op.8_No.4.wav" }
            ]
        },
        {
            id: "cuefreeexpresspedal",
            name: "CueFreeExpressPedal",
            desc: "CueFreeExpressPedal uses transformer encoders designed to take bare minimum input features from symbolic music data, making ontime micro-adjustments and offtime micro-adjustments while sustain pedal use or tempo deviations are beat-wise.",
            tags: ["transformer", "minimal-input", "micro-adjustments"],
            tracks: [
                { n: "Beethoven: 32 Variations in C minor, WoO 80", url: "https://ren-con2025-audition-page.vercel.app/assets/CueFreeExpressPedal/32_RenCon_10ca87d0-177c-4204-bf3b-969fd7c51695/Performances/32Variations_CFEP_Performance.wav" },
                { n: "Handel: Capriccio in G minor, HWV 483", url: "https://ren-con2025-audition-page.vercel.app/assets/CueFreeExpressPedal/32_RenCon_10ca87d0-177c-4204-bf3b-969fd7c51695/Performances/Cappricio_CFEP_Performance.wav" },
                { n: "Secret of the Forest", url: "https://ren-con2025-audition-page.vercel.app/assets/CueFreeExpressPedal/32_RenCon_10ca87d0-177c-4204-bf3b-969fd7c51695/Performances/SecretoftheForest_CFEP_Performance.wav" }
            ]
        },
        {
            id: "elegantaipianist",
            name: "ElegantAIPianist",
            desc: "ElegantAIPianist addresses expressive piano performance through a pipeline of tokenization, detokenization, and post-processing with bidirectional encoder, leveraging note-aligned datasets to capture fine-grained timing, dynamics, and articulation for expressive output.",
            tags: ["pipeline", "tokenization", "fine-grained"],
            tracks: [
                { n: "Amy Beach: Eskimos, Op.64, No.4", url: "https://ren-con2025-audition-page.vercel.app/assets/ElegantAIPianist/24_edit_a232a72b-f7e2-4240-914c-a936425571ef/MIREX-Generated%20performance%20wav/AMY(BRAHMS)_TRIMMED.wav" },
                { n: "Prokofiev: Piano Concerto No.2, Op.16", url: "https://ren-con2025-audition-page.vercel.app/assets/ElegantAIPianist/24_edit_a232a72b-f7e2-4240-914c-a936425571ef/MIREX-Generated%20performance%20wav/Prokofiev_%E2%85%A1%20latter%20half.wav" },
                { n: "Rachmaninoff: Romance", url: "https://ren-con2025-audition-page.vercel.app/assets/ElegantAIPianist/24_edit_a232a72b-f7e2-4240-914c-a936425571ef/MIREX-Generated%20performance%20wav/RACHMANINOFF.wav" }
            ]
        },
        {
            id: "midihum",
            name: "Midihum",
            desc: "Midihum uses XGBoost gradient boosted trees trained on piano competition performance data, employing approximately 400 features derived from note characteristics to predict velocity modification while preserving original note timing and pitch information.",
            tags: ["XGBoost", "velocity-prediction", "feature-engineering"],
            tracks: [
                { n: "Beethoven: 32 Variations (Disklavier)", url: "https://ren-con2025-audition-page.vercel.app/assets/midihum/26_RenCon_6c86c291-e72e-4704-a69e-c687a2103796/32_Variations_in_C_minor_WoO_80_First_5_humanized_cp-disklavier.wav" },
                { n: "Handel: Capriccio in G minor (Disklavier)", url: "https://ren-con2025-audition-page.vercel.app/assets/midihum/26_RenCon_6c86c291-e72e-4704-a69e-c687a2103796/CAPRICCIO_en_sol_mineur_HWV_483_-_Handel_humanized_cp-disklavier.wav" },
                { n: "Rachmaninoff: Romance (Disklavier)", url: "https://ren-con2025-audition-page.vercel.app/assets/midihum/26_RenCon_6c86c291-e72e-4704-a69e-c687a2103796/12_Romances_Op.wav" }
            ]
        },
        {
            id: "scoreperlocknar",
            name: "ScorePerLockNAR",
            desc: "ScorePerLockNAR employs a non-autoregressive Transformer trained with PerTok vocabulary for expressive piano performance rendering, using fine-tuned ATEPP models to predict expressive parameters with three-simple musically motivated outputs for melody, accompaniment, and phrase blocks.",
            tags: ["non-autoregressive", "PerTok", "ATEPP"],
            tracks: [
                { n: "Beethoven: 32 Variations", url: "https://ren-con2025-audition-page.vercel.app/assets/ScorePerLockNAR/9_RenCon_f5e36431-5247-4031-ac6c-781bafe73164/beethoven_32_variations.wav" },
                { n: "Mozart: Sonata K545, mm.1-32", url: "https://ren-con2025-audition-page.vercel.app/assets/ScorePerLockNAR/9_RenCon_f5e36431-5247-4031-ac6c-781bafe73164/mozart_sonata_k545_mm1-32.wav" },
                { n: "Rachmaninoff: Romance", url: "https://ren-con2025-audition-page.vercel.app/assets/ScorePerLockNAR/9_RenCon_f5e36431-5247-4031-ac6c-781bafe73164/12_Romances_Op.21__Sergei_Rachmaninoff_Zdes_khorosho_-_Arrangement_for_solo_piano.wav" }
            ]
        },
        {
            id: "yqx-plus",
            name: "YQX+",
            desc: "YQX+ presents a framework for probabilistic machine learning of note-level target from Basis Mixer representations, integrating diverse models such as flow matching for rendering expressive piano performance using contextual feature representations.",
            tags: ["probabilistic", "note-level", "flow-matching"],
            tracks: [
                { n: "Beethoven: 32 Variations (Disklavier)", url: "https://ren-con2025-audition-page.vercel.app/assets/yqx+/YQX+/Beethoven_cp-disklavier.mp3" },
                { n: "Scarlatti: Sonata in B minor K.87 (Disklavier)", url: "https://ren-con2025-audition-page.vercel.app/assets/yqx+/YQX+/Scarlatti_cp-disklavier.mp3" },
                { n: "Handel: Capriccio in G minor (Disklavier)", url: "https://ren-con2025-audition-page.vercel.app/assets/yqx+/YQX+/Handel_cp-disklavier.mp3" }
            ]
        },
        {
            id: "directormusices",
            name: "DirectorMusices",
            desc: "DirectorMusices uses a collection of algorithms for shaping musical performances with three distinct models: a dynamics model predicting from 48 note features, a phrasing rule for timing modulation, and a ritardando model based on experimental data from tempo variations and deceleration patterns.",
            tags: ["rule-based", "dynamics", "ritardando"],
            tracks: [
                { n: "Beethoven: 32 Variations", url: "https://ren-con2025-audition-page.vercel.app/assets/DirectorMusices/31_edit_adec158b-151c-44a0-9c66-a80a8b0cb360/Beethoven_32_Variations.wav" },
                { n: "Handel: Capriccio in G minor", url: "https://ren-con2025-audition-page.vercel.app/assets/DirectorMusices/31_edit_adec158b-151c-44a0-9c66-a80a8b0cb360/Handel_Capriccio.wav" },
                { n: "Mozart: Sonata K545", url: "https://ren-con2025-audition-page.vercel.app/assets/DirectorMusices/31_edit_adec158b-151c-44a0-9c66-a80a8b0cb360/Mozart_K545.wav" }
            ]
        },
        {
            id: "renconnoisseur",
            name: "RenConnoisseur",
            desc: "RenConnoisseur renders performances from scores using simple rules with specialized evaluators for tempo, dynamics, timing, and phrasing, employing harmonic analysis through triad detection and skyline-based melodic contour processing with cubic spline interpolation for expression curves.",
            tags: ["rule-based", "harmonic-analysis", "cubic-spline"],
            tracks: [
                { n: "Beethoven: 32 Variations", url: "https://ren-con2025-audition-page.vercel.app/assets/RenConnoisseur/submission_renconnoisseur/render_beethoven_disklavier.wav" },
                { n: "Handel: Capriccio in G minor", url: "https://ren-con2025-audition-page.vercel.app/assets/RenConnoisseur/submission_renconnoisseur/render_h%C3%A4ndel_disklavier.wav" },
                { n: "Mozart: Sonata K545", url: "https://ren-con2025-audition-page.vercel.app/assets/RenConnoisseur/submission_renconnoisseur/render_mozart_disklavier.wav" }
            ]
        }
    ];
