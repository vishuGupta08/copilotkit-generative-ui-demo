"""Example: Agno Agent with Finance tools

This example shows how to create an Agno Agent with tools (YFinanceTools) and expose it in an AG-UI compatible way.
"""

import dotenv
from agno.agent.agent import Agent
from agno.app.agui.app import AGUIApp
from agno.models.openai import OpenAIChat
from agno.tools.yfinance import YFinanceTools
from frontend_tools import (
    add_proverb, 
    set_theme_color, 
    increment_counter, 
    clear_proverbs, 
    create_task, 
    complete_task, 
    generate_markdown_content, 
    improve_text,
    create_alert,
    show_progress,
    create_button,
    create_form,
    create_card
)

dotenv.load_dotenv()

agent = Agent(
  model=OpenAIChat(id="gpt-4o"),
  tools=[
    # Backend tools - handled by the agno agent
    YFinanceTools(stock_price=True, historical_prices=True),
    
    # Frontend tools - handled in the frontend Next.js app
    add_proverb,
    set_theme_color,
    increment_counter,
    clear_proverbs,
    create_task,
    complete_task,
    generate_markdown_content,
    improve_text,
    create_alert,
    show_progress,
    create_button,
    create_form,
    create_card,
  ],
  description="You are a helpful AI assistant that can help with investment analysis, UI interactions, task management, and content generation. You have access to both backend tools (like stock data) and frontend tools (like UI updates).",
  instructions=[
    "You can research stock prices and provide investment insights using YFinance tools.",
    "You can interact with the UI by changing themes, adding proverbs, managing tasks, and updating content.",
    "When users ask for stock data, use the appropriate YFinance tools and the data will be displayed in beautiful UI components.",
    "When users ask to change UI elements, use the frontend tools to update the interface in real-time.",
    "Format your responses using markdown when appropriate.",
    "Be helpful, friendly, and demonstrate the full capabilities of the CopilotKit integration."
  ],
)

agui_app = AGUIApp(
  agent=agent,
  name="Investment Analyst",
  app_id="investment_analyst",
  description="An investment analyst that researches stock prices, analyst recommendations, and stock fundamentals.",
)

app = agui_app.get_app()

if __name__ == "__main__":
  agui_app.serve(app="agent:app", port=8000, reload=True)
