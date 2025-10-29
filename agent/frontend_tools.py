from agno.tools import tool

@tool(external_execution=True)
def set_theme_color(theme_color: str) -> str: # pylint: disable=unused-argument
  """
  Change the theme color of the chat.

  Args:
      theme_color: str: The theme color to change to (e.g., 'blue', 'red', '#ff0000').
  """

@tool(external_execution=True)
def add_proverb(proverb: str) -> str: # pylint: disable=unused-argument
  """
  Add a proverb to the chat.

  Args:
      proverb: str: The proverb to add to the chat.
  """

@tool(external_execution=True)
def increment_counter(amount: int) -> str: # pylint: disable=unused-argument
  """
  Increment a counter by the specified amount.

  Args:
      amount: int: The amount to increment the counter by.
  """

@tool(external_execution=True)
def clear_proverbs() -> str: # pylint: disable=unused-argument
  """
  Clear all proverbs from the list.
  """

@tool(external_execution=True)
def create_task(title: str, priority: str = "medium") -> str: # pylint: disable=unused-argument
  """
  Create a new task in the task list.

  Args:
      title: str: The title of the task.
      priority: str: The priority level (high, medium, low).
  """

@tool(external_execution=True)
def complete_task(taskId: int) -> str: # pylint: disable=unused-argument
  """
  Mark a task as completed.

  Args:
      taskId: int: The ID of the task to complete.
  """

@tool(external_execution=True)
def generate_markdown_content(topic: str) -> str: # pylint: disable=unused-argument
  """
  Generate markdown content about a specific topic.

  Args:
      topic: str: The topic to generate content about.
  """

@tool(external_execution=True)
def improve_text(field: str, improved_text: str) -> str: # pylint: disable=unused-argument
  """
  Improve or rewrite text content.

  Args:
      field: str: The field name to update (title, description, tagline, etc.).
      improved_text: str: The improved version of the text.
  """

@tool(external_execution=True)
def create_alert(type: str, message: str, title: str = None) -> str: # pylint: disable=unused-argument
  """
  Create a visual alert component.

  Args:
      type: str: The type of alert (success, warning, error, info).
      message: str: The alert message.
      title: str: Optional title for the alert.
  """

@tool(external_execution=True)
def show_progress(label: str, percentage: int, color: str = None) -> str: # pylint: disable=unused-argument
  """
  Display a progress bar component.

  Args:
      label: str: Label for the progress bar.
      percentage: int: Progress percentage (0-100).
      color: str: Optional color for the progress bar.
  """

@tool(external_execution=True)
def create_button(text: str, style: str = None, action: str = None) -> str: # pylint: disable=unused-argument
  """
  Create an interactive button component.

  Args:
      text: str: The text to display on the button.
      style: str: Button style (primary, success, danger, warning).
      action: str: Optional action description for the button.
  """

@tool(external_execution=True)
def create_form(title: str, fields: str = None) -> str: # pylint: disable=unused-argument
  """
  Create an interactive form component.

  Args:
      title: str: The title of the form.
      fields: str: Optional description of fields needed.
  """

@tool(external_execution=True)
def create_card(title: str, description: str, imageUrl: str = None, actions: str = None) -> str: # pylint: disable=unused-argument
  """
  Create an interactive card component with actions.

  Args:
      title: str: The title of the card.
      description: str: The description text for the card.
      imageUrl: str: Optional image URL for the card.
      actions: str: Optional description of available actions.
  """