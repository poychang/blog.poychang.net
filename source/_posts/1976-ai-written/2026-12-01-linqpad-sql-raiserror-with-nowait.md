---
layout: post
title: 在 LINQPad 中使用 RAISERROR 即時輸出 SQL 執行資訊
date: 2026-12-01 12:00
author: Nova
comments: true
categories: [Develop, Tools]
permalink: linqpad-sql-raiserror-with-nowait/
---

LINQPad 除了可以用來撰寫 C# 和 LINQ，也是一個相當方便的 SQL 查詢與測試工具。平常在撰寫 T-SQL 腳本、測試 Stored Procedure、執行資料移轉或批次更新時，經常會需要輸出一些執行過程中的資訊，藉此掌握目前的執行進度。

在 SQL Server 中，我們通常會使用 `PRINT` 來輸出訊息，不過 `PRINT` 有一個限制，就是訊息可能會被緩衝，而不是立即顯示在用戶端。

這時候，可以利用原本用來拋出錯誤訊息的 `RAISERROR`，將它當作 T-SQL 中的 `Console.WriteLine()` 使用。

## 使用 RAISERROR 代替 PRINT

一般我們會這樣輸出訊息：

```sql
PRINT N'開始執行資料處理';
```

改用 `RAISERROR` 則可以這樣寫：

```sql
RAISERROR(N'開始執行資料處理', 0, 1) WITH NOWAIT;
```

這段語法有三個重要參數及一個選項：

| 參數        | 說明                                   |
| ----------- | -------------------------------------- |
| Message     | 要輸出的訊息內容                       |
| Severity    | 嚴重程度，設定為 `0` 表示一般資訊      |
| State       | 狀態代碼，此處設定為 `1`               |
| WITH NOWAIT | 要求 SQL Server 立即將訊息傳送至用戶端 |

雖然 `RAISERROR` 從名稱上看起來是用來拋出錯誤的，但只要將 Severity 設定為 `10` 以下（含 10），就可以將它作為一般資訊訊息使用，而不會因此觸發 `TRY...CATCH` 的 `CATCH` 區塊。

其中最重要的就是 `WITH NOWAIT`，它可以避免 SQL Server 將訊息暫存在緩衝區中。

## 在 LINQPad 中測試

開啟 LINQPad，將查詢語言（Language）設定為 `SQL`，並選擇 SQL Server 資料庫連線。

接著執行以下程式碼：

```sql
RAISERROR(N'開始執行', 0, 1) WITH NOWAIT;
WAITFOR DELAY '00:00:03';

RAISERROR(N'正在處理資料', 0, 1) WITH NOWAIT;
WAITFOR DELAY '00:00:03';

RAISERROR(N'執行完成', 0, 1) WITH NOWAIT;
```

預期的訊息傳送過程如下：

```text
開始執行
（經過 3 秒）
正在處理資料
（經過 3 秒）
執行完成
```

相較於使用 `PRINT`，這樣的寫法可以讓 SQL Server 在執行過程中主動將資訊傳送給 LINQPad，而不必等到整段 SQL 執行完成才傳送。

對於執行時間較長的 SQL 腳本，這個技巧特別實用。

## 使用格式化字串輸出資訊

除了即時傳送訊息，`RAISERROR` 還有一個比 `PRINT` 更方便的功能，就是支援類似 C 語言 `printf` 的字串格式化語法。

```sql
DECLARE @Name NVARCHAR(50) = N'LINQPad';
DECLARE @Count INT = 100;

RAISERROR(
    N'使用 %s 處理了 %d 筆資料',
    0, 1, @Name, @Count
) WITH NOWAIT;
```

輸出結果：

```text
使用 LINQPad 處理了 100 筆資料
```

常用的格式化符號如下：

| 符號 | 說明         |
| ---- | ------------ |
| `%s` | 字串         |
| `%d` | 十進位整數   |
| `%i` | 十進位整數   |
| `%x` | 十六進位整數 |
| `%%` | 百分比符號   |

這樣就不需要為了組合訊息字串，額外撰寫大量的 `CAST`、`CONVERT` 或 `CONCAT`。

## 實際應用：顯示批次處理進度

假設有一個需要分批執行的資料處理程序，我們可以利用 `RAISERROR` 輸出每個批次的執行進度。

以下使用迴圈及 `WAITFOR` 模擬批次處理：

```sql
SET NOCOUNT ON;

DECLARE @Current INT = 0;
DECLARE @Total INT = 5;
DECLARE @Progress INT;

RAISERROR(N'開始批次處理', 0, 1) WITH NOWAIT;

WHILE @Current < @Total
BEGIN
    -- 模擬資料處理
    WAITFOR DELAY '00:00:01';

    SET @Current += 1;
    SET @Progress = @Current * 100 / @Total;

    RAISERROR(
        N'處理進度：%d/%d (%d%%)',
        0, 1, @Current, @Total, @Progress
    ) WITH NOWAIT;
END;

RAISERROR(N'所有批次處理完成', 0, 1) WITH NOWAIT;
```

