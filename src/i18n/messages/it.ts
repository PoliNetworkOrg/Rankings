// One file per namespace: a page, or a part of the site every page shares. Keep the keys of it/ and en/ identical.

import about from "./it/about.json" with { type: "json" }
import archive from "./it/archive.json" with { type: "json" }
import common from "./it/common.json" with { type: "json" }
import footer from "./it/footer.json" with { type: "json" }
import header from "./it/header.json" with { type: "json" }
import home from "./it/home.json" with { type: "json" }
import language from "./it/language.json" with { type: "json" }
import phase from "./it/phase.json" with { type: "json" }
import privacy from "./it/privacy.json" with { type: "json" }
import ranking from "./it/ranking.json" with { type: "json" }
import school from "./it/school.json" with { type: "json" }
import schools from "./it/schools.json" with { type: "json" }
import source from "./it/source.json" with { type: "json" }
import studentSearch from "./it/studentSearch.json" with { type: "json" }
import year from "./it/year.json" with { type: "json" }

const messages = {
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
