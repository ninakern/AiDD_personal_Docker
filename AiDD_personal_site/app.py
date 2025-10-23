
from flask import Flask, render_template, request, redirect, url_for, flash
import os
from DAL import get_all_projects, add_project as dal_add_project

# Ensure we're in the right directory
app = Flask(__name__, 
           template_folder='templates',
           static_folder='static')
app.secret_key = 'your-secret-key-here'  # Change this to a secure random key in production

@app.route("/")
def index():
    return render_template("index.html", title="Home", active="home")

@app.route("/simple")
def simple():
    from flask import render_template_string
    template = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Simple Test</title>
        <style>
            body { background: #6b2c70; color: white; font-family: Arial; }
            h1 { color: #d4af37; }
        </style>
    </head>
    <body>
        <h1>Simple Template Test</h1>
        <p>If you see this with purple background and gold text, templates work!</p>
    </body>
    </html>
    """
    return render_template_string(template)

@app.route("/test")
def test():
    return "<h1>Test Route Works!</h1><p>Flask is running correctly.</p>"

@app.route("/about")
def about():
    return render_template("about.html", title="About", active="about")

@app.route("/resume")
def resume():
    return render_template("resume.html", title="Resume", active="resume")

@app.route("/projects")
def projects():
    all_projects = get_all_projects()
    return render_template("projects.html", title="Projects", active="projects", projects=all_projects)

@app.route("/contact", methods=["GET"])
def contact():
    return render_template("contact.html", title="Contact", active="contact")

@app.route("/submit_contact", methods=["POST"])
def submit_contact():
    # For the assignment, we accept and redirect without storing PII.
    # Client-side JS handles validation; server just redirects to thank-you.
    return redirect(url_for("thankyou"))

@app.route("/thankyou")
def thankyou():
    return render_template("thankyou.html", title="Thank You")

@app.route("/add_project", methods=["GET", "POST"])
def add_project():
    if request.method == "POST":
        title = request.form.get("title")
        description = request.form.get("description")
        image_filename = request.form.get("image_filename")
        
        if not all([title, description, image_filename]):
            flash('All fields are required', 'error')
            return render_template("add_project.html", title="Add Project", active="projects", 
                                form_data={'title': title, 'description': description, 'image_filename': image_filename})
        
        # Check if image exists in static/images folder
        image_path = os.path.join(app.static_folder, 'images', image_filename)
        if not os.path.exists(image_path):
            flash(f'Image file "{image_filename}" not found in static/images folder', 'error')
            return render_template("add_project.html", title="Add Project", active="projects", 
                                form_data={'title': title, 'description': description, 'image_filename': image_filename})
        
        dal_add_project(title, description, image_filename)
        flash('Project added successfully!', 'success')
        return redirect(url_for("projects"))
        
    return render_template("add_project.html", title="Add Project", active="projects", form_data={})

if __name__ == "__main__":
    app.run(debug=True)
