from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})


def clean_state(structure, state):
    if not isinstance(state, dict):
        state = {}
    if structure == "stack":
        return {"items": list(state.get("items", []))}
    if structure == "queue":
        return {"items": list(state.get("items", []))}
    return {"items": list(state.get("items", []))}


def value_from(payload):
    value = payload.get("value", "")
    if value is None or str(value).strip() == "":
        raise ValueError("Enter a value before running this operation.")
    return str(value).strip()


@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "dsa-visualizer-api"})


@app.post("/api/operate")
def operate():
    payload = request.get_json(silent=True) or {}
    structure = payload.get("structure")
    operation = payload.get("operation")
    if structure not in {"stack", "queue", "linked-list"}:
        return jsonify({"error": "Choose a valid data structure."}), 400
    if not operation:
        return jsonify({"error": "Choose an operation."}), 400

    state = clean_state(structure, payload.get("state"))
    items = state["items"]
    result = None
    message = ""
    complexity = "O(1)"

    try:
        if structure == "stack":
            if operation == "push":
                items.append(value_from(payload))
                message = f"Pushed {items[-1]} onto the stack."
            elif operation == "pop":
                if not items:
                    raise ValueError("The stack is empty.")
                result = items.pop()
                message = f"Popped {result} from the stack."
            elif operation == "peek":
                if not items:
                    raise ValueError("The stack is empty.")
                result = items[-1]
                message = f"Top item is {result}."
            elif operation == "display":
                result = items[:]
                message = f"Stack contains {len(items)} item(s)."
            else:
                raise ValueError("Unknown stack operation.")

        elif structure == "queue":
            if operation == "enqueue":
                items.append(value_from(payload))
                message = f"Enqueued {items[-1]} at the rear."
            elif operation == "dequeue":
                if not items:
                    raise ValueError("The queue is empty.")
                result = items.pop(0)
                message = f"Dequeued {result} from the front."
                complexity = "O(n)"
            elif operation == "front":
                if not items:
                    raise ValueError("The queue is empty.")
                result = items[0]
                message = f"Front item is {result}."
            elif operation == "display":
                result = items[:]
                message = f"Queue contains {len(items)} item(s)."
            else:
                raise ValueError("Unknown queue operation.")

        else:
            if operation == "insert":
                items.append(value_from(payload))
                message = f"Inserted {items[-1]} at the tail."
                complexity = "O(n)"
            elif operation == "delete":
                target = value_from(payload)
                if target not in items:
                    raise ValueError(f"{target} was not found in the list.")
                items.remove(target)
                message = f"Deleted the first occurrence of {target}."
                complexity = "O(n)"
            elif operation == "search":
                target = value_from(payload)
                index = items.index(target) if target in items else -1
                result = {"found": index >= 0, "index": index}
                message = f"{target} found at position {index + 1}." if index >= 0 else f"{target} is not in the list."
                complexity = "O(n)"
            elif operation == "traverse":
                result = items[:]
                message = "Traversed the linked list from head to tail."
                complexity = "O(n)"
            else:
                raise ValueError("Unknown linked-list operation.")
    except ValueError as error:
        return jsonify({"error": str(error), "state": state}), 400

    return jsonify({
        "state": state,
        "result": result,
        "message": message,
        "complexity": complexity,
        "operation": operation,
        "structure": structure,
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
