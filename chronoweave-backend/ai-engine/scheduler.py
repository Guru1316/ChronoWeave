import random

# 🧠 SCORING FUNCTION
def score_schedule(schedule):
    score = 0

    for day, slots in schedule.items():
        subjects_in_day = []

        for slot, data in slots.items():
            subject = data["subject"]

            if subject != "Free":
                score += 2  # reward filled slot
                subjects_in_day.append(subject)
            else:
                score -= 1  # penalty free slot

        # penalty for repeating same subject too much
        for sub in set(subjects_in_day):
            count = subjects_in_day.count(sub)
            if count > 2:
                score -= count

    return score


# 🧠 SINGLE SCHEDULE GENERATOR (YOUR LEVEL 4 LOGIC)
def create_single_schedule(data):
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    slots = ["slot1", "slot2", "slot3", "slot4"]

    subjects = data.get("subjects", [])
    faculties = data.get("faculties", [])
    rooms = data.get("rooms", [])

    # SUBJECT → FACULTY MAP
    subject_faculty_map = {}
    faculty_limits = {}

    for fac in faculties:
        faculty_limits[fac["name"]] = fac.get("maxClassesPerDay", 4)
        for sub in fac.get("subjects", []):
            subject_faculty_map[sub] = fac["name"]

    classrooms = [r for r in rooms if r["type"] == "classroom"]
    labs = [r for r in rooms if r["type"] == "lab"]

    # TRACKERS
    faculty_schedule = {day: {slot: set() for slot in slots} for day in days}
    room_schedule = {day: {slot: set() for slot in slots} for day in days}
    faculty_daily_count = {day: {} for day in days}

    # EXPAND SUBJECTS
    subject_pool = []
    for sub in subjects:
        for _ in range(sub.get("classesPerWeek", 1)):
            subject_pool.append(sub)

    random.shuffle(subject_pool)

    schedule = {day: {slot: None for slot in slots} for day in days}

    # MAIN LOGIC
    for sub in subject_pool:
        name = sub["name"]
        faculty = subject_faculty_map.get(name, "TBD")
        is_lab = sub.get("isLab", False)

        placed = False

        for _ in range(50):
            day = random.choice(days)

            count = faculty_daily_count[day].get(faculty, 0)
            if count >= faculty_limits.get(faculty, 4):
                continue

            # LAB LOGIC
            if is_lab:
                for i in range(len(slots) - 1):
                    s1, s2 = slots[i], slots[i + 1]

                    if schedule[day][s1] or schedule[day][s2]:
                        continue

                    if faculty in faculty_schedule[day][s1] or faculty in faculty_schedule[day][s2]:
                        continue

                    room = random.choice(labs) if labs else {"name": "Lab"}

                    if room["name"] in room_schedule[day][s1] or room["name"] in room_schedule[day][s2]:
                        continue

                    for s in [s1, s2]:
                        schedule[day][s] = {
                            "subject": name,
                            "faculty": faculty,
                            "room": room["name"]
                        }
                        faculty_schedule[day][s].add(faculty)
                        room_schedule[day][s].add(room["name"])

                    faculty_daily_count[day][faculty] = count + 2
                    placed = True
                    break

                if placed:
                    break

            # NORMAL SUBJECT
            else:
                slot = random.choice(slots)

                if schedule[day][slot]:
                    continue

                if faculty in faculty_schedule[day][slot]:
                    continue

                room = random.choice(classrooms) if classrooms else {"name": "Room"}

                if room["name"] in room_schedule[day][slot]:
                    continue

                schedule[day][slot] = {
                    "subject": name,
                    "faculty": faculty,
                    "room": room["name"]
                }

                faculty_schedule[day][slot].add(faculty)
                room_schedule[day][slot].add(room["name"])

                faculty_daily_count[day][faculty] = count + 1
                placed = True
                break

        if not placed:
            continue

    # FILL REMAINING
    for day in days:
        for slot in slots:
            if schedule[day][slot] is None:
                schedule[day][slot] = {
                    "subject": "Free",
                    "faculty": None,
                    "room": None
                }

    return schedule


# 🧠 FINAL GENERATOR (MULTI + BEST SELECTION)
def generate_schedule(data):
    best_schedule = None
    best_score = float("-inf")
    all_schedules = []

    for _ in range(5):  # generate 5 options
        schedule = create_single_schedule(data)
        score = score_schedule(schedule)

        all_schedules.append({
            "schedule": schedule,
            "score": score
        })

        if score > best_score:
            best_score = score
            best_schedule = schedule

    return {
        "best": best_schedule,
        "score": best_score,
        "alternatives": all_schedules
    }