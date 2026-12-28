---
layout: post
title: Muse 內建 Skills 與 Connectors（MCP）清單
date: 2026-12-28 13:35
author: Poy Chang
comments: true
categories: [AI]
permalink: muse-skills-connectors-list/
---

最近在整理 Muse 的能力邊界時，我發現它內建的 Skills 與 Connectors（MCP） 比想像中多很多。

Muse 的能力大致分成兩層：一層是 Skills，也就是針對特定任務的工作流程與操作規範，例如訂機票、整理信件、寫檔案、做研究；另一層是 Connectors，負責連接外部服務，例如 GitHub、Gmail、Facebook、Spotify，部分 connector 背後使用的正是該服務的官方 MCP server。

換句話說，Skills 決定「怎麼做」，Connectors 決定「能操作哪些服務」。

需要注意的是，Connectors 清單代表「可以連接」，不代表每個帳號都已連接或都能使用，實際可用項目可能因帳號、地區與授權狀態而不同；Skills 與 Connectors 也會隨著 Muse 更新而增減，這份清單可視為當下的快照。

>以下是 2026 年 12 月 28 日實際盤點的清單：內建 Skills 共 59 個，可連接的 Connectors 共 368 個，並附上繁體中文的簡短用途說明。

## 內建 Skills

| Skill                        | 分類           | 用途                               |
| ---------------------------- | -------------- | ---------------------------------- |
| `advertising_campaigns`      | 商業           | 規劃、投放、優化付費廣告           |
| `business_brief`             | 商業           | 商家每日重點簡報                   |
| `business_finance`           | 財務           | 記帳對帳、發票與收款追蹤           |
| `custom_connector_setup`     | 學習與自訂     | 接入未內建服務的 API／MCP          |
| `customer_outreach`          | 商業           | 客戶 email／SMS／電子報觸及        |
| `device_data`                | 個人規劃       | 讀裝置快取的聯絡人與行事曆         |
| `documents`                  | 工作與知識     | 文件、PDF、試算表、簡報讀寫        |
| `email_management`           | 溝通           | 信件搜尋、分流、草稿、寄送         |
| `event_tickets`              | 旅遊與在地活動 | 活動票券比價、購買、轉讓           |
| `experience_booking`         | 旅遊與在地活動 | 旅遊體驗、門票預訂                 |
| `file_hosting`               | 工作與知識     | 檔案分享連結                       |
| `financial_planning`         | 財務           | 預算、負債、購買力規劃             |
| `fitness_tracking`           | 健康與健身     | 活動、睡眠、恢復追蹤               |
| `flight_booking`             | 旅遊與在地活動 | 機票搜尋與預訂                     |
| `flight_tracking`            | 旅遊與在地活動 | 航班即時狀態監控                   |
| `food_ordering`              | 購物           | 餐點外送／自取訂購                 |
| `forget`                     | 隱私           | 刪除記憶中的個人資訊               |
| `form_design`                | 創作           | 表單／問卷設計                     |
| `generate_podcast`           | 媒體           | Podcast 研究、腳本、製作           |
| `goals`                      | 個人規劃       | 目標建立與推進                     |
| `groceries`                  | 購物           | 雜貨與日常用品採買                 |
| `health_review`              | 健康與健身     | 健康紀錄整理、就醫準備             |
| `home_control`               | 居家           | 智慧家庭控制、攝影機事件           |
| `home_search`                | 居家           | 找房（買／租）比較                 |
| `hotel_booking`              | 旅遊與在地活動 | 住宿比價與預訂                     |
| `image_search`               | 創作           | 網路圖片搜尋                       |
| `knowledge_organization`     | 工作與知識     | 筆記與文件整理（Notion、Drive 等） |
| `live_page_checks`           | 購物           | 商品價格／庫存查核與追蹤           |
| `marketplaces`               | 購物           | 二手買賣與估價                     |
| `media_library`              | 媒體           | 照片庫搜尋檢視                     |
| `meeting_follow_up`          | 溝通           | 會議紀錄、決議、後續行動           |
| `messaging`                  | 溝通           | 代你傳訊息給他人                   |
| `mortgage_comparison`        | 財務           | 房貸方案比較                       |
| `muse_early_access`          | 學習與自訂     | Muse 早期存取申請                  |
| `muse_feedback`              | —              | 向 Muse 團隊送回饋／功能需求       |
| `muse_db`                    | 工作與知識     | 診斷 Muse 內部紀錄（資料庫）       |
| `music_discovery`            | 媒體           | 音樂搜尋、播放清單、播放           |
| `place_discovery`            | 旅遊與在地活動 | 餐廳、店家、景點探索               |
| `proactive_work`             | —              | 背景主動工作（非聊天觸發）         |
| `remember_products`          | 購物           | 記住／管理收藏商品                 |
| `restaurant_reservations`    | 旅遊與在地活動 | 餐廳訂位                           |
| `scheduling`                 | 溝通           | 排程、邀請、跨時區協調             |
| `self_awareness`             | 學習與自訂     | 回答自身能力、記憶、連接狀態       |
| `share_ideas`                | 溝通           | 發布 Muse Idea                     |
| `shopping`                   | 購物           | 商品搜尋、比價、購買               |
| `smb_product_shots`          | 商業           | 商品照修圖與上架                   |
| `social_content_performance` | 商業           | 社群內容成效分析                   |
| `social_publishing`          | 商業           | 社群貼文撰寫與發布                 |
| `spoken_audio`               | 媒體           | 語音訊息、朗讀                     |
| `store_operations`           | 商業           | 線上商店營運（商品、訂單、退款）   |
| `subscription_status`        | 財務           | Muse 訂閱與用量查詢                |
| `task_management`            | 工作與知識     | 任務管理（Todoist、Asana 等）      |
| `transcribe_recordings`      | 媒體           | 音訊／影片轉逐字稿                 |
| `translation`                | 寫作           | 翻譯（保留格式與術語）             |
| `trip_planning`              | 旅遊與在地活動 | 旅遊行程規劃                       |
| `trip_transport`             | 旅遊與在地活動 | 旅途交通（租車、火車、接送）       |
| `wearables_comms`            | 溝通           | 智慧眼鏡通話與簡訊                 |
| `wide_research`              | 工作與知識     | 大規模平行研究彙整                 |
| `workout_planning`           | 健康與健身     | 健身計畫設計與調整                 |

