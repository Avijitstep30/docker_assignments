from flask import Flask, request

app = Flask(__name__)

@app.route('/submit', methods=['POST'])
def submit():

 data = request.json

 print("Item Name:",data["itemName"])
 print("Item Description:",data["itemDescription"])

 return {"message":"Data received"}

app.run(host="0.0.0.0",port=5000)