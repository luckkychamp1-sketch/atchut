from flask import Flask, render_template, request, redirect, url_for, flash, session
from datetime import date

app = Flask(__name__)
app.secret_key = "change-this-secret-key"  # change in production


@app.get("/")
def home():
    return render_template("home.html")


@app.get("/algorithms")
def algorithms():
    algos = [
        {"name": "NIFTY BUY", "desc": "Dummy strategy: trend + momentum confirmation.", "status": "READY"},
        {"name": "NIFTY SELL", "desc": "Dummy strategy: reversal + volatility filter.", "status": "READY"},
        {"name": "CRUDEOIL BUY", "desc": "Dummy strategy: breakout + volume proxy.", "status": "READY"},
        {"name": "CRUDEOIL SELL", "desc": "Dummy strategy: mean reversion + stop logic.", "status": "READY"},
    ]
    return render_template("algorithms.html", algos=algos)


@app.route("/credentials", methods=["GET", "POST"])
def credentials():
    if request.method == "POST":
        api_key = (request.form.get("api_key") or "").strip()
        access_token = (request.form.get("access_token") or "").strip()

        if not api_key or not access_token:
            flash("Please enter both API Key and Access Token.", "danger")
            return redirect(url_for("credentials"))

        # Dummy storage in session (temporary)
        session["zerodha_api_key"] = api_key
        session["zerodha_access_token"] = access_token

        flash("Credentials saved (dummy).", "success")
        return redirect(url_for("credentials"))

    saved_api_key = session.get("zerodha_api_key", "")
    saved_access_token = session.get("zerodha_access_token", "")
    return render_template(
        "credentials.html",
        saved_api_key=saved_api_key,
        saved_access_token=saved_access_token
    )


@app.get("/pnl")
def pnl():
    """
    Dummy PnL data for current month.
    Keys must be 'YYYY-MM-DD' to match calendar.js.
    """
    today = date.today()
    y = today.year
    m = today.month

    dummy_pnl = {
        f"{y}-{m:02d}-01": 2500,
        f"{y}-{m:02d}-02": -1200,
        f"{y}-{m:02d}-03": 800,
        f"{y}-{m:02d}-04": 0,
        f"{y}-{m:02d}-05": 1550,
        f"{y}-{m:02d}-10": -450,
        f"{y}-{m:02d}-12": 2100,
        f"{y}-{m:02d}-18": -900,
        f"{y}-{m:02d}-21": 3200,
    }

    # Even if dummy_pnl is empty, template has fallback now.
    return render_template("pnl_calendar.html", dummy_pnl=dummy_pnl)


@app.get("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    app.run(debug=True)