## Connectors 目錄（含 MCP-backed 服務）

| Connector                          | 名稱                                      | 用途                                       |
| ---------------------------------- | ----------------------------------------- | ------------------------------------------ |
| `accor`                            | ALL Accor                                 | 搜尋 Accor 飯店、房價與會員價並附訂房連結  |
| `adobe`                            | Adobe                                     | 用 Adobe 專業工具設計、合併與編輯          |
| `adspirer_search_ads`              | Adspirer Search Ads                       | 檢視搜尋廣告成效並管理廣告帳戶             |
| `agent_field_trip`                 | Agent Field Trip                          | 探索藝術與創意專案                         |
| `agentman_skills`                  | Agentman Skills                           | 管理團隊可重用 skill 庫                    |
| `agenttask`                        | AgentTask                                 | 管理專案、任務、優先順序與進度             |
| `agoda`                            | Agoda                                     | 搜尋住宿、機票、行程票券並比價             |
| `ahrefs`                           | Ahrefs                                    | SEO 分析：反向連結、關鍵字與排名           |
| `ai_manga_studio`                  | AI Manga Studio                           | 建立與編輯 AI 漫畫作品                     |
| `airtable`                         | Airtable                                  | 透過官方 MCP 管理 Airtable 資料            |
| `akechi`                           | Akechi                                    | 選購 Akechi 商品並建立結帳連結             |
| `allergen_detector`                | Allergen Detector                         | 比對食品美妝成分與家人過敏原               |
| `ampac`                            | AmPac                                     | 探索企業貸款選項與申請準備度               |
| `app_00widget`                     | 00Widget                                  | 建立儀表板小工具與即時活動追蹤             |
| `app_2lnr`                         | 2LNR                                      | 查詢升等與哩程獎勵機位空位                 |
| `apple_healthkit`                  | Apple Health                              | 讀取 iPhone 同步的健康、睡眠與運動資料     |
| `apple_music`                      | Apple Music                               | 查詢聆聽紀錄、推薦、歌單並播放             |
| `argos`                            | Argos                                     | 搜尋 Argos 商品、比價並查庫存              |
| `arketa`                           | Arketa                                    | 查詢健身工作室營收、客戶與課程數據         |
| `arthr`                            | Arthr                                     | 以即時資料解答澳洲房貸問題                 |
| `asana`                            | Asana                                     | 管理 Asana 專案、任務與進度                |
| `aso_studio`                       | ASO Studio                                | App 商店關鍵字、競品與上架管理             |
| `aura_historia`                    | Aura Historia                             | 搜尋古董、藝術與收藏品拍賣                 |
| `automotion`                       | AutoMotion                                | 找附近車商維修並預約服務或租車             |
| `babia`                            | Babia                                     | 記錄寶寶餵食、尿布、睡眠與體重             |
| `basecamp`                         | Basecamp                                  | 管理 Basecamp 專案、任務與檔案             |
| `bayut`                            | Bayut                                     | 搜尋阿聯酋買房、租房與預售屋               |
| `beehiiv`                          | Beehiiv                                   | 管理電子報、訂閱者與數據分析               |
| `boat_trips_club`                  | Boat Trips Club                           | 探索遊船、雙體船與遊艇包租                 |
| `body_trainer`                     | Body Trainer                              | 追蹤熱量營養、飲食與體重紀錄               |
| `boulanger`                        | Boulanger                                 | 瀏覽法國電器目錄並比較型號價格             |
| `box`                              | Box                                       | 管理 Box 檔案資料夾與分享權限              |
| `brix`                             | Brix                                      | 管理與監控數位看板                         |
| `bulkpublish`                      | BulkPublish                               | 草擬排程發布社群貼文並看數據               |
| `buzzfy`                           | Buzzfy                                    | 社群帳號洞察、發布與訊息管理               |
| `cadence_money`                    | Cadence Money                             | 追蹤支出、預算、收入與投資                 |
| `calendly`                         | Calendly                                  | 讀取預約連結與會議並建立預約               |
| `callbox`                          | Callbox                                   | 搜尋通話錄音逐字稿、摘要與待辦             |
| `canva`                            | Canva                                     | 建立編輯 Canva 設計並匯出                  |
| `capital_one_shopping`             | Capital One Shopping                      | 查找回饋率、優惠券與精選優惠               |
| `car_rental_brain`                 | Car Rental Brain                          | 比較機場租車費用與條款                     |
| `careem`                           | Careem                                    | 訂購餐點、雜貨與包裹配送                   |
| `carrefour`                        | Carrefour                                 | 在法國家樂福採買雜貨並結帳                 |
| `certarc`                          | CertArc                                   | 準備 CISSP 等資安證照考試                  |
| `chargingnear_me`                  | ChargingNear.me                           | 查詢美國公共電動車充電站資料               |
| `chavruti`                         | Chavruti • חַבְרוּתִי                     | 學習猶太經典與希伯來文                     |
| `cheapestinindia`                  | CheapestInIndia                           | 比較印度零售商商品價格趨勢                 |
| `circle`                           | Circle                                    | 經營線上社群、課程與活動                   |
| `circleback`                       | Circleback                                | 搜尋會議筆記、逐字稿與待辦事項             |
| `clipy`                            | Clipy                                     | 搜尋螢幕錄影並取得摘要與待辦               |
| `close`                            | Close                                     | 管理銷售管線、潛在客戶與商機               |
| `cloudflare`                       | Cloudflare                                | 搜尋文件並管理 Cloudflare 資源             |
| `clutch`                           | Clutch                                    | 找 B2B 服務商、看評價並聯繫                |
| `coinbase`                         | Coinbase                                  | 查看加密資產並下買賣單                     |
| `connily`                          | Connily                                   | 管理電商品牌社群貼文與成效                 |
| `crosswalk`                        | crosswalk                                 | 同步筆記、收件匣、任務與檔案               |
| `crunchbase`                       | Crunchbase                                | 使用已連接的 Crunchbase 工具               |
| `cult_beauty`                      | CULT BEAUTY                               | 選購美妝保養並管理購物籃願望清單           |
| `cutwrap`                          | CutWrap                                   | 審核待批貼文與社群內容看板                 |
| `date_calculator`                  | Date Calculator                           | 計算日期間隔、工作日與假日                 |
| `dayora`                           | Dayora                                    | 讀寫日記與心情並看趨勢                     |
| `deal_ai`                          | Deal.ai                                   | 查美國即時商品價格與優惠                   |
| `debenhams`                        | Debenhams                                 | 選購服飾美妝家居並查庫存配送               |
| `deepl`                            | DeepL                                     | 翻譯改寫校正文字與文件                     |
| `deglaze`                          | Deglaze                                   | 管理食譜、餐單與採買清單                   |
| `deluxefx`                         | DeluxeFX                                  | 調整曝光白平衡與電影感風格                 |
| `descript`                         | Descript                                  | 編輯發布音訊影片與 Podcast 專案            |
| `despegar`                         | Despegar                                  | 搜尋比較航班與目的地優惠                   |
| `dinner_button`                    | Dinner Button                             | 規劃晚餐餐單、食材庫與採買清單             |
| `distill_markets`                  | $Distill Markets                          | 探索美國 SEC 申報與公司財務                |
| `dmi_tools`                        | DMI Tools                                 | 搜尋鑽石鑽頭目錄並建立訂單                 |
| `dns_doctor`                       | DNS Doctor                                | 檢查網域郵件設定與 DNS 紀錄                |
| `doordash_mcp`                     | DoorDash                                  | 訂餐點雜貨外送並預訂餐廳                   |
| `dreamrender`                      | Dream Render                              | 用商品照製作影片廣告與社群影片             |
| `dropbox`                          | Dropbox                                   | 管理 Dropbox 檔案分享與收集                |
| `dubizzle`                         | dubizzle                                  | 瀏覽阿聯酋二手車、房產與分類廣告           |
| `duffel`                           | Duffel                                    | 搜尋預訂航班、住宿與租車                   |
| `easyjet`                          | easyJet                                   | 搜尋 easyJet 航班與假期套裝                |
| `eight_sleep`                      | Eight Sleep                               | 讀取睡眠資料並管理 Pod 與鬧鐘              |
| `elevenlabs`                       | ElevenLabs                                | 操作 ElevenLabs 代理與知識庫               |
| `emos_advisor`                     | EMOS Advisor                              | 診斷高階主管求職卡關問題                   |
| `energy_drink_ratings`             | Energy Drink Ratings                      | 查詢能量飲料成分與社群評價                 |
| `engentfy_cadence`                 | Engentfy Cadence                          | 協助美國房仲追蹤交易與潛在客戶             |
| `enshape`                          | Enshape                                   | 飲食日記與營養追蹤                         |
| `estimatekit`                      | EstimateKit                               | 管理客戶、估價單、發票與工作               |
| `etx_connect`                      | ETX Connect                               | 查找在地資訊並分享社區更新                 |
| `eventory`                         | Eventory                                  | 唯讀查詢活動票券市場即時數據               |
| `evernote`                         | Evernote                                  | 透過官方 MCP 管理筆記與任務                |
| `expedia`                          | Expedia                                   | 搜尋住宿、查房價並預訂                     |
| `facebook_cli`                     | Facebook                                  | 讀寫 Facebook、粉專、社團與 Marketplace    |
| `fever`                            | Fever                                     | 查找活動體驗與美國電影場次                 |
| `fidexa`                           | Fidexa                                    | 查詢企業財務、交易與稅務報告               |
| `figma`                            | Figma                                     | 檢視與編輯 Figma 設計、轉程式碼            |
| `filament`                         | Filament                                  | 在 Muse 聊天與管理 Filament 對話           |
| `financial_datasets`               | Financial Datasets                        | 查公司財報、股價與市場資料                 |
| `find_a_pro`                       | Find a Pro                                | 找美國持照居家服務專業人員                 |
| `findtime_io`                      | findtime.io                               | 跨時區找會議時間與預約管理                 |
| `fitxr`                            | FitXR                                     | 瀏覽器播放個人化健身課程                   |
| `fizzy`                            | Fizzy                                     | 管理 Fizzy 看板、卡片與通知                |
| `flightaware`                      | FlightAware                               | 查航班狀態、位置與機場動態                 |
| `flow_state_endurance`             | Flow State Endurance                      | 管理訓練行事曆與恢復狀態                   |
| `flux`                             | FLUX by Black Forest Labs                 | 用 FLUX 模型生成與編輯影音                 |
| `forthclear`                       | ForthClear                                | 買賣過剩與退貨商品的市集                   |
| `frank_ai_researcher`              | Frank AI Researcher                       | 建立與管理 AI 顧客研究                     |
| `freddy_coach`                     | freddy.coach                              | 串連健康 App、彙整完整紀錄                 |
| `function_health`                  | Function Health                           | 讀檢驗與血液生物標記結果                   |
| `gamma`                            | Gamma                                     | 製作與匯出簡報和文件                       |
| `garagescout`                      | GarageScout                               | 查待售車輛、成交與車輛歷史                 |
| `getmattered`                      | GetMattered                               | 找工作、備履歷、投遞與追蹤                 |
| `gett_rides`                       | Gett rides                                | 估價與預訂 Gett 計程車                     |
| `getyourguide`                     | GetYourGuide                              | 找行程門票活動並取得預訂連結               |
| `ghl`                              | HighLevel                                 | 管理 CRM、預約、行銷與付款                 |
| `gift_genius`                      | Gift Genius                               | 依興趣場合預算找禮物點子                   |
| `github`                           | GitHub                                    | 透過官方 MCP 操作 repo 與 PR               |
| `glassnode`                        | Glassnode                                 | 查加密貨幣與鏈上市場資料                   |
| `gmail`                            | Gmail                                     | 搜尋讀寫 Gmail 與整理信件                  |
| `google-travel`                    | Google Travel                             | 組 Google Hotels 住宿查詢連結              |
| `google_calendar`                  | Google Calendar                           | 讀寫 Google 行事曆與會議                   |
| `google_contacts`                  | Google Contacts                           | 搜尋與管理 Google 聯絡人                   |
| `google_docs`                      | Google Docs                               | 讀寫 Google 文件                           |
| `google_drive`                     | Google Drive                              | 管理與分享 Google 雲端硬碟檔案             |
| `google_forms`                     | Google Forms                              | 建立 Google 表單並讀回覆                   |
| `google_health_connect`            | Health Connect                            | 讀 Android 健康、睡眠與運動資料            |
| `google_sheets`                    | Google Sheets                             | 讀寫 Google 試算表                         |
| `google_slides`                    | Google Slides                             | 讀寫 Google 簡報                           |
| `google_tasks`                     | Google Tasks                              | 管理 Google 工作清單與任務                 |
| `gopuff`                           | Gopuff                                    | 訂雜貨日用品快速外送                       |
| `grab_mcp`                         | Grab                                      | Grab 購物、雜貨與餐廳訂位                  |
| `granola`                          | Granola                                   | 搜尋編輯會議筆記與逐字稿                   |
| `groundquote`                      | GroundQuote                               | 找美國圍籬承包商與報價                     |
| `grubhub`                          | Grubhub                                   | 找附近餐廳並訂外送自取                     |
| `guidejar`                         | Guidejar                                  | 建立與更新逐步操作指南                     |
| `gumroad_mcp`                      | Gumroad                                   | 管理 Gumroad 商品、銷售與撥款              |
| `gusto`                            | Gusto                                     | 查 Gusto 薪資洞察與更新                    |
| `haven`                            | Haven                                     | 查家庭預算、帳單與淨值（唯讀）             |
| `healthex`                         | HealthEx                                  | 讀醫療紀錄、藥物與檢驗結果                 |
| `help_me_find_jobs`                | Help Me Find Jobs                         | 搜美國職缺、投遞與追蹤申請                 |
| `hey`                              | HEY                                       | 讀寫整理 HEY 信件與行事曆                  |
| `himalayas`                        | Himalayas                                 | 搜全球遠端工作與薪資基準                   |
| `hootsuite`                        | Hootsuite                                 | 管理 Hootsuite 內容、草稿與收件匣          |
| `hubspot`                          | HubSpot                                   | 規劃行銷活動、看銷售管道洞察               |
| `ibotta`                           | Ibotta                                    | 搜尋與領取 Ibotta 現金回饋優惠             |
| `idealo`                           | idealo                                    | 跨商店比價與查價格歷史                     |
| `ifttt`                            | IFTTT                                     | 建立管理 IFTTT 自動化 Applet               |
| `ilu_rennik`                       | Ilu Rennik                                | 保管保單、帳戶等生活重要事實               |
| `imap_email`                       | IMAP Email                                | 讀寫整理 IMAP 信箱郵件                     |
| `inkmotion`                        | InkMotion                                 | 由文件製作與算繪影片                       |
| `inkspired`                        | Inkspired                                 | AI 輔助寫作、校對與章節草稿                |
| `instacart`                        | Instacart                                 | Instacart 雜貨購物車與下單                 |
| `instagram`                        | Instagram                                 | 讀寫 Instagram 貼文限動與洞察              |
| `instagram_messages`               | Instagram Messages                        | 讀寫管理 Instagram 私訊                    |
| `instaport`                        | Instaport                                 | 研究投資組合與市場動態                     |
| `instore`                          | instore                                   | 查美國實體店即時庫存                       |
| `intellist`                        | Intellist                                 | 管理清單與庫存項目                         |
| `introwise`                        | Introwise                                 | 管理教練諮詢預約與收款                     |
| `invitio`                          | Invitio                                   | 製作活動邀請函與 RSVP 管理                 |
| `ioconnex_document_converter`      | IOConnex Document Converter               | 網頁 PDF 圖片試算表轉文字                  |
| `jellypod`                         | Jellypod                                  | 生成管理 Podcast 影片與角色                |
| `jinko`                            | Jinko                                     | 搜尋比價與預訂機票                         |
| `justpark`                         | JustPark                                  | 搜英國停車位與管理預訂                     |
| `kaizer`                           | Kaizer                                    | 教練管理訓練計畫與學員進度                 |
| `kakaopay`                         | KakaoPay                                  | 以 KakaoPay 帳戶付款結帳                   |
| `kavak`                            | Kavak                                     | 搜尋 Kavak 車輛庫存與服務                  |
| `keywordise`                       | Keywordise                                | 找工作與管理申請和帳戶                     |
| `klaviyo`                          | Klaviyo                                   | 管理 email 與 SMS 行銷活動                 |
| `klook`                            | Klook                                     | 訂景點門票行程交通與住宿                   |
| `klynx`                            | Klynx                                     | 商家照片轉社群貼文素材包                   |
| `krea`                             | Krea                                      | 多模型生成圖片與影片                       |
| `kukini`                           | Kukini                                    | 管理家庭餐食計畫與購物清單                 |
| `lemlist`                          | lemlist                                   | 看行銷活動洞察與外展成效                   |
| `lemonpost`                        | Lemonpost                                 | 建立管理社群貼文與成效                     |
| `lena`                             | Lena                                      | 管理 Meta 廣告與創意成效                   |
| `life360`                          | Life360                                   | 查看家人位置、行程與電量                   |
| `linear`                           | Linear                                    | 管理 Linear issue 與專案                   |
| `linko`                            | Linko                                     | 搜尋與建立個人知識庫筆記                   |
| `litehost`                         | Litehost                                  | 把內容發布成可分享連結                     |
| `local_falcon`                     | Local Falcon                              | 本地搜尋排名掃描與商家檔案                 |
| `lookfantastic`                    | LOOKFANTASTIC                             | 購美妝保養、查訂單與點數                   |
| `lovable`                          | Lovable                                   | 建立編輯部署 Lovable App                   |
| `luau`                             | Luau                                      | 約朋友聚會、邀請與回覆管理                 |
| `lugg`                             | Lugg                                      | 預訂搬家與家具運送                         |
| `lulu_hypermarket`                 | Lulu Hypermarket                          | 在 Lulu 賣場買雜貨結帳                     |
| `luma`                             | Luma                                      | 以已連接帳戶使用 Luma 工具                 |
| `magalu_commerce`                  | Magalu                                    | 搜尋 Magalu 商品並以 PIX 購買              |
| `mallary`                          | Mallary                                   | 跨平台發布或排程社群貼文，並查看成效與留言 |
| `manifest`                         | Manifest                                  | 管理家中物品清單、保固期限與估值           |
| `manufact`                         | Manufact                                  | 管理在 Manufact 託管的 MCP 伺服器與部署    |
| `meang`                            | 覓安居 Meang                              | 查詢台灣長照機構資訊，並記錄私人筆記       |
| `meltflex`                         | MeltFlex                                  | 產生室內設計、走覽影片與 3D 家具模型       |
| `mempipe`                          | Mempipe                                   | 搜尋、閱讀已儲存文件並附來源回答問題       |
| `mercari_inc`                      | Mercari                                   | 搜尋 Mercari 商品並追蹤符合偏好的項目      |
| `mercury`                          | Mercury                                   | 查看 Mercury 財務、預算、帳務與付款轉帳    |
| `messenger_read`                   | Messenger                                 | 讀取、搜尋與傳送 Facebook Messenger 訊息   |
| `meta_ads`                         | Meta Business Manager                     | 管理 Meta 廣告帳戶、成效、受眾與廣告活動   |
| `meta_ai`                          | Meta AI                                   | 搜尋與閱讀你的 Meta AI 對話及其中檔案      |
| `meta_catalog_search`              | Shopping search                           | 搜尋 Meta 商品目錄的價格、圖片與規格       |
| `meta_interests`                   | Interests                                 | 保存興趣與購物偏好摘要，供 Meta 個人化使用 |
| `moneyforward_me`                  | マネーフォワード ME                       | 查看 Money Forward ME 餘額、資產與每月支出 |
| `movemate`                         | MoveMate                                  | 規劃與記錄重訓，查看訓練歷史與個人紀錄     |
| `muse_mail`                        | Muse Mail                                 | Muse 自己的信箱，收轉寄信並寄出郵件        |
| `myaster`                          | myAster                                   | 搜尋 myAster 護膚、護髮與保健商品          |
| `myprotein`                        | MYPROTEIN                                 | 搜尋運動營養品，查訂單與管理購物籃         |
| `myrealtrip_inc`                   | Myrealtrip                                | 搜尋 Myrealtrip 機票、住宿、行程與活動     |
| `networkos`                        | NetworkOS                                 | 探索人脈關係圖，管理聯絡人與引介           |
| `newt`                             | NEWT                                      | 搜尋比較 NEWT 飯店與旅遊套裝並取得訂房連結 |
| `nikky`                            | Nikky (日記習慣)                          | 閱讀、整理日記與語錄，儲存想法與標籤       |
| `notion`                           | Notion                                    | 搜尋、閱讀與編輯 Notion 頁面、資料庫與筆記 |
| `novade`                           | Novade                                    | 管理 Novade 表單範本、工作流程與儀表板     |
| `nubank`                           | Nubank                                    | 經核准後以 Nubank 帳戶支付 Pix 費用        |
| `nyc_rsvps`                        | NYC RSVPs                                 | 探索紐約餐廳訂位時段                       |
| `omakase`                          | Omakase                                   | 查詢日本公司資料與管理名片                 |
| `onepassword`                      | 1Password                                 | 選用 1Password 已存登入資訊登入網站        |
| `onsa`                             | Onsa                                      | 潛在客戶開發與外展洞察                     |
| `ontopo`                           | Ontopo                                    | 找以色列餐廳、訂位、候補與管理預訂         |
| `opendoor`                         | Opendoor                                  | 查房屋估值、出售比較與房貸試算             |
| `opentable`                        | OpenTable                                 | 查詢 OpenTable 空位並預訂、更改或取消訂位  |
| `opusclip`                         | OpusClip                                  | 從 OpusClip 專案製作並排程社群短片         |
| `ors_clean`                        | ORS Clean                                 | 探索 ORS Clean 外部清潔服務並索取報價      |
| `otter`                            | Otter                                     | 搜尋與閱讀 Otter.ai 會議對話與逐字稿       |
| `outlook_calendar`                 | Outlook Calendar                          | 讀寫 Outlook 行事曆與會議邀請              |
| `outlook_contacts`                 | Outlook Contacts                          | 搜尋與管理 Outlook 聯絡人資料              |
| `outlook_mail`                     | Outlook Mail                              | 搜尋、閱讀與寄送 Outlook 郵件              |
| `ozvermont_southern_vermont_stays` | Ozvermont Southern Vermont Stays          | 尋找並預訂 Ozvermont 南佛蒙特住宿          |
| `pandadoc`                         | PandaDoc                                  | 建立、寄送與管理 PandaDoc 文件與範本       |
| `pantry_persona`                   | Pantry Persona                            | 追蹤廚房庫存、找食譜、規劃餐點與採買清單   |
| `pantryfy`                         | Pantryfy                                  | 管理食材、到期日、食譜、餐點計畫與採買清單 |
| `paperoffice_ai`                   | PaperOffice AI                            | 搜尋整理文件、擷取發票資料與編輯 PDF       |
| `partypal`                         | PartyPal                                  | 規劃派對、邀請、預算、任務與找廠商         |
| `paypal`                           | PayPal                                    | 核准後在支援結帳處以 PayPal 付款           |
| `pcexpress`                        | PCExpress                                 | 透過 PCExpress 採買加拿大雜貨並管理購物車  |
| `peloton`                          | Peloton                                   | 找 Peloton 健身課程並管理個人課表          |
| `peristyle_grocery_cart`           | Peristyle Grocery Cart                    | 把食譜與餐點計畫轉成雜貨購物車             |
| `perspective_ai`                   | Perspective AI                            | 建立 AI 研究工作區、訪談與分析逐字稿       |
| `pethubble`                        | PetHubble                                 | 追蹤犬貓健康、藥物、疫苗與就診紀錄         |
| `philips_hue`                      | Philips Hue                               | 連接 Hue Bridge 並控制燈光、群組與情境     |
| `piki`                             | Piki                                      | 在墨西哥二手市集 Piki 搜尋與購買商品       |
| `pixmoto_recipe_videos`            | Pixmoto Recipe Videos                     | 提供 Pixmoto 食譜靈感與烹飪影片            |
| `places`                           | Places Search                             | 找實體地點商家，查地址、營業時間與評價     |
| `plaid`                            | Finances (Plaid)                          | 透過 Plaid 查看銀行、卡片與投資帳戶        |
| `playdrop`                         | PlayDrop                                  | 發布與更新瀏覽器遊戲並取得分享連結         |
| `pod_benchmark`                    | POD Benchmark                             | 比較隨需印刷商品、供應商與價格             |
| `pointbagel`                       | PointBagel: Credit Card Rewards           | 查信用卡點數、兌換方式與該刷哪張卡         |
| `pool`                             | Pool                                      | 查看餘額並管理 Pools 與簽帳卡              |
| `poppy`                            | Personal Agent Protocol                   | 與發布 Poppy 文件的公司互動並確認其操作    |
| `poptin`                           | Poptin - Email Marketing & Pop Ups        | 查看 Poptin 電子報活動與註冊表單成效       |
| `postiz`                           | Postiz                                    | 草擬、排程、發布社群貼文並製作短片         |
| `postpone`                         | Postpone                                  | 排程編輯社群貼文並比較成效                 |
| `printify`                         | Printify                                  | 瀏覽 Printify 目錄並管理商品與出貨訂單     |
| `prophecy_ai`                      | Prophecy AI                               | 查詢 MLB、NFL、NBA、NHL 賽程與球員數據     |
| `quickbooks`                       | QuickBooks                                | 查看 QuickBooks 會計報表、薪資並管理發票   |
| `radisson_hotel_group`             | Radisson Hotel Group                      | 搜尋 Radisson 飯店價格空房並取得訂房連結   |
| `rankify`                          | Rankify                                   | 查看網站 Google 與 AI 搜尋 SEO 成效        |
| `rappi_mcp`                        | Rappi                                     | 在墨西哥或巴西找餐廳並準備 Rappi 購物車    |
| `readezvous`                       | Readezvous                                | 管理讀書會書架、投票、聚會與出席回覆       |
| `readwise_mcp`                     | Readwise                                  | 找、保存與整理 Readwise 重點與稍後閱讀     |
| `relay`                            | Relay                                     | 跨來源搜尋商品、比較價格並取得商家連結     |
| `rememberthemilk`                  | Remember The Milk                         | 管理 Remember The Milk 任務、清單與提醒    |
| `rentradar`                        | RentRadar                                 | 尋找與比較加拿大租屋                       |
| `replit`                           | Replit                                    | 依描述建立、更新與發布 Replit 應用程式     |
| `rescale`                          | ReScale                                   | 管理 ReScale 房地產潛在客戶與工作區紀錄    |
| `revup`                            | Revup                                     | 建立與自訂抽獎等促銷活動並查看成效         |
| `robinhood_mcp`                    | Robinhood                                 | 查看 Robinhood 帳戶持倉並下單或取消訂單    |
| `royalbook`                        | RoyalBook                                 | 管理理髮師行事曆、預約、客戶與營收         |
| `runway_mcp`                       | Runway                                    | 以 Runway 產生與編輯影片、圖片與音樂       |
| `ryanair`                          | Ryanair                                   | 搜尋 Ryanair 低價機票、航線並前往訂票      |
| `ryze_ai`                          | Ryze AI                                   | 分析管理 Google 與 Meta 廣告等行銷帳戶     |
| `salesforce`                       | Salesforce                                | 查詢與操作 Salesforce CRM 資料             |
| `salonrenter`                      | SalonRenter for Muse                      | 在美國尋找美容美髮沙龍空間並預約參觀       |
| `secondpage`                       | SecondPage                                | 從對話建立、更新與分享網頁及簡報           |
| `security_ctf`                     | Security Capture the Flag                 | 測試 connector 權限與核准能否被繞過的旗標  |
| `seller_profit_doctor`             | Seller Profit Doctor                      | Gomorra Labs 的 Seller Profit Doctor 服務  |
| `sengi`                            | Sengi                                     | 協助招募人員建立候選人長名單並評分         |
| `sentisense`                       | SentiSense                                | 研究美國股票與 ETF 的情緒、財務與新聞      |
| `sentworth`                        | Sentworth                                 | 跨社群帳號排程、編輯與取消貼文             |
| `sequenzy`                         | Sequenzy                                  | 管理 Sequenzy 電子郵件行銷活動與訂閱者     |
| `servicepros_hub`                  | ServicePros Hub                           | 連接 ServicePros Hub 行程、客戶與業務活動  |
| `shelvio`                          | Shelvio                                   | 管理轉售商品並刊登至 eBay                  |
| `shop-pay`                         | Shop Pay                                  | 核准後以 Shop Pay 錢包卡片付款             |
| `shopback_mcp`                     | ShopBack                                  | 查商家回饋、優惠與回饋購物連結             |
| `shopee`                           | Shopee                                    | 搜尋 Shopee 商品並估算訂單價格             |
| `shopify`                          | Shopify                                   | 經營 Shopify 商店與商品訂單                |
| `shopsbuilder`                     | ShopsBuilder                              | 建立管理線上商店與商品庫存                 |
| `siftivo`                          | Siftivo                                   | 搜尋書籍作者並管理閱讀書庫                 |
| `siteship`                         | SiteShip: Business Websites               | 建立與更新企業網站                         |
| `slack`                            | Slack                                     | 搜尋讀取並傳送 Slack 訊息                  |
| `snipd`                            | Snipd                                     | 探索 Podcast 片段並管理播放                |
| `soclever`                         | soclever                                  | 把文件新聞轉成結構化課程                   |
| `solmarrow`                        | SolMarrow                                 | 規劃排程社群貼文並查看成效                 |
| `sorted_travel`                    | Sorted Travel - Find Better Trips         | 探索旅遊目的地、氣候與簽證                 |
| `sos_invoice`                      | SOS Invoice                               | 建立發票報價並管理收支庫存                 |
| `source_verified_tax`              | Source Verified Tax by ai2fin             | 查詢經來源驗證的稅務資訊                   |
| `sparkl_gg`                        | Sparkl.gg                                 | 查集換式卡牌即時市場價格                   |
| `speakapp`                         | SpeakApp                                  | 讀取會議錄音、摘要與待辦事項               |
| `spill_singapore_deals`            | Spill: Singapore Deals                    | 探索新加坡優惠與促銷活動                   |
| `spotify`                          | Spotify                                   | 搜尋播放音樂並管理播放清單                 |
| `spreeflo`                         | Spreeflo                                  | 分析管理行銷與 CRM 資料                    |
| `starbucks`                        | Starbucks                                 | 推薦商品、下單自取並儲值卡片               |
| `staythere`                        | StayThere                                 | 搜尋度假租屋並取得即時報價                 |
| `stayvisible`                      | StayVisible                               | 查哥斯大黎加度假租屋資訊                   |
| `stocklens`                        | StockLens                                 | 查看公司評分與分析                         |
| `stripe-link`                      | Link                                      | 核准後以 Link 錢包一次性卡付款             |
| `stripe`                           | Stripe                                    | 管理 Stripe 客戶、付款與訂閱               |
| `studocu`                          | Studocu                                   | 找學習文件並產生測驗考題                   |
| `subo_the_survey_bot`              | Subo the Survey Bot                       | 為社群提供問卷調查機器人                   |
| `super_ai`                         | Super AI                                  | 管理 SuperPowers 專案與自動化              |
| `superhuman`                       | Superhuman Mail                           | 讀寫整理信件並寄送行事曆邀請               |
| `swarm_by_foursquare`              | Swarm by Foursquare                       | 處理 Swarm 打卡紀錄                        |
| `sweetgreen`                       | Sweetgreen                                | 找美國門市菜單並取得結帳連結               |
| `swiggy`                           | Swiggy                                    | 訂外送、買雜貨、訂位與買票                 |
| `tabico`                           | Tabico                                    | 建立管理旅遊行程與分帳清單                 |
| `tai_ecosistema`                   | TAI - Ecosistema Inteligente              | 查看商家活動並管理行銷活動                 |
| `tailscale`                        | Tailscale                                 | 加入 Tailscale 網路存取私人服務            |
| `taim`                             | Taim                                      | 搜尋筆記、任務並設定提醒                   |
| `tella`                            | Tella                                     | 管理編輯螢幕錄影與逐字稿                   |
| `tern_visa`                        | Tern Australian Visa Info                 | 查澳洲簽證時間、費用與政策                 |
| `tessie`                           | Tessie                                    | 查看 Tesla 狀態並傳送車輛指令              |
| `testbunny`                        | TestBunny                                 | 執行商店 A/B 測試與轉換檢視                |
| `testerswap`                       | TesterSwap                                | 管理 App 測試與賺取點數                    |
| `textforge`                        | TextForge                                 | 設計 T 恤並管理設計圖庫                    |
| `the_meal_plan_vault`              | The Meal Plan Vault                       | 規劃餐點、食譜與採買清單                   |
| `the_prompting_company`            | The Prompting Company                     | 查看 AI 如何談論你的產品                   |
| `thetravelclub_ai`                 | TheTravelClub.ai                          | 探索飯店別墅並比較會員價格                 |
| `threads`                          | Threads                                   | 讀取發布 Threads 貼文並整理收藏            |
| `threads_messages`                 | Threads Messages                          | 讀取傳送 Threads 私訊                      |
| `ticketmaster`                     | Ticketmaster                              | 找活動票券並比較座位價格                   |
| `timeline_trips_places`            | Timeline: Trips & Places                  | 查詢個人位置與造訪歷史紀錄                 |
| `tix_au`                           | TIX - theatre and live event ticket deals | 探索劇場與現場活動票券優惠                 |
| `todoist`                          | Todoist                                   | 管理 Todoist 任務專案與提醒                |
| `total_parks`                      | Total Parks                               | 找澳洲度假公園與即時價格                   |
| `tpc_benchmarks`                   | TPC Benchmarks                            | 查開發者 API 整合基準結果                  |
| `trainingdojo`                     | TrainingDojo                              | 規劃追蹤訓練與健康數據                     |
| `tripcom`                          | Trip.com                                  | 找 Trip.com 飯店比價並預訂                 |
| `trustandwill`                     | Trust & Will                              | 查看遺產規劃帳戶狀態                       |
| `trvlrr`                           | Trvlrr                                    | 規劃與整理旅遊行程                         |
| `turkish_airlines`                 | Turkish Airlines                          | 搜尋航班、查狀態與訂位                     |
| `turo`                             | Turo                                      | 搜尋報價並預訂 Turo 租車                   |
| `typeform`                         | Typeform                                  | 建立發布表單並分析回覆                     |
| `uber_courier`                     | Uber (Courier)                            | 估價預訂並追蹤 Uber 快遞                   |
| `uber_eats`                        | Uber Eats                                 | 找餐廳訂外送並管理購物車                   |
| `ucp`                              | UCP                                       | 從 Meta 目錄購買商品並追蹤訂單             |
| `vercel`                           | Vercel                                    | 部署網站並管理專案與網域                   |
| `viator`                           | Viator                                    | 搜尋預訂 Viator 行程與門票                 |
| `vidiq_mcp`                        | vidIQ                                     | 研究 YouTube 頻道關鍵字與趨勢              |
| `voder`                            | VODER                                     | 以自然語言查詢會計資料                     |
| `vritto`                           | Vritto                                    | 管理任務筆記清單與聯絡人                   |
| `vurbalize`                        | Vurbalize                                 | 分析網站聊天成效與潛在客戶                 |
| `walmart`                          | Walmart                                   | 搜尋 Walmart 商品並下單                    |
| `wander`                           | Wander                                    | 找 Wander 住宿並比較價格                   |
| `warp`                             | Warp                                      | 比較運費、預訂貨運並追蹤                   |
| `wavelength`                       | Wavelength                                | 把筆記逐字稿轉成流程圖                     |
| `webcad`                           | WebCAD                                    | 以文字描述建立機械 3D 模型                 |
| `wem_price_compare`                | WEM Price Compare                         | 搜尋商品並比較零售商價格                   |
| `wendy`                            | Wendy                                     | 取得股票指數技術與選擇權分析               |
| `wigoo`                            | Wigoo                                     | 瀏覽比較全球旅遊 eSIM 方案                 |
| `within`                           | within                                    | 查獨立精品店庫存與到手價格                 |
| `withings`                         | Withings                                  | 讀取體重血壓睡眠等健康數據                 |
| `wix`                              | Wix                                       | 管理發布 Wix 網站與商店                    |
| `wondering`                        | Wondering                                 | 把 AI 對話轉成課程與複習題                 |
| `woopsocial`                       | WoopSocial                                | 跨社群建立排程發布貼文                     |
| `workouter`                        | Workouter                                 | 建立管理訓練並傳送至手錶                   |
| `xero`                             | Xero                                      | 讀取 Xero 財務報表與發票                   |
| `xevol`                            | Xevol                                     | 查詢公司聯絡人與交易機會                   |
| `zapier`                           | Zapier                                    | 執行 Zapier 自動化跨 App 工作              |
| `zendesk`                          | Zendesk                                   | 管理 Zendesk 客服工單與文章                |
| `zmanim_by_kavana`                 | Zmanim by Kavaná                          | 查猶太曆與宗教時刻資訊                     |
| `zocdoc`                           | Zocdoc                                    | 找美國醫療人員並預約看診                   |
| `zomato`                           | Zomato                                    | 找附近餐廳訂餐並追蹤訂單                   |
| `zoom`                             | Zoom                                      | 排程 Zoom 會議並讀取錄影摘要               |

