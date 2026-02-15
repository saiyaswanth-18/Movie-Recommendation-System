from flask import Flask, render_template, request, jsonify
from joblib import load

app = Flask(__name__)

movies, movie_index, cosine_sim = load("movie_reccomendation_model.joblib")

def recommend_movies(movie_name, top_n=12):
    if movie_name not in movie_index:
        return []

    idx_movie = movie_index[movie_name]
    similarity = cosine_sim[idx_movie]

    similarity_index = list(enumerate(similarity))
    similarity_scores = sorted(
        similarity_index, key=lambda x: x[1], reverse=True
    )[1:top_n+1]

    recommendations = []
    for i in similarity_scores:
        recommendations.append({
            "title": movies.iloc[i[0]]["title"],
            "movie_poster": movies.iloc[i[0]]["movie_poster"]
        })

    return recommendations

@app.route("/")
def home():
    return render_template("movie_recommender.html")


@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()
    movie_name = data.get("movie")

    result = recommend_movies(movie_name)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)