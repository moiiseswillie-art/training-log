// The whole program lives here. Edit this file to change exercises, sets or notes.
// kind "log": weight and reps per set, with double progression.
// kind "check": tick off sets or rounds, nothing to weigh.
window.PROGRAM = {
  rampWeeks: 2,
  deloadEvery: 5,
  days: [
    { name: "Lower strength and power", short: "Lower", focus: "Squat, hinge, single leg, jumps", warmup: true, exercises: [
      { name: "Box jumps or jump squats", kind: "check", sets: 3, note: "3 x 5. First, while fresh. Step down, do not jump down. Full rest." },
      { name: "Back squat or leg press", kind: "log", sets: 4, reps: [6, 8], inc: 5, note: "2 to 3 min rest. Stop 1 to 2 reps short of failure." },
      { name: "Romanian deadlift", kind: "log", sets: 3, reps: [8, 10], inc: 5, note: "Slow lowering. Hamstrings and glutes." },
      { name: "Bulgarian split squat", kind: "log", sets: 3, reps: [8, 10], inc: 5, note: "Each leg. Weight is per dumbbell." },
      { name: "Standing calf raise", kind: "log", sets: 3, reps: [12, 15], inc: 5, note: "Pause at the bottom. Protects ankles and Achilles." },
      { name: "Pallof press", kind: "log", sets: 3, reps: [10, 12], inc: 2.5, note: "Each side. Anti rotation core." },
      { name: "45 degree back extension", kind: "log", sets: 3, reps: [10, 12], inc: 5, note: "Pause at the top. Lower back and spinal erectors." }
    ]},
    { name: "Upper strength and rotation", short: "Upper", focus: "Press, row, medicine ball throws, core", warmup: true, exercises: [
      { name: "Medicine ball rotational throw", kind: "check", sets: 4, note: "4 x 5 each side against a wall. Fast and explosive. This is the boxer style power." },
      { name: "Incline dumbbell press", kind: "log", sets: 4, reps: [8, 10], inc: 5, note: "Controlled lowering." },
      { name: "Heavy chest supported row", kind: "log", sets: 4, reps: [8, 10], inc: 5, note: "Pull the elbows back and squeeze. Thickness, not width." },
      { name: "Landmine press", kind: "log", sets: 3, reps: [8, 10], inc: 5, note: "Each arm. Drive from the hips." },
      { name: "Face pull", kind: "log", sets: 3, reps: [12, 15], inc: 2.5, note: "Pull to the forehead. Mid and lower traps." },
      { name: "Cable woodchop", kind: "log", sets: 3, reps: [10, 12], inc: 2.5, note: "Each side. Obliques and rotation." },
      { name: "Hanging leg raise", kind: "log", sets: 3, reps: [8, 12], inc: 0, note: "Bodyweight. Add reps first. Lower abs." }
    ]},
    { name: "Sprints, mobility and core", short: "Sprints", focus: "Conditioning, vascular health, ankles and hips", warmup: false, exercises: [
      { name: "Warm up, 15 minutes", kind: "check", sets: 1, note: "Easy bike, leg swings, then 3 build up runs at 50, 70 and 85 percent. Never sprint cold." },
      { name: "Sprints", kind: "check", sets: 6, weekly: [
          { upTo: 2, text: "Weeks 1 and 2: 10 seconds each on a bike or incline treadmill. 90 seconds easy between." },
          { upTo: 4, text: "Weeks 3 and 4: 15 seconds flat at 85 to 90 percent. Walk back for recovery." },
          { upTo: 99, text: "Week 5 on: 4 to 8 sprints of 20 seconds near all out. 2 minutes easy between." }
        ]},
      { name: "Mobility flow, 20 minutes", kind: "check", sets: 1, note: "Full routine at the bottom of this page." },
      { name: "Dead bug", kind: "log", sets: 3, reps: [10, 12], inc: 0, note: "Slow and braced. Bodyweight." },
      { name: "Suitcase carry", kind: "log", sets: 3, reps: [30, 30], inc: 5, note: "30 m each side. Reps column is meters." },
      { name: "Ab wheel", kind: "log", sets: 3, reps: [8, 12], inc: 0, note: "Stop before your lower back sags." }
    ]},
    { name: "Lower glutes and hinge", short: "Glutes", focus: "Hip thrust, deadlift, lunges, adductors", warmup: true, exercises: [
      { name: "Hip thrust", kind: "log", sets: 4, reps: [8, 10], inc: 10, note: "Pause at the top. Glute size." },
      { name: "Trap bar deadlift", kind: "log", sets: 3, reps: [5, 6], inc: 10, note: "Stop 2 reps short of failure. Keep it moderate after sprint day." },
      { name: "Walking lunge", kind: "log", sets: 3, reps: [10, 12], inc: 5, note: "Each leg. Dumbbells at your sides." },
      { name: "Leg curl", kind: "log", sets: 3, reps: [10, 12], inc: 5, note: "Seated or lying." },
      { name: "Copenhagen plank", kind: "check", sets: 3, note: "20 seconds each side. Adductors, groin and hip joint health." },
      { name: "Sled push or farmer carry", kind: "check", sets: 4, note: "20 m each. Legs, grip and conditioning." }
    ]},
    { name: "Upper and conditioning", short: "Upper B", focus: "Overhead press, pulls, bag or bike rounds", warmup: true, exercises: [
      { name: "Standing dumbbell overhead press", kind: "log", sets: 4, reps: [6, 8], inc: 2.5, note: "Weight is per dumbbell." },
      { name: "Single arm dumbbell row", kind: "log", sets: 4, reps: [8, 10], inc: 5, note: "Each arm. Back thickness through the middle." },
      { name: "Dips or close grip push up", kind: "log", sets: 3, reps: [8, 12], inc: 5, note: "Chest and triceps." },
      { name: "Prone Y raise", kind: "log", sets: 3, reps: [12, 15], inc: 2.5, note: "Lying face down on an incline bench. Lower traps. Light and slow." },
      { name: "Biceps and triceps superset", kind: "log", sets: 3, reps: [10, 12], inc: 2.5, note: "Short rest. Arms stay in the build." },
      { name: "Finisher: heavy bag or assault bike", kind: "check", sets: 6, note: "6 rounds of 2 minutes hard, 1 minute easy. About 18 minutes." }
    ]}
  ],
  warmup: "Ten minutes of the mobility routine before lifting.",
  mobility: [
    "Ankles: knee to wall rocks, 10 each side. Calf stretch on a step, 30 seconds each.",
    "Feet: short foot holds and toe yoga, 10 reps. Barefoot balance, 30 seconds each side.",
    "Hips: 90/90 switches, 10 reps. Deep squat hold, 1 minute.",
    "Hip flexors: half kneeling stretch with a glute squeeze, 45 seconds each side.",
    "Thoracic spine: open book rotations, 10 each side.",
    "Shoulders: wall slides and band pull aparts, 12 reps each."
  ],
  glucose: [
    "Lifting and sprints usually keep glucose steady or push it up. Steady cardio usually pulls it down, often within 45 minutes.",
    "Suggested start for sprints or lifting is about 90 to 126 mg/dL or higher. Below 90, eat 10 to 20 g of fast carbs and wait.",
    "Above 270 mg/dL, check ketones. At 1.5 mmol/L or more, skip training.",
    "Low risk lasts up to 24 hours after training, highest overnight after afternoon or evening sessions."
  ],
  glucoseSource: { label: "International consensus on exercise in type 1 diabetes (Lancet Diabetes and Endocrinology)", url: "https://ddg.info/fileadmin/user_upload/Riddel_Exercise_Management_in_type_1_diabetes_Lancet_2017.pdf" },
  sources: [
    { label: "Sprint interval training, 12 week study (BMJ Open Sport and Exercise Medicine)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5117024" },
    { label: "Load versus repetition progression (PeerJ)", url: "https://peerj.com/articles/14142" },
    { label: "Peter Attia training blueprint, Diary of a CEO (summary)", url: "https://shortform.com/podcast/episode/the-diary-of-a-ceo-with-steven-bartlett-2025-10-10-episode-summary-most-replayed-moment-the-7-day-training-blueprint-to-live-longer-peter-attia" }
  ]
};
