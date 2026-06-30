from flask import Blueprint, request, jsonify
from auth import token_required
from utils import get_biodata, save_biodata

biodata_bp = Blueprint("biodata", __name__)

ALLOWED_FIELDS = [
    "fullname", "dob", "gender", "phone", "address", "email",
    "education", "college", "skills", "experience", "resume", "photo",
]


def _extract_fields(data):
    return {k: (data.get(k) or "") for k in ALLOWED_FIELDS}


@biodata_bp.route("/biodata", methods=["POST"])
@token_required
def create_or_update_biodata(current_user):
    data = request.get_json(silent=True) or {}
    all_biodata = get_biodata()

    record = _extract_fields(data)
    record["userId"] = current_user["id"]

    existing_index = next(
        (i for i, b in enumerate(all_biodata) if b.get("userId") == current_user["id"]), None
    )

    if existing_index is not None:
        all_biodata[existing_index] = record
        message = "Biodata updated successfully"
    else:
        all_biodata.append(record)
        message = "Biodata saved successfully"

    save_biodata(all_biodata)
    return jsonify({"message": message, "biodata": record}), 200


@biodata_bp.route("/biodata", methods=["GET"])
@token_required
def view_biodata(current_user):
    all_biodata = get_biodata()
    record = next((b for b in all_biodata if b.get("userId") == current_user["id"]), None)
    if not record:
        return jsonify({"biodata": None}), 200
    return jsonify({"biodata": record}), 200


@biodata_bp.route("/biodata", methods=["PUT"])
@token_required
def update_biodata(current_user):
    # Same upsert behavior as POST, kept separate to match the REST spec
    return create_or_update_biodata(current_user)


@biodata_bp.route("/biodata", methods=["DELETE"])
@token_required
def delete_biodata(current_user):
    all_biodata = get_biodata()
    filtered = [b for b in all_biodata if b.get("userId") != current_user["id"]]

    if len(filtered) == len(all_biodata):
        return jsonify({"error": "No biodata found to delete"}), 404

    save_biodata(filtered)
    return jsonify({"message": "Biodata deleted successfully"}), 200