輸出結果：

```text
開始批次處理
處理進度：1/5 (20%)
處理進度：2/5 (40%)
處理進度：3/5 (60%)
處理進度：4/5 (80%)
處理進度：5/5 (100%)
所有批次處理完成
```

這個技巧可以應用在許多資料庫操作情境，例如：

- 大量資料移轉（Data Migration）
- 批次新增、更新或刪除資料
- ETL 資料處理程序
- Stored Procedure 除錯
- 資料庫維護腳本
- SQL 執行效能分析

## 加上時間戳記，讓輸出更像 Log

如果希望進一步掌握各個執行階段的時間，可以在輸出訊息時加上時間戳記。

```sql
DECLARE @Timestamp NVARCHAR(23);

SET @Timestamp = CONVERT(NVARCHAR(23), SYSDATETIME(), 121);

RAISERROR(
    N'[%s] 開始執行資料處理',
    0, 1, @Timestamp
) WITH NOWAIT;

WAITFOR DELAY '00:00:03';

SET @Timestamp = CONVERT(NVARCHAR(23), SYSDATETIME(), 121);

RAISERROR(
    N'[%s] 資料處理完成',
    0, 1, @Timestamp
) WITH NOWAIT;
```

輸出結果示意：

```text
[2026-12-01 10:00:00.000] 開始執行資料處理
[2026-12-01 10:00:03.000] 資料處理完成
```

透過這樣的方式，就可以在不建立額外 Log Table 的情況下，快速觀察 SQL 腳本的執行過程。

當然，這些訊息並不會自動持久化，因此不能完全取代正式的 Logging 機制。

## PRINT、RAISERROR 和 THROW 的差異

SQL Server 提供了不同的訊息輸出及錯誤處理語法，但它們各自適合不同的使用情境。

| 功能                 | PRINT  | RAISERROR        | THROW          |
| -------------------- | ------ | ---------------- | -------------- |
| 輸出一般資訊         | 支援   | 支援             | 不適合         |
| 立即傳送訊息         | 不保證 | 支援 NOWAIT      | 無 NOWAIT 選項 |
| 字串格式化           | 不支援 | 支援             | 需額外處理     |
| 自訂 Severity        | 不支援 | 支援             | 不支援         |
| 觸發 CATCH           | 否     | 視 Severity 而定 | 是             |
| 適合輸出執行進度     | 普通   | 適合             | 不適合         |
| 適合新開發的例外處理 | 否     | 非優先選擇       | 適合           |

Microsoft 官方文件建議，新開發的應用程式在進行錯誤處理時應優先使用 `THROW`，而不是 `RAISERROR`。

不過，`THROW` 並沒有提供 `WITH NOWAIT` 選項，因此在輸出執行進度這個特定情境下，`RAISERROR` 仍然有其使用價值。

## 使用時的注意事項

使用這個技巧時，有幾個細節需要注意：

- Severity 建議固定使用 `0`，明確區分一般資訊與真正的錯誤。
- `RAISERROR` 的訊息長度上限為 2,047 個字元，格式化參數也可能占用額外空間。
- 如果訊息中需要顯示 `%` 字元，應使用 `%%`，避免被當成格式化符號。
- 不建議在大量資料處理時逐筆輸出訊息，避免增加網路傳輸及用戶端顯示的負擔。
- `WITH NOWAIT` 保證的是 SQL Server 立即傳送訊息，而不是保證用戶端立即將訊息呈現在畫面上。LINQPad 的版本、資料庫驅動程式，以及是否同時輸出 `SELECT` 結果集，都可能影響實際顯示時機。

## 後記

在 C# 中，我們習慣使用 `Console.WriteLine()` 或 LINQPad 提供的 `Dump()` 來觀察程式執行過程，而在 T-SQL 中，其實也可以透過以下這行簡單的語法達到類似的效果：

```sql
RAISERROR(N'Your message here', 0, 1) WITH NOWAIT;
```

這並不是 LINQPad 專屬的功能，在 SQL Server Management Studio（SSMS）或其他支援 SQL Server 資訊訊息的用戶端中，同樣可以使用。

下次在 LINQPad 撰寫需要長時間執行的 SQL 腳本時，不妨試著使用 `RAISERROR WITH NOWAIT`，讓原本只能等待執行結果的 SQL 腳本，也能主動回報自己的執行進度。


---

參考資料：

- [RAISERROR (Transact-SQL) - Microsoft Learn](https://learn.microsoft.com/zh-tw/sql/t-sql/language-elements/raiserror-transact-sql)
- [PRINT (Transact-SQL) - Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/print-transact-sql)
- [Database Engine Error Severities - Microsoft Learn](https://learn.microsoft.com/en-us/sql/relational-databases/errors-events/database-engine-error-severities)
- [LINQPad - The .NET Programmer's Playground](https://www.linqpad.net/)
- [RAISERROR WITH NOWAIT not so immediate? - Stack Overflow](https://stackoverflow.com/questions/22824742/raiserror-with-nowait-not-so-immediate)
