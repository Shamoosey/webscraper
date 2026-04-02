## Simple webscraper built with typescript to get information from specific pages

NPM Commands
`npm run start` - Runs the app
`npm run build` - Builds the app

You'll need to update your `appSettings.json` file to point at the path to your configuration file.
An example of a empty config used to pull data from a site, for more examples see `/configs`

```
{
  "Configurations":[
    {
      "Name": "",
      "Url": "",
      "PreScrapeSteps": [],
      "DataScrapeConfiguration": {
        "ItemBaseSelector": "",
        "ItemBaseSubSelector": "",
        "ItemSubSelectors": [
          {
            "Name":"",
            "Selector": "",
            "InnerText": true,
            "IsKey": true
          },
        ]
      }
    }
  ]
}
```
