import { useState } from "react";
import "./AIFarmerAssistant.css";

function AIFarmerAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = (e) => {
    e.preventDefault();

    if (!question.trim()) {
      alert("Please enter your farming question.");
      return;
    }

    const q = question.toLowerCase();

    if (q.includes("water") || q.includes("irrigation")) {
      setAnswer(
        "💧 Irrigation depends on the crop, soil type, weather, and growth stage. Drip irrigation can help reduce water wastage and deliver water directly to the crop roots."
      );
    } else if (
      q.includes("crop") ||
      q.includes("plant")
    ) {
      setAnswer(
        "🌱 Choose crops based on your soil type, local climate, available water, season, and market demand. Crop rotation can also help maintain soil health."
      );
    } else if (
      q.includes("disease") ||
      q.includes("leaf") ||
      q.includes("pest")
    ) {
      setAnswer(
        "🐛 Check the affected leaves, stems, fruits, and surrounding plants carefully. Early identification of pests or diseases can help prevent them from spreading."
      );
    } else if (
      q.includes("soil") ||
      q.includes("fertilizer")
    ) {
      setAnswer(
        "🧪 Soil testing is the best way to understand nutrient requirements. Use fertilizers according to the soil test and crop requirements rather than applying excessive amounts."
      );
    } else {
      setAnswer(
        "🤖 Thanks for your question! For better farming decisions, consider your crop, soil type, season, irrigation availability, and local weather conditions."
      );
    }
  };

  return (
    <div className="ai-farmer-page">

      {/* Hero */}

      <section className="ai-hero">

        <div className="ai-hero-icon">
          🤖🌾
        </div>

        <h1>
          AI Farmer <span>Assistant</span>
        </h1>

        <p>
          Your smart farming companion for better
          agricultural decisions.
        </p>

      </section>


      {/* Assistant */}

      <section className="ai-assistant-section">

        <div className="ai-assistant-card">

          <div className="ai-card-header">
            <span>🤖</span>

            <div>
              <h2>Ask Your Farming Question</h2>

              <p>
                Ask about crops, irrigation, soil,
                pests or farming techniques.
              </p>
            </div>
          </div>


          <form onSubmit={handleAsk}>

            <textarea
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              placeholder="Example: Which crop is suitable for sandy soil?"
              rows="5"
            />

            <button type="submit">
              Ask AI Assistant 🤖
            </button>

          </form>


          {/* Answer */}

          {answer && (
            <div className="ai-answer">

              <h3>🤖 AI Assistant</h3>

              <p>{answer}</p>

            </div>
          )}

        </div>

      </section>


      {/* Quick Questions */}

      <section className="quick-questions">

        <h2>Quick Farming Questions</h2>

        <div className="question-container">

          <button
            onClick={() =>
              setQuestion(
                "Which crop is suitable for sandy soil?"
              )
            }
          >
            🌱 Crop Recommendation
          </button>

          <button
            onClick={() =>
              setQuestion(
                "How can I save water using irrigation?"
              )
            }
          >
            💧 Irrigation
          </button>

          <button
            onClick={() =>
              setQuestion(
                "How can I identify crop diseases?"
              )
            }
          >
            🐛 Crop Disease
          </button>

          <button
            onClick={() =>
              setQuestion(
                "How can I improve soil health?"
              )
            }
          >
            🧪 Soil Health
          </button>

        </div>

      </section>

    </div>
  );
}

export default AIFarmerAssistant;