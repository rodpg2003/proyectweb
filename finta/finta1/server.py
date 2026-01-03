from flask import *
app=Flask(__name__,static_folder="",static_url_path="")

@app.route("/")
def rout():
    return send_from_directory(app.static_folder,"index.html")

if "__main__" == __name__ :
    app.run(host="0.0.0.0",port=80,debug=True)