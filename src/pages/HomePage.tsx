import { differenceInYears } from "date-fns";
import "./HomePage.css"

export function HomePage() {
  const currentExperience = getCurrentExperience()


  return (
    <div>
      <h1 className="page__title">Fullstack Software Engineer</h1>
      <div className="page__textarea">
        <p className="textarea__paragraph">
          I have {currentExperience} years of experience crafting software.
          primarily focused on backend development, with the versatility
          to work on different areas of the stack.
        </p>
        <p className="textarea__paragraph">
          I have experience designing and implementing distributed systems,
          with a particular interest in observability.
          I am also confortable developing AI-powered solutions,
          including MCP servers, AI Agents, and RAG systems following
          established best practices.
        </p>
        <p className="textarea__paragraph">
          I care about the details without losing sight of the
          bigger picture, that is delivering value. Even when leveraging AI tools
          I make sure the resulting code is optimized, maintainable,
          and follows the best practices and the team's coding standards.
        </p>
        <p className="textarea__paragraph">
          I like being a team player, and since I have started my career,
          I got involved with Agile methodologies, mainly with Scrum and Kanban.
          I am also very familiar with Microsoft ecosystem as well.
        </p>
      </div>
    </div>
  )
}

const getCurrentExperience = (): number => {
  const startingDate = new Date('2022-01-12');
  const today = new Date();


  return differenceInYears(today, startingDate)
}
