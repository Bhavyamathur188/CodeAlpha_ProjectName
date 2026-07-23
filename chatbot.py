import json
import string

from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


with open("faq.json", "r") as file:
    faq_data = json.load(file)

questions = [item["question"] for item in faq_data]
answers = [item["answer"] for item in faq_data]

stop_words = set(stopwords.words("english"))


def preprocess(text):

    text = text.lower()

    text = text.translate(str.maketrans('', '', string.punctuation))

    tokens = word_tokenize(text)

    tokens = [w for w in tokens if w not in stop_words]

    return " ".join(tokens)


processed_questions = [preprocess(q) for q in questions]

vectorizer = TfidfVectorizer()

faq_vectors = vectorizer.fit_transform(processed_questions)


def chatbot_response(user_input):

    greetings = ["hi", "hello", "hey"]

    if user_input.lower() in greetings:
        return "Hello! How can I help you today?"

    processed = preprocess(user_input)

    user_vector = vectorizer.transform([processed])

    similarity = cosine_similarity(user_vector, faq_vectors)

    index = similarity.argmax()

    score = similarity[0][index]

    if score > 0.30:
        return answers[index]

    return "Sorry, I couldn't find an answer. Please ask another question."