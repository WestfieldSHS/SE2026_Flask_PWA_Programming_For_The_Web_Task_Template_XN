from flask import Flask, render_template, request, send_from_directory #send_from_directory 
import database_manager as dbHandler
import sqlite3

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('home.html')
#Flask - 1 connect user to a specific web URL eg/ explore
@app.route('/explore', methods=['GET', 'POST']) #URL show /explore, triggers index()
@app.route('/index.html', methods=['GET', 'POST'])
def index():
    category = request.args.get("category", "all") #Defaults to "all" if no category was chosen
    conservation_status = request.args.get("conservation_status", "All")
    search_query = request.args.get("q", "").strip() #Grabs whatever was typed into ?q=... and removes accidental spaces at the start or end

#User clicks a category or filter button, Flask catches the URL at @app.route('/explore')
#trigger def index(), pulls the user's choices out of URL using request.args.get

    data = dbHandler.getSpecies(category, conservation_status, search_query) #passes filter into db.Handler to SQLite then send matching result content=data, then filter back to index.html to diplay cards and filter buttons
    #Query is passed to SQLite
    return render_template(
        'index.html',
        content=data,
        active_category=category,
        active_status=conservation_status,
        search_query=search_query
    )

@app.route('/add.html', methods=['POST', 'GET'])
def add():
    """Handle the contact form page."""
    if request.method == 'POST': #Browser submit the form and post in sql
        email = request.form['email']
        name = request.form['name']

        try:
            dbHandler.insertContact(email, name)
            return render_template('add.html', is_done=True)

        except sqlite3.IntegrityError: #email is UNIQUE constraint, catches the error instead of duplicate and reload add.html
            error_message = "This email address is already subscribed. Please use a different email."
            return render_template('add.html', error=error_message, email=email, name=name)

    else: #GET request, create a blank form when user visit add
        return render_template('add.html') #render_template finds HTML file in /templates, fills in all its placeholders and sends the finished HTML page to user's browser

@app.route('/about.html')
def about():
    return render_template('/about.html')

@app.route('/serviceworker.js')
def serviceworker():
    return send_from_directory('static/js', 'serviceworker.js')

if __name__ == '__main__': #Run Flask server
    app.run(debug=True, host='0.0.0.0', port=5000)