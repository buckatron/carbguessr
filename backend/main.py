import random
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="CarbGuessr API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class BreakdownItem(BaseModel):
    ingredient: str
    carbs_g: int


class FoodItem(BaseModel):
    id: int
    name: str
    image_url: str
    carbs_g: int
    breakdown: list[BreakdownItem]
    portion_description: str


FOODS: list[FoodItem] = [
    FoodItem(
        id=1,
        name="White rice, 1 cup cooked",
        image_url="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
        carbs_g=45,
        breakdown=[BreakdownItem(ingredient="white rice", carbs_g=45)],
        portion_description="1 cup (~186 g) cooked, shown next to a standard fork",
    ),
    FoodItem(
        id=2,
        name="Banana, medium",
        image_url="https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&q=80",
        carbs_g=27,
        breakdown=[BreakdownItem(ingredient="banana", carbs_g=27)],
        portion_description="One medium banana (~118 g), peel on for scale in photo",
    ),
    FoodItem(
        id=3,
        name="Spaghetti with tomato sauce, 1 cup",
        image_url="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a5?w=800&q=80",
        carbs_g=49,
        breakdown=[
            BreakdownItem(ingredient="pasta", carbs_g=38),
            BreakdownItem(ingredient="tomato sauce", carbs_g=11),
        ],
        portion_description="1 cup sauced spaghetti, lightly packed",
    ),
    FoodItem(
        id=4,
        name="Slice of white bread with butter",
        image_url="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
        carbs_g=15,
        breakdown=[
            BreakdownItem(ingredient="bread", carbs_g=14),
            BreakdownItem(ingredient="butter", carbs_g=0),
        ],
        portion_description="One standard sandwich slice with a thin spread of butter",
    ),
    FoodItem(
        id=5,
        name="Apple, medium",
        image_url="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&q=80",
        carbs_g=25,
        breakdown=[BreakdownItem(ingredient="apple", carbs_g=25)],
        portion_description="One medium apple (~182 g), whole or quartered for the shot",
    ),
    FoodItem(
        id=6,
        name="Bowl of oatmeal, 1 cup cooked",
        image_url="https://images.unsplash.com/photo-1517673400267-79249448aea5?w=800&q=80",
        carbs_g=27,
        breakdown=[
            BreakdownItem(ingredient="oats", carbs_g=25),
            BreakdownItem(ingredient="milk", carbs_g=2),
        ],
        portion_description="1 cup cooked oatmeal made with milk, in a cereal bowl",
    ),
    FoodItem(
        id=7,
        name="Orange juice, 8 oz glass",
        image_url="https://images.unsplash.com/photo-1600271886742-f049d78abb32?w=800&q=80",
        carbs_g=26,
        breakdown=[BreakdownItem(ingredient="OJ", carbs_g=26)],
        portion_description="8 fl oz (1 cup / ~240 ml) in a standard juice glass",
    ),
    FoodItem(
        id=8,
        name="Corn tortilla, 2 small (street taco size)",
        image_url="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
        carbs_g=22,
        breakdown=[BreakdownItem(ingredient="tortillas", carbs_g=22)],
        portion_description="Two 6-inch corn tortillas, plain (no fillings)",
    ),
    FoodItem(
        id=9,
        name="Baked potato, medium with skin",
        image_url="https://images.unsplash.com/photo-1518977956818-cbb14b3989cd?w=800&q=80",
        carbs_g=37,
        breakdown=[BreakdownItem(ingredient="potato", carbs_g=37)],
        portion_description="One medium russet with skin, no toppings",
    ),
    FoodItem(
        id=10,
        name="Greek yogurt with honey, 3/4 cup",
        image_url="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
        carbs_g=20,
        breakdown=[
            BreakdownItem(ingredient="yogurt", carbs_g=9),
            BreakdownItem(ingredient="honey", carbs_g=11),
        ],
        portion_description="3/4 cup Greek yogurt with 1 tbsp honey drizzled on top",
    ),
]

