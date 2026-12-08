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
    { name: "Lower glutes and hinge", short: "Glutes", focus: "Power swings, hip thrust, deadlift, lunges, adductors", warmup: true, exercises: [
      { name: "Kettlebell swing", kind: "check", sets: 4, note: "4 x 8, fast and explosive. Hips snap, arms just hang on. Stop when speed drops. Power first, while fresh." },
      { name: "Speed trap bar deadlift", kind: "check", sets: 5, note: "5 x 2 at about 50 percent of your working deadlift weight. Move it as fast as you can with clean form. Full rest between sets." },
      { name: "Hip thrust", kind: "log", sets: 4, reps: [8, 10], inc: 10, note: "Pause at the top. Glute size." },
      { name: "Trap bar deadlift", kind: "log", sets: 3, reps: [5, 6], inc: 10, note: "Stop 2 reps short of failure. Keep it moderate after sprint day." },
      { name: "Walking lunge", kind: "log", sets: 3, reps: [10, 12], inc: 5, note: "Each leg. Dumbbells at your sides." },
      { name: "Leg curl", kind: "log", sets: 3, reps: [10, 12], inc: 5, note: "Seated or lying." },
      { name: "Copenhagen plank", kind: "check", sets: 3, note: "20 seconds each side. Adductors, groin and hip joint health." },
      { name: "Sled push or farmer carry", kind: "check", sets: 4, note: "20 m each. Legs, grip and conditioning." }
    ]},
    { name: "Upper and conditioning", short: "Upper B", focus: "Fast pressing, overhead press, pulls, bag or bike rounds", warmup: true, exercises: [
      { name: "Dumbbell push press", kind: "check", sets: 4, note: "4 x 4 with a moderate load. Dip and drive with the legs, punch the weight up fast. Full rest." },
      { name: "Plyometric push up", kind: "check", sets: 3, note: "3 x 5. Push hard enough that your hands leave the floor. Stop the set if you slow down. Do them on a mat or incline at first." },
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

// Verified YouTube video ids (each checked live). Opens https://www.youtube.com/watch?v=<id>
window.PROGRAM.videos = {
  "Box jumps or jump squats":"LeiLzSU3OXE","Back squat or leg press":"my0tLDaWyDU","Romanian deadlift":"7j-2w4-P14I",
  "Bulgarian split squat":"SkNsa3eBwLA","Standing calf raise":"Km0QS46bTEA","Pallof press":"nFspBRHke4w",
  "45 degree back extension":"-MTjHC3NC2s","Medicine ball rotational throw":"o9BC7lgN1bo","Incline dumbbell press":"OC7Qs_SAO2E",
  "Heavy chest supported row":"ro2vfHfD0DQ","Landmine press":"qFXojXa-RCU","Face pull":"rep-qVOkqgk","Cable woodchop":"gcGNypjIQDo",
  "Landmine serratus punch":"qFXojXa-RCU","Hanging leg raise":"Pr1ieGZ5atk","Dead hang":"6LpU-wxLcWw",
  "Warm up, 15 minutes":"DJSqK8hmPZc","Sprints or intervals":"t62tRpLCBaA","Dead bug":"GbSC02oU3To","Suitcase carry":"3RKKnZhhelE",
  "Ab wheel":"rqiTPdK1c_I","Stomach vacuum":"cub3xhJXsAA","Hip thrust":"pF17m_CXfL0","Trap bar deadlift":"EsqwERaSTMI",
  "Walking lunge":"Pbmj6xPo-Hw","Leg curl":"t9sTSr-JYSs","Copenhagen plank":"aDsaGBnvDQo","Sled push or farmer carry":"QaTrePoCT4g",
  "Standing dumbbell overhead press":"Did01dFR3Lk","Single arm dumbbell row":"dFzUjzfih7k","Dips or close grip push up":"yN6Q1UI_xkE",
  "Prone Y raise":"w1AWGKubE5U","Cable lateral raise":"Sp8be0IFNvk","Incline dumbbell curl":"HhHHBj3qTJ4","Spider curl":"CITtSuda0Fg",
  "Finisher: heavy bag or assault bike":"kbgkeTTSau8","Kettlebell swing":"bDCeXbMJVNs","Speed trap bar deadlift":"OLIeoJAF23k","Dumbbell push press":"sElIkjcfyNY","Plyometric push up":"Y-uF4F3mQIs"
};
window.PROGRAM.extraVideos = { "Box jumps or jump squats":[["Jump squat form","h5TmdMMtIT4"]], "Sprints or intervals":[["Norwegian 4x4 explained","mHQRMrYSKQE"],["Assault bike intervals","o7H1EdgzNng"]],
  "Medicine ball rotational throw":[["Shadow boxing rounds","KidSVNv0WcY"]],
  "Sled push or farmer carry":[["Farmer carry form","NH7Xv-7NQNQ"]],
  "Finisher: heavy bag or assault bike":[["Assault bike intervals","o7H1EdgzNng"]] };
window.PROGRAM.mobilityLinks = [
  [["Toe yoga","qojzpnKVOcc"],["Tibialis raise","OPEuhclsTUQ"],["Knee to wall ankle rocks","ElrpduJn92Y"]],
  [["Hip CARs","2mY_PkJ4Hl4"],["90/90 switches","m51AZSXMvEA"],["World's greatest stretch","-CiWQ2IvY34"],["Couch stretch","Fg-lwNBzVV8"],["Cossack squat","nLNqEQ4B6XI"],["Pigeon stretch","1o7awuDGzag"],["Frog stretch","dUuZLrUOmhU"]],
  [["Open book rotation","YMswmjk7Qj4"]],
  [["Wall slides","tWDGEyMWv10"]],
  []
];
window.PROGRAM.social = [
  { label: "HYROX official, Instagram", url: "https://www.instagram.com/hyroxworld/" },
  { label: "Fergus Crawley, hybrid training, Instagram", url: "https://www.instagram.com/ferguscrawley/" },
  { label: "The Bodyweight Warrior, Instagram", url: "https://www.instagram.com/thebodyweightwarrior/" }
];
window.PROGRAM.moreVideos = [["40 min HYROX style HIIT","-4jcHllEC_Y"],["Build a hybrid athlete program","3Ke4QbFDH4A"],["Hybrid athlete fat loss training (Nick Bare)","94i-oiN28HQ"],["10 minute shadow boxing","KidSVNv0WcY"],["Box jump technique","LeiLzSU3OXE"]];

// Why each day matters. Facts, kept modest.
window.PROGRAM.dayWhy = [
  "Heavy squat and hinge patterns load the biggest muscles you have, which is where most of your muscle and calorie burn lives. Jumps go first while fresh because power is the quality that fades fastest with fatigue. Calves and back extensions protect ankles and spine.",
  "Rotational throws train fast force through the hips and trunk, the same chain a boxer punches with. Rows and pressing build the thick upper back and chest. Face pulls and serratus work keep shoulders healthy under heavier loads.",
  "Sprints and 4 x 4 intervals raise VO2max, a strong predictor of long term health, and in studies improve insulin sensitivity for days afterward. The mobility block works the ankles, feet and hips you flagged. Core work here is anti movement stability, not crunches.",
  "Kettlebell swings and speed deadlifts train fast hip power, the same thing that drives a punch and a sprint, at light loads so strength keeps rising without adding size. Glutes and hamstrings drive sprinting and jumping. Hip thrusts hit glutes hardest at the top of the lift, the trap bar deadlift is a lower back friendly heavy pull, and Copenhagen planks strengthen adductors, which are a common weak link in running and rotation.",
  "Push press and plyo push ups train fast pressing power. Overhead pressing and single arm rows build shoulders and mid back thickness. Incline and spider curls hit the long and short biceps heads. The finisher is 12 minutes of hard and easy rounds, a built in conditioning dose without a separate cardio day."
];
// What this week does for you. Facts, not hype.
window.PROGRAM.weekWhy = function(w){
  if(w<=2) return {t:"Ramp: teach the body the work", b:"Your muscle adapts in weeks but tendons and joints take months. Two sets and stopping 3 reps short lets you practise form, find starting weights and avoid the soreness spike that makes people quit. Sprints are on a bike or incline so the tendons see speed without the impact."};
  if(w%5===0) return {t:"Deload: where the growth gets locked in", b:"Fatigue builds faster than fitness over four hard weeks. About 40 percent fewer sets with the same weights keeps strength while joints and nervous system recover. Strength holds well on reduced volume for a week or two. Retest your benchmarks now so you can see real progress."};
  if(w%5===1) return {t:"Block restart: new weights, clean reps", b:"Start each lift where last block's top set ended, minus a rep. Double progression says: hit the top of the rep range on every set, then add weight. Small steady jumps beat big ones for tendon health and keep progress measurable week to week."};
  if(w%5===2) return {t:"Build: reps go up at the same weight", b:"Muscle growth follows total hard sets near failure and progressive tension. Beating last week's reps by one is progressive overload in its simplest form. Weights stay put until every set reaches the top of the range."};
  if(w%5===3) return {t:"Overload: weight goes up where earned", b:"Any lift where you hit the top reps on every set gets heavier now. The heavier load forces new adaptation. This is the main answer to slow progress: a rule that tells you when to add weight so you never guess."};
  return {t:"Peak: hardest week before deload", b:"Highest accumulated fatigue and the best chance to set rep records. Stop compound lifts 1 to 2 reps short of failure, not at it. Sleep and protein matter most this week. A deload follows, so push cleanly."};
};

// Four month projection and checkpoints, for tracking and filming.
window.PROGRAM.projection = [
  { when: "Weeks 1 to 2", t: "Ramp", b: "Mostly nervous system and technique. Expect better sleep, less bloat as food settles, and small strength jumps from learning the lifts. Scale weight may barely move. Take your day 0 photos and measurements." },
  { when: "Weeks 3 to 6", t: "First visible change", b: "Waist usually drops about half an inch to an inch per 4 week block if your 7 day weight average falls about 0.5 percent a week. Shoulders and upper back look fuller from rows and pressing. Lifts climb on the double progression rule." },
  { when: "Weeks 7 to 12", t: "The shape shows", b: "Upper abs and cuts on arms and shoulders become visible for many people around 12 to 14 percent body fat. Sprint times and the 1 mile run improve. Hips and ankles move better. This is your best filming window." },
  { when: "Weeks 13 to 16", t: "Lean and sharp", b: "If you kept the loss rate and protein up, expect about 8 to 10 percent of starting body weight lost mostly as fat while muscle holds. Reassess before chasing lower. Very low body fat makes insulin and gut management harder, so judge it by your numbers and how you feel." }
];
window.PROGRAM.projectionNote = "These are typical ranges, not promises. Your results depend on sleep, calories, protein and how many sessions you actually do. Missed days slow it down, they do not erase it. Four months is a realistic window for most of the visible change when you restart consistent training.";
window.PROGRAM.checkpoints = [
  { w: 1, film: "Day 0. Front, side, back photos in the same light. Waist at the navel, weight, a clip of your first sprint and a 1 mile time." },
  { w: 3, film: "Two weeks in. Same photos. Film one heavy set and one med ball throw." },
  { w: 5, film: "Deload week: retest benchmarks and film dead hang, push ups and the mile." },
  { w: 7, film: "Same photos. Film the mobility flow. Compare hips and ankle range to week 1." },
  { w: 9, film: "Same photos. Film a sprint set and a power set." },
  { w: 10, film: "Deload week: retest benchmarks. Side by side with week 1." },
  { w: 13, film: "Same photos. Film a heavy lift and compare with week 1 weights." },
  { w: 15, film: "Deload week: retest benchmarks. Film the full hybrid finisher." },
  { w: 16, film: "Final checkpoint. Side by side photos and a full transformation clip." }
];
