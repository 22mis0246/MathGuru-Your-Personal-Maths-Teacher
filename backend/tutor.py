strategies = {
    1: "Use a real-world analogy and ask a guiding question",
    2: "Use a simpler analogy and provide a targeted hint",
    3: "Identify the exact mistake and explain why it is wrong",
    4: "Show the corrected step and explain how to continue",
    5: "Guide the student through the remaining solution",
    6: "Provide the complete solution with clear reasoning"
}

def get_strategy(stage):
    return strategies[stage]


def update_stage(session, status):
    if status == "correct":
        session["stage"] = 1

    elif status in ["incorrect", "confused"]:
        session["stage"] = min(session["stage"] + 1, 6)