FOODS_BY_ID: dict[int, FoodItem] = {f.id: f for f in FOODS}


# session_id -> state
sessions: dict[str, dict[str, Any]] = {}


def get_session(session_id: str) -> dict[str, Any]:
    if session_id not in sessions:
        sessions[session_id] = {
            "round_food": {},  # round_number (int) -> food_id
            "results": [],  # list of round result dicts
        }
    return sessions[session_id]


class RoundFoodPublic(BaseModel):
    id: int
    name: str
    image_url: str
    portion_description: str


class GuessRequest(BaseModel):
    session_id: str
    round_number: int = Field(ge=1, le=5)
    food_id: int
    guess_g: int = Field(ge=0, le=300)


class GuessResponse(BaseModel):
    correct_g: int
    error_g: int
    breakdown: list[BreakdownItem]
    portion_description: str


class SummaryRoundResult(BaseModel):
    round_number: int
    food_name: str
    guess_g: int
    actual_g: int
    error_g: int


class SummaryResponse(BaseModel):
    rounds: list[SummaryRoundResult]
    average_error_g: float


@app.get("/round")
def get_round(session_id: str, round_number: int) -> RoundFoodPublic:
    if round_number < 1 or round_number > 5:
        raise HTTPException(status_code=400, detail="round_number must be 1–5")

    state = get_session(session_id)
    round_food: dict[int, int] = state["round_food"]

    if round_number in round_food:
        food = FOODS_BY_ID[round_food[round_number]]
    else:
        used_ids = set(round_food.values())
        available = [f for f in FOODS if f.id not in used_ids]
        if not available:
            raise HTTPException(status_code=400, detail="no foods left for session")
        chosen = random.choice(available)
        round_food[round_number] = chosen.id
        food = chosen

    return RoundFoodPublic(
        id=food.id,
        name=food.name,
        image_url=food.image_url,
        portion_description=food.portion_description,
    )


@app.post("/guess", response_model=GuessResponse)
def post_guess(body: GuessRequest) -> GuessResponse:
    if body.round_number < 1 or body.round_number > 5:
        raise HTTPException(status_code=400, detail="round_number must be 1–5")

    state = get_session(body.session_id)
    round_food: dict[int, int] = state["round_food"]

    if body.round_number not in round_food:
        raise HTTPException(
            status_code=400, detail="call GET /round for this round first"
        )

    expected_id = round_food[body.round_number]
    if body.food_id != expected_id:
        raise HTTPException(status_code=400, detail="food_id does not match this round")

    food = FOODS_BY_ID[body.food_id]
    correct = food.carbs_g
    error_g = abs(body.guess_g - correct)

    # Idempotent: replace existing result for same round if client retries
    results: list[dict[str, Any]] = state["results"]
    results[:] = [r for r in results if r["round_number"] != body.round_number]
    results.append(
        {
            "round_number": body.round_number,
            "food_name": food.name,
            "guess_g": body.guess_g,
            "actual_g": correct,
            "error_g": error_g,
        }
    )

    return GuessResponse(
        correct_g=correct,
        error_g=error_g,
        breakdown=list(food.breakdown),
        portion_description=food.portion_description,
    )


@app.get("/summary", response_model=SummaryResponse)
def get_summary(session_id: str) -> SummaryResponse:
    state = get_session(session_id)
    results: list[dict[str, Any]] = state["results"]

    by_round = {r["round_number"]: r for r in results}
    if set(by_round.keys()) != {1, 2, 3, 4, 5}:
        raise HTTPException(
            status_code=400,
            detail="complete all 5 rounds before requesting summary",
        )

    ordered = [by_round[n] for n in range(1, 6)]
    avg = sum(r["error_g"] for r in ordered) / 5.0

    return SummaryResponse(
        rounds=[
            SummaryRoundResult(
                round_number=r["round_number"],
                food_name=r["food_name"],
                guess_g=r["guess_g"],
                actual_g=r["actual_g"],
                error_g=r["error_g"],
            )
            for r in ordered
        ],
        average_error_g=round(avg, 2),
    )