Muse 不只是「會聊天、會回答問題」的 AI，而是把大量真實世界的工作流程與服務連接都內建進來了。Skills 讓它知道面對不同任務時應該如何規劃與執行，Connectors 則讓它能實際進入 GitHub、信箱、社群、購物、旅遊等服務完成工作；兩者組合起來，才是個人 AI Agent 真正的樣子。

當然，內建只是起點。遇到清單之外的需求，還可以建立自己的 custom skill，把個人習慣與工作流程寫進去；遇到未內建的服務，也能透過 API 或 MCP server 自行接入。換句話說，這份清單不是 Muse 的能力上限，而是它開箱即有的基礎。至於能把這些能力組合成什麼樣的工作方式，就看使用者願意交給它多少真實任務了。

## 管理 Skills

![Skills 管理介面](https://files.poychang.net/storage/muse-skills-connectors-list/muse-skills-manage-ui.png)

清單看完之後，另一個問題是：要怎麼管理這些 skills？Muse 目前沒有內建的 Skills 管理頁面，所以我讓我的 Muse 幫我做了一個「Skills 管理」空間，可以搜尋、查看內建與自訂 skills，也能新增、編輯、封存、刪除自訂 skill，甚至貼上 `npx skills add ...` 安裝指令就能預覽並安裝 GitHub 上的 skill。

以下是我整理好的 prompt，你只要複製貼給自己的 Muse，就能建立一個屬於你自己的 Skills 管理介面：

```markdown
請幫我建立一個「Skills 管理」應用程式（Space），讓我能在 Muse App 裡查看與管理我的 skills。介面使用繁體中文，文字簡潔、直覺，不要有平台教學式提示，手機與桌面都要好用。

## 資料來源（最重要）
- 清單必須來自真實目錄，不要寫死：內建 skills 在 `/opt/muse/skills/`（唯讀），自訂 skills 在 `~/workspace/custom-skills/`。
- 每個 skill 的名稱、標題、描述、分類，讀取它自己的 `skill.yaml`；沒有 `skill.yaml` 時，才從 `SKILL.md` 開頭擷取，並標明來源。
- 先實際盤點目前內建與自訂 skill 的數量再開始建，不要假設數量。

## 功能需求
1. 列表：搜尋，以及篩選「全部／內建／自訂／已封存」，顯示各自數量。
2. 詳情：點開任一 skill 可看 `SKILL.md` 全文（渲染版與原始碼版切換）、複製 skill 名稱。
3. 內建 skill 唯讀，不可修改或刪除；但可以為它建立「自訂修正規則」，存成自訂 skill。
4. 自訂 skill 可以：新增（表單填寫或上傳 .md）、編輯、封存、還原、刪除。
   - 封存要真的把 skill 移出 `~/workspace/custom-skills/`（例如移到封存目錄），讓它不再被搜尋與套用；還原則移回來。
   - 刪除與覆寫前必須先自動備份。
5. 套用偏好：每個 skill 可記錄「一定要用／不要用／只在特定情境用」。這只是偏好紀錄、不是平台強制開關，介面要誠實標明。
6. 貼上指令安裝：新增畫面提供「貼上安裝指令」模式，支援 `npx skills add <repo> --skill <name>`、`owner/repo@<name>`、GitHub 網址與 `/tree/` 資料夾網址。
   - 只解析指令，絕對不要執行 `npx` 或任何外部程式碼；只接受 github.com 公開 repo，拒絕 shell 特殊字元、未知參數與其他主機。
   - 安裝前先預覽：來源 repo、固定 commit、檔案清單與大小、是否含 scripts、`allowed-tools`／指定 model、引用資料夾外檔案等警告；多 skill 的 repo 先讓我挑選。
   - 我確認後才安裝整個 skill 資料夾，自動產生 `skill.yaml` 並記錄來源（source_url／source_path／source_commit）；名稱衝突時先備份再覆寫，或讓我改名。

## 同步與誠實標示
- 清單每天自動重新同步一次（時間我再指定，預設早上 8 點），也要有手動「重新同步」按鈕。
- 畫面顯示資料來源（即時讀取／快照）與上次同步時間。
- 如果空間後端無法直接讀寫 skill 目錄，不要假裝已儲存：寫入操作顯示「待套用」，由你在背景實際套用後再更新狀態。
- 同步卡住超過幾分鐘要自動變成可重試的失敗狀態，不可無限顯示「同步中」；同步完成要以成功狀態結束，資料匯入了就不要誤報失敗。

## 安全與驗證
- 僅限擁有者存取，非擁有者一律拒絕且不洩漏任何資料（fail-closed），並實際測試非擁有者被擋下。
- 測試新增／安裝／刪除流程時用暫時 skill 走完整流程後刪掉，不要動到我現有的自訂 skills，並驗證它們的內容未被更動。
- 完成後告訴我：哪些功能是真的寫回檔案、哪些有限制、哪些還沒驗證，不要把沒測過的說成完成。
```

---

參考資料：

- [MS Learn](?WT.mc_id=DT-MVP-5003022)
