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
      { name: "Landmine serratus punch", kind: "log", sets: 2, reps: [10, 12], inc: 5, note: "Each side. Punch the shoulder blade forward, ribs down. Serratus and rotational power." },
      { name: "Hanging leg raise", kind: "log", sets: 3, reps: [8, 12], inc: 0, note: "Bodyweight. Add reps first. Lower abs." },
      { name: "Dead hang", kind: "check", sets: 2, note: "Max hold, shoulders active. Grip and shoulder health. Note your best time and beat it." }
    ]},
    { name: "Sprints, mobility and core", short: "Sprints", focus: "Conditioning, vascular health, ankles and hips", warmup: false, exercises: [
      { name: "Warm up, 15 minutes", kind: "check", sets: 1, note: "Easy bike, leg swings, then 3 build up runs at 50, 70 and 85 percent. Never sprint cold." },
      { name: "Sprints or intervals", kind: "check", sets: 6, weekly: [
          { when: function(w){return w<=2}, text: "Weeks 1 and 2 ramp: 6 x 10 seconds on a bike or incline treadmill, 90 seconds easy between. Smooth and fast, not all out." },
          { when: function(w){return w%5===0}, text: "Deload: 4 x 10 second sprints, then 15 minutes easy zone 2. Retest your benchmarks this week." },
          { when: function(w){return w%2===1}, text: "Version A, sprints: 6 x 20 m acceleration starts (45 degree lean, short fast steps, walk back), then 8 x 8 to 10 second hill or incline sprints at max effort, walk down 60 to 90 seconds." },
          { when: function(w){return true}, text: "Version B, Norwegian 4x4: 4 rounds of 4 minutes hard at 85 to 95 percent of max heart rate, 3 minutes easy jog or walk between. Hard but steady, not a sprint. Tick one dot per round." }
        ]},
      { name: "Mobility flow, 20 minutes", kind: "check", sets: 1, note: "Full routine at the bottom of this page." },
      { name: "Dead bug", kind: "log", sets: 3, reps: [10, 12], inc: 0, note: "Slow and braced. Bodyweight." },
      { name: "Suitcase carry", kind: "log", sets: 3, reps: [30, 30], inc: 5, note: "30 m each side. Reps column is meters." },
      { name: "Ab wheel", kind: "log", sets: 3, reps: [8, 12], inc: 0, note: "Stop before your lower back sags." },
      { name: "Stomach vacuum", kind: "check", sets: 3, note: "20 second holds, exhaled and standing or on all fours. Deep core and a tighter waist." }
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
      { name: "Cable lateral raise", kind: "log", sets: 3, reps: [12, 15], inc: 2.5, note: "Lead with the elbow, slight pinkies up. Capped shoulders." },
      { name: "Incline dumbbell curl", kind: "log", sets: 3, reps: [10, 12], inc: 2.5, note: "Arms hang back, full stretch. Biceps long head. Weight is per dumbbell." },
      { name: "Spider curl", kind: "log", sets: 3, reps: [10, 12], inc: 2.5, note: "Chest on the bench, squeeze at the top. Biceps short head. Go straight on from the incline curl." },
      { name: "Finisher: heavy bag or assault bike", kind: "check", sets: 4, note: "4 rounds of 2 minutes hard, 1 minute easy. About 12 minutes. Aim for zone 4 to 5." }
    ]}
  ],
  warmup: "Before lifting, about 8 minutes: jump rope or bike for 3, Hip CARs 5 each way each leg, face pulls or band pull aparts 2 x 15, bird dogs 1 x 8 each side. Then start. Optional extra day: 20 minutes of zone 2 walking plus the Foundation Feet and Hip Unlock blocks below.",
  mobility: [
    "Foundation Feet, 12 minutes: toe yoga 2 x 10 each way, toe spreads 2 x 10 with 3 second holds, kneeling big toe stretch 3 x 30 seconds, tibialis raises 2 x 15 to 20, knee to wall ankle rocks 2 x 10 each side.",
    "Hip Unlock, 18 minutes: Hip CARs 5 each way each leg, 90/90 switches 2 x 8, world's greatest stretch 2 x 5 each side, couch stretch 2 x 60 seconds each side, Cossack squats 2 x 6 each side, pigeon stretch 2 x 45 seconds each side, frog stretch 2 x 45 seconds.",
    "Thoracic spine: open book rotations, 10 each side.",
    "Shoulders: wall slides and band pull aparts, 12 reps each.",
    "Calves: stretch on a step, 30 seconds each. Barefoot balance, 30 seconds each side."
  ],
  benchmarks: [
    "Retest in every deload week. Write the numbers down.",
    "Resting heart rate on waking, 3 day average. Trending down, ideally under 60.",
    "1 mile run, flat and all out. Under 7:30, then under 7:00.",
    "Push ups, strict, one set. 40 or more.",
    "Dead hang, overhand, max time. 60 seconds, then 90.",
    "Farmer carry, about half your body weight in each hand, max distance. 40 m without setting down.",
    "Waist at the navel, relaxed, morning. Down about half an inch to an inch per block."
  ],
  checkins: [
    "Weigh daily in the morning after the bathroom and use the 7 day average. Waist once a week. Photos front, side and back in the same light every 2 weeks.",
    "Aim to lose about 0.5 percent of body weight a week. Abs show around 10 to 12 percent body fat for most people. Reassess there before chasing lower.",
    "Steps: 8,000 to 10,000 a day, plus a 10 to 15 minute walk after your biggest meal.",
    "If the weekly average stalls for 2 weeks and lifts start dropping, take 7 days at maintenance."
  ],
  glucose: [
    "Lifting and sprints usually keep glucose steady or push it up. Steady cardio usually pulls it down, often within 45 minutes.",
    "Suggested start for sprints or lifting is about 90 to 126 mg/dL or higher. Below 90, eat 10 to 20 g of fast carbs and wait.",
    "Above 270 mg/dL, check ketones. At 1.5 mmol/L or more, skip training.",
    "Low risk lasts up to 24 hours after training, highest overnight after afternoon or evening sessions.",
    "On sprint and interval day, check before and after, and carry fast carbs."
  ],
  glucoseSource: { label: "International consensus on exercise in type 1 diabetes (Lancet Diabetes and Endocrinology)", url: "https://ddg.info/fileadmin/user_upload/Riddel_Exercise_Management_in_type_1_diabetes_Lancet_2017.pdf" },
  sources: [
    { label: "Sprint interval training, 12 week study (BMJ Open Sport and Exercise Medicine)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5117024" },
    { label: "Load versus repetition progression (PeerJ)", url: "https://peerj.com/articles/14142" },
    { label: "Peter Attia training blueprint, Diary of a CEO (summary)", url: "https://shortform.com/podcast/episode/the-diary-of-a-ceo-with-steven-bartlett-2025-10-10-episode-summary-most-replayed-moment-the-7-day-training-blueprint-to-live-longer-peter-attia" }
  ]
};
