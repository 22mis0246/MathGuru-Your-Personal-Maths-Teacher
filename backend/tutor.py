strategies = {
    1: "Ask a guiding question",
    2: "Give a small targeted hint",
    3: "Explain using a simpler numerical example",
    4: "Use a real-world analogy or visual explanation",
    5: "Explain the prerequisite concept in simple terms",
    6: "Guide the student through the correction step by step"
}


def get_strategy(stage):
    return strategies[stage]


def update_stage(session, status):
    if status == "correct":
        session["stage"] = 1

    elif status in ["incorrect", "confused"]:
        session["stage"] = min(session["stage"] + 1, 6)