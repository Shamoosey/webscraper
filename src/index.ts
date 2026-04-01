require("dotenv").config();
import container from "./DependencyInjection";
import { Scraper } from "./Interfaces";
import { WebScraper } from "./WebScraper";

let scraper = container.get<Scraper.IWebScraper>(WebScraper);

scraper.Run();
