import about from "./en/about.json" with { type: "json" }
import archive from "./en/archive.json" with { type: "json" }
import common from "./en/common.json" with { type: "json" }
import footer from "./en/footer.json" with { type: "json" }
import header from "./en/header.json" with { type: "json" }
import home from "./en/home.json" with { type: "json" }
import language from "./en/language.json" with { type: "json" }
import phase from "./en/phase.json" with { type: "json" }
import privacy from "./en/privacy.json" with { type: "json" }
import ranking from "./en/ranking.json" with { type: "json" }
import school from "./en/school.json" with { type: "json" }
import schools from "./en/schools.json" with { type: "json" }
import source from "./en/source.json" with { type: "json" }
import studentSearch from "./en/studentSearch.json" with { type: "json" }
import year from "./en/year.json" with { type: "json" }
import type { Messages } from "./types"

const messages: Messages = {
  common,
  header,
  footer,
  language,
  home,
  archive,
  studentSearch,
  schools,
  phase,
  school,
  year,
  ranking,
  about,
  privacy,
  source,
}

export default messages